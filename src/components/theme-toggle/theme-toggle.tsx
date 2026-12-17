"use client";

import { useCallback, useEffect, useState, type CSSProperties, type MouseEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "../../lib/cn";
import { isCustomSize } from "../../lib/control-size";
import { useControllableState } from "../../hooks/use-controllable-state";
import { EASE_OUT_FAST, SPRING_SNAPPY } from "../../lib/motion";
import { revealOriginOf, revealTheme } from "../../lib/reveal";

/** 亮暗主题取值 */
export type ThemeToggleTheme = "light" | "dark";

/**
 * 主题切换样式。
 * - `icon`：太阳 / 月亮互换，最省地方
 * - `switch`：带滑块的开关，两侧各一个图标
 * - `flip`：整块翻转，正反两面各一个图标
 * - `eclipse`：月亮从太阳前面滑过，遮住即暗
 * - `reveal`：点击处圆形揭开，配合 View Transition 整页换色
 * - `three`：亮色 / 跟随系统 / 暗色三态
 */
export type ThemeToggleVariant =
  | "icon"
  | "switch"
  | "flip"
  | "eclipse"
  | "reveal"
  | "three";

/** 切换动画原点（视口坐标），供调用方做整页揭幕 */
export interface ThemeToggleOrigin {
  /** 视口横坐标（px） */
  x: number;
  /** 视口纵坐标（px） */
  y: number;
}

/** 亮暗切换按钮属性 */
export interface ThemeToggleProps {
  /** 受控主题；不传时组件自己维护 */
  theme?: ThemeToggleTheme | "system";
  /** 非受控初始主题，默认 light */
  defaultTheme?: ThemeToggleTheme | "system";
  /** 主题变化回调；`system` 只在 `three` 样式下出现 */
  onThemeChange?: (theme: ThemeToggleTheme | "system", origin: ThemeToggleOrigin) => void;
  /** 按钮样式，默认 icon */
  variant?: ThemeToggleVariant;
  /** 尺寸：预设档位或任意 px 按钮边长，默认 md */
  size?: "sm" | "md" | "lg" | number;
  /**
   * 是否在切换时做整页圆形揭幕。
   * 需要浏览器支持 View Transitions，且组件本身不写 `html.dark`——
   * 主题写入由调用方在 `onThemeChange` 里完成，组件只负责把原点算好。
   * 默认 false，避免和宿主的过渡策略打架。
   */
  reveal?: boolean;
  /** 是否播放动画，默认 true */
  animated?: boolean;
  /** 无障碍名称，默认「切换主题」 */
  label?: string;
  /** 额外类名 */
  className?: string;
  /** 追加到按钮的内联样式 */
  style?: CSSProperties;
}

/** 尺寸到按钮边长与图标边长 */
const SIZE = {
  sm: { box: "size-7", icon: "size-3.5", travel: 28 },
  md: { box: "size-9", icon: "size-4", travel: 36 },
  lg: { box: "size-11", icon: "size-5", travel: 44 },
} as const;

/** 太阳图标：中心圆 + 八道光 */
function SunGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="4" />
      <path
        d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** 月亮图标 */
function MoonGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
      className={className}
    >
      <path d="M20 14.4A8.4 8.4 0 0 1 9.6 4a8.4 8.4 0 1 0 10.4 10.4Z" strokeLinejoin="round" />
    </svg>
  );
}

/** 跟随系统：半个太阳半个月亮 */
function SystemGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="8" />
      <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * 亮暗切换按钮
 * 六种样式共用一套主题语义，按场景挑：顶栏放 `icon`，设置项放 `switch`，需要强调时用 `reveal`。
 *
 * 组件**不写任何主题状态到 DOM**：它只把新主题与点击原点抛给调用方，
 * 由调用方决定主题落在 `html`、某个容器还是 ThemeProvider 上。
 * 这样和宿主的主题方案（next-themes、自建 store、ThemeProvider）不会互相覆盖。
 *
 * `reveal` 需要「在浏览器快照之间完成换色」，所以这里替调用方跑 `startViewTransition`：
 * 回调里调一次 `onThemeChange`，让调用方在被包裹的那一帧里同步写主题。
 * @param props 主题、样式、尺寸与揭幕开关
 * @returns 切换按钮
 */
export function ThemeToggle({
  theme,
  defaultTheme = "light",
  onThemeChange,
  variant = "icon",
  size = "md",
  reveal = false,
  animated = true,
  label = "切换主题",
  className,
  style,
}: ThemeToggleProps) {
  const reduce = useReducedMotion() ?? false;
  const motionOn = animated && !reduce;
  const [current, setCurrent] = useControllableState<ThemeToggleTheme | "system">({
    value: theme,
    defaultValue: defaultTheme,
    onChange: undefined,
  });

  /** 当前是否暗色；`system` 时读系统偏好 */
  const [systemDark, setSystemDark] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    setSystemDark(query.matches);
    const onChange = () => setSystemDark(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const dark = current === "dark" || (current === "system" && systemDark);

  const commit = useCallback(
    (next: ThemeToggleTheme | "system", origin: ThemeToggleOrigin) => {
      setCurrent(next);

      // 不做揭幕：直接把新主题交给调用方
      if (!reveal) {
        onThemeChange?.(next, origin);
        return;
      }

      /*
       * 揭幕走库里的唯一实现 `revealTheme`：半径计算、`--star-theme-*` 变量、
       * `data-star-theme-reveal` 开关属性、`startViewTransition` 的包裹与收尾
       * 都在那里，组件不再重复一份。不支持 View Transitions 或系统要求减弱
       * 动效时它直接调用回调，不假装有动画。
       */
      revealTheme({
        apply: () => onThemeChange?.(next, origin),
        origin,
      });
    },
    [onThemeChange, reveal, setCurrent],
  );

  /** 从事件里取原点；键盘触发时坐标是 0，退化为按钮中心 */
  function originOf(event: MouseEvent<HTMLElement>): ThemeToggleOrigin {
    return revealOriginOf(event);
  }

  const customPx = isCustomSize(size) ? size : undefined;
  const preset = typeof size === "number" ? undefined : size;
  const dims = customPx
    ? { box: "", icon: "", travel: Math.max(14, Math.round(customPx * 0.78)) }
    : SIZE[preset ?? "md"];
  // 滑块比行程小一圈：两侧各留 2px，不压住轨道边框（外宽 = 2 × 行程）
  const knob = Math.max(10, dims.travel - 6);
  const iconClass = dims.icon;
  const boxStyle = customPx ? { width: customPx, height: customPx, ...style } : style;

  /** `three` 样式的三态顺序 */
  const threeStates: Array<{ value: ThemeToggleTheme | "system"; text: string }> = [
    { value: "light", text: "亮色" },
    { value: "system", text: "跟随系统" },
    { value: "dark", text: "暗色" },
  ];

  if (variant === "three") {
    return (
      <div
        data-star-theme-toggle=""
        data-variant="three"
        data-star-motion=""
        data-theme={current}
        data-dark={String(dark)}
        data-size={String(size)}
        role="radiogroup"
        aria-label={label}
        className={cn(
          "relative inline-flex items-center gap-0.5 rounded-[var(--star-radius-full)]",
          "border border-[var(--star-border)] bg-[var(--star-surface)] p-0.5",
          className,
        )}
      >
        {threeStates.map(({ value, text }) => {
          const active = current === value;
          return (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={active}
              title={text}
              onClick={(event) => commit(value, originOf(event))}
              className={cn(
                "relative z-10 inline-flex items-center justify-center rounded-[var(--star-radius-full)] px-2",
                !customPx && dims.box,
                "transition-colors duration-[var(--star-duration-fast)] ease-[var(--star-ease-standard)]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                active
                  ? "text-[var(--star-fg)]"
                  : "text-[var(--star-fg-3)] hover:text-[var(--star-fg)]",
              )}
              style={boxStyle}
            >
              {value === "light" ? (
                <SunGlyph className={iconClass} />
              ) : value === "dark" ? (
                <MoonGlyph className={iconClass} />
              ) : (
                <SystemGlyph className={iconClass} />
              )}
              <span className="sr-only">{text}</span>
            </button>
          );
        })}
      </div>
    );
  }

  /** 双态样式共用的「点一下就切」 */
  function toggle(event: MouseEvent<HTMLElement>) {
    commit(dark ? "light" : "dark", originOf(event));
  }

  if (variant === "switch") {
    return (
      <button
        type="button"
        data-star-theme-toggle=""
        data-variant="switch"
        data-star-motion=""
        data-theme={current}
        data-dark={String(dark)}
        data-size={String(size)}
        role="switch"
        aria-checked={dark}
        aria-label={label}
        onClick={toggle}
        className={cn(
          "relative inline-flex shrink-0 items-center rounded-[var(--star-radius-full)]",
          "border border-[var(--star-border)] bg-[var(--star-surface-2)]",
          !customPx && dims.box,
          "transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--star-bg)]",
          className,
        )}
        style={{ ...boxStyle, width: `calc(${dims.travel}px * 2)` }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-between px-1.5 text-[var(--star-fg-3)]"
        >
          <SunGlyph className={iconClass} />
          <MoonGlyph className={iconClass} />
        </span>
        <motion.span
          aria-hidden="true"
          data-star-theme-toggle-thumb=""
          className={cn(
            "relative z-10 block rounded-[var(--star-radius-full)]",
            "bg-[var(--star-surface)] shadow-[var(--star-shadow-raise)]",
          )}
          style={{ width: knob, height: knob }}
          animate={{ x: dark ? dims.travel + 2 : 2 }}
          transition={motionOn ? SPRING_SNAPPY : { duration: 0 }}
        >
          <span className="grid size-full place-items-center text-[var(--star-fg)]">
            {dark ? <MoonGlyph className={iconClass} /> : <SunGlyph className={iconClass} />}
          </span>
        </motion.span>
      </button>
    );
  }

  if (variant === "flip") {
    return (
      <button
        type="button"
        data-star-theme-toggle=""
        data-variant="flip"
        data-star-motion=""
        data-theme={current}
        data-dark={String(dark)}
        data-size={String(size)}
        aria-label={label}
        aria-pressed={dark}
        onClick={toggle}
        className={cn(
          "relative inline-grid place-items-center rounded-[var(--star-radius-full)]",
          "border border-[var(--star-border)] bg-[var(--star-surface)] text-[var(--star-fg)]",
          !customPx && dims.box,
          "transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--star-bg)]",
          className,
        )}
        style={{ ...boxStyle, perspective: 300 }}
      >
        <motion.span
          aria-hidden="true"
          className="grid place-items-center"
          animate={{ rotateY: dark ? 180 : 0 }}
          transition={motionOn ? SPRING_SNAPPY : { duration: 0 }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* 两面都画出来，靠 backfaceVisibility 决定谁可见 */}
          <span className="grid place-items-center" style={{ backfaceVisibility: "hidden" }}>
            <SunGlyph className={iconClass} />
          </span>
          <span
            className="absolute grid place-items-center"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            <MoonGlyph className={iconClass} />
          </span>
        </motion.span>
      </button>
    );
  }

  if (variant === "eclipse") {
    return (
      <button
        type="button"
        data-star-theme-toggle=""
        data-variant="eclipse"
        data-star-motion=""
        data-theme={current}
        data-dark={String(dark)}
        data-size={String(size)}
        aria-label={label}
        aria-pressed={dark}
        onClick={toggle}
        className={cn(
          "relative inline-grid place-items-center overflow-hidden rounded-[var(--star-radius-full)]",
          "border border-[var(--star-border)] bg-[var(--star-surface)] text-[var(--star-fg)]",
          !customPx && dims.box,
          "transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--star-bg)]",
          className,
        )}
        style={boxStyle}
      >
        <SunGlyph className={iconClass} />
        {/* 月亮从上方滑进来盖住太阳：遮住的一刻就是变暗 */}
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center"
          initial={false}
          animate={{ y: dark ? "0%" : "-100%", opacity: dark ? 1 : 0 }}
          transition={motionOn ? SPRING_SNAPPY : { duration: 0 }}
        >
          <span
            className="grid size-full place-items-center rounded-[var(--star-radius-full)] bg-[var(--star-surface)]"
          >
            <MoonGlyph className={iconClass} />
          </span>
        </motion.span>
      </button>
    );
  }

  // icon 与 reveal 都是「太阳 / 月亮互换」，差别只在要不要做整页揭幕
  return (
    <button
      type="button"
      data-star-theme-toggle=""
      data-variant={variant}
      data-star-motion=""
      data-theme={current}
      data-dark={String(dark)}
      data-size={String(size)}
      data-reveal={String(reveal)}
      aria-label={label}
      aria-pressed={dark}
      onClick={toggle}
      className={cn(
        "relative inline-grid place-items-center overflow-hidden rounded-[var(--star-radius-full)]",
        "border border-[var(--star-border)] bg-[var(--star-surface)] text-[var(--star-fg)]",
        "transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--star-bg)]",
        !customPx && dims.box,
        className,
      )}
      style={boxStyle}
    >
      {/* 两个图标各占一层，靠位移与旋转互换：只淡入淡出会显得「糊」在一起 */}
      <motion.span
        aria-hidden="true"
        className="absolute grid place-items-center"
        initial={false}
        animate={
          dark
            ? { y: "100%", rotate: 45, opacity: 0 }
            : { y: "0%", rotate: 0, opacity: 1 }
        }
        transition={motionOn ? EASE_OUT_FAST : { duration: 0 }}
      >
        <SunGlyph className={iconClass} />
      </motion.span>
      <motion.span
        aria-hidden="true"
        className="absolute grid place-items-center"
        initial={false}
        animate={
          dark
            ? { y: "0%", rotate: 0, opacity: 1 }
            : { y: "-100%", rotate: -45, opacity: 0 }
        }
        transition={motionOn ? EASE_OUT_FAST : { duration: 0 }}
      >
        <MoonGlyph className={iconClass} />
      </motion.span>
    </button>
  );
}
