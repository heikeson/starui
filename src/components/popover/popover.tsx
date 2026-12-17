"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type FocusEvent,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type HTMLMotionProps,
} from "motion/react";
import { cn } from "../../lib/cn";
import { clamp } from "../../lib/math";
import { SPRING_POP, EASE_IN_FAST, REDUCED_FADE } from "../../lib/motion";

interface PopoverContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerId: string;
  contentId: string;
  trigger: "click" | "hover" | "focus";
  arrow: boolean;
  size: "sm" | "md";
}

const PopoverContext = createContext<PopoverContextValue | null>(null);

/**
 * 读取气泡上下文
 * @returns 展开态与 id
 */
function usePopover(): PopoverContextValue {
  const ctx = useContext(PopoverContext);
  if (!ctx) throw new Error("Popover 子组件必须放在 <Popover> 内部使用");
  return ctx;
}

/** 气泡属性 */
export interface PopoverProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** 受控展开态 */
  open?: boolean;
  /** 非受控初始态 */
  defaultOpen?: boolean;
  /** 展开态变化回调 */
  onOpenChange?: (open: boolean) => void;
  /** 触发方式，默认 click */
  trigger?: "click" | "hover" | "focus";
  /** 箭头 */
  arrow?: boolean;
  /** 内容尺寸 */
  size?: "sm" | "md";
  /** 气泡内容 */
  children: ReactNode;
}

/**
 * 气泡
 * 内容用绝对定位锚在触发器旁，贴边时自动回推；Esc 与点击外部关闭。
 * @param props 受控值、默认值与回调
 * @returns 容器元素
 */
export function Popover({
  open,
  defaultOpen = false,
  onOpenChange,
  trigger = "click",
  arrow = true,
  size = "md",
  className,
  children,
  ...props
}: PopoverProps) {
  const [internal, setInternal] = useState(defaultOpen);
  const baseId = useId();
  const current = open ?? internal;

  function setOpen(next: boolean) {
    if (open === undefined) setInternal(next);
    onOpenChange?.(next);
  }

  return (
    <PopoverContext.Provider
      value={{
        open: current,
        setOpen,
        triggerId: `${baseId}-trigger`,
        contentId: `${baseId}-content`,
        trigger,
        arrow,
        size,
      }}
    >
      <div className={cn("relative inline-block", className)} {...props}>
        {children}
      </div>
    </PopoverContext.Provider>
  );
}

/** 气泡触发器属性 */
export type PopoverTriggerProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /**
   * 触发器外观：默认内置按钮样式（描边 + hover 底色）；
   * `bare` 去掉边框 / 圆角 / 底色 / 字重，只保留点击与无障碍语义，外观交给宿主 className（如页眉导航项）。
   */
  variant?: "default" | "bare";
};

/**
 * 气泡触发器
 * @param props 原生按钮属性
 * @returns 触发按钮
 */
export function PopoverTrigger({ className, variant = "default", onClick, onMouseEnter, onMouseLeave, onFocus, onBlur, ...props }: PopoverTriggerProps) {
  const { open, setOpen, triggerId, contentId, trigger } = usePopover();

  return (
    <button
      id={triggerId}
      type="button"
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-controls={open ? contentId : undefined}
      data-state={open ? "open" : "closed"}
      data-star-motion=""
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented && trigger === "click") setOpen(!open);
      }}
      onMouseEnter={(event) => {
        onMouseEnter?.(event);
        if (trigger === "hover") setOpen(true);
      }}
      onMouseLeave={(event) => {
        onMouseLeave?.(event);
        if (trigger === "hover") setOpen(false);
      }}
      onFocus={(event) => {
        onFocus?.(event);
        if (trigger === "focus") setOpen(true);
      }}
      onBlur={(event) => {
        onBlur?.(event);
        if (trigger !== "focus") return;
        // 面板打开时会把焦点移入内容，这一下 blur 不能当成「用户离开」；
        // 焦点真正移出内容（且不是回到触发器）时才关闭
        const next = event.relatedTarget as Node | null;
        if (next && contentId && document.getElementById(contentId)?.contains(next)) return;
        setOpen(false);
      }}
      className={cn(
        "inline-flex items-center justify-center gap-2 text-sm",
        variant === "default"
          ? [
              "h-[var(--star-control-h-md)] rounded-[var(--star-radius-sm)] px-3 font-medium",
              "border border-[var(--star-border-strong)] text-[var(--star-fg)]",
              "transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)] hover:bg-[var(--star-surface-2)]",
            ]
          : "bg-transparent",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
        className,
      )}
      {...props}
    />
  );
}

const SIDE_CLASS = {
  top: "bottom-full",
  bottom: "top-full",
  left: "right-full",
  right: "left-full",
} as const;

type PopoverSide = keyof typeof SIDE_CLASS;
type PopoverAlign = "start" | "center" | "end";

/**
 * 对齐用 CSS `translate` 属性而不是 Tailwind 的 transform：
 * motion 只写 `transform`，两者互不覆盖，居中与碰撞回推可以叠加。
 */
function alignmentStyle(
  side: PopoverSide,
  align: PopoverAlign,
  shift: { x: number; y: number },
): CSSProperties {
  const offset = `${shift.x}px ${shift.y}px`;
  const vertical = side === "top" || side === "bottom";

  if (vertical) {
    if (align === "start") return { left: 0, translate: offset };
    if (align === "end") return { right: 0, translate: offset };
    return { left: "50%", translate: `calc(-50% + ${shift.x}px) ${shift.y}px` };
  }

  if (align === "start") return { top: 0, translate: offset };
  if (align === "end") return { bottom: 0, translate: offset };
  return { top: "50%", translate: `${shift.x}px calc(-50% + ${shift.y}px)` };
}

/**
 * 缩放入场时以贴近触发器的那条边为原点，避免面板从中心「胀开」。
 * @param side 出现方向
 * @param align 对齐方式
 * @returns CSS transform-origin
 */
function originFor(side: PopoverSide, align: PopoverAlign): string {
  const cross = align === "start" ? "left" : align === "end" ? "right" : "center";
  if (side === "top" || side === "bottom") {
    return `${cross} ${side === "bottom" ? "top" : "bottom"}`;
  }
  const along = align === "start" ? "top" : align === "end" ? "bottom" : "center";
  return `${side === "left" ? "right" : "left"} ${along}`;
}

/** 气泡内容属性 */
export interface PopoverContentProps extends HTMLAttributes<HTMLDivElement> {
  /** 出现方向，默认 bottom */
  side?: PopoverSide;
  /** 对齐方式，默认 center */
  align?: PopoverAlign;
  /** 是否播放入场 / 退场动画，默认 true */
  animated?: boolean;
  /** 与触发器的距离（px），默认 8 */
  offset?: number;
  /** 距视口边缘的最小留白（px），默认 12；用于窄屏自动回推 */
  collisionPadding?: number;
  /**
   * 定制浮层外壳（面板本体）的类名，追加在库默认外观之后：
   * 宿主可覆盖圆角 / 边框 / 底色 / 内边距 / 阴影，还原自有浮层规格（如页眉下拉的 overlay 面板）。
   * 不传时保持库默认外观。注意 `className` 作用在定位层，两类名不要混用。
   */
  bodyClassName?: string;
}

/**
 * 气泡内容
 * 展开时把焦点移入内容区，Esc 与点击外部都会关闭。
 * 进场用弹簧（从触发器一侧推出来），退场走短曲线——弹性只留在「出现」上，
 * 消失时干脆收住，不会拖泥带水。
 * @param props 方向、对齐、动画开关与原生 div 属性
 * @returns 内容容器（退场动画结束后由 AnimatePresence 卸载）
 */
export function PopoverContent({
  className,
  bodyClassName,
  children,
  side = "bottom",
  align = "center",
  animated = true,
  offset = 8,
  collisionPadding = 12,
  style,
  onBlur,
  ...props
}: PopoverContentProps) {
  const { open, setOpen, triggerId, contentId, arrow, size, trigger } = usePopover();
  // role="dialog" 属于「名称必需」的角色：宿主没给名称时给一个默认值
  const {
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    ...callerProps
  } = props;
  const dialogLabel = ariaLabel ?? (ariaLabelledBy ? undefined : "气泡");
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [collisionShift, setCollisionShift] = useState({ x: 0, y: 0 });
  const [arrowShift, setArrowShift] = useState<number | null>(null);
  const collisionShiftRef = useRef(collisionShift);
  collisionShiftRef.current = collisionShift;

  const measure = useCallback(() => {
    const node = ref.current;
    if (!node || !open) return;
    const rect = node.getBoundingClientRect();
    if (!rect.width && !rect.height) return;

    const padding = Math.max(0, collisionPadding);
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const currentShift = collisionShiftRef.current;
    const layoutWidth = node.offsetWidth || rect.width;
    const layoutHeight = node.offsetHeight || rect.height;
    // rect 已包含当前 translate；减回去得到未回推时的基准框，
    // 这样 start / center / end 三种对齐都能用同一套溢出计算。
    const baseLeft = rect.left - currentShift.x;
    const baseTop = rect.top - currentShift.y;
    const baseRight = baseLeft + layoutWidth;
    const baseBottom = baseTop + layoutHeight;

    let x = 0;
    let y = 0;
    if (baseLeft < padding) x = padding - baseLeft;
    else if (baseRight > viewportWidth - padding) {
      x = viewportWidth - padding - baseRight;
    }
    if (baseTop < padding) y = padding - baseTop;
    else if (baseBottom > viewportHeight - padding) {
      y = viewportHeight - padding - baseBottom;
    }
    setCollisionShift((current) =>
      current.x === x && current.y === y ? current : { x, y },
    );

    // 箭头对准触发器中心，而不是永远钉在面板正中
    const trigger = document.getElementById(triggerId);
    let nextArrow: number | null = null;
    if (trigger) {
      const triggerRect = trigger.getBoundingClientRect();
      const vertical = side === "top" || side === "bottom";
      const center = vertical
        ? triggerRect.left + triggerRect.width / 2 - baseLeft
        : triggerRect.top + triggerRect.height / 2 - baseTop;
      const limit = vertical ? layoutWidth : layoutHeight;
      nextArrow = clamp(center, 14, Math.max(14, limit - 14));
    }
    setArrowShift((current) =>
      current !== null && nextArrow !== null && Math.abs(current - nextArrow) < 0.5
        ? current
        : nextArrow,
    );
  }, [collisionPadding, open, side, triggerId]);

  useLayoutEffect(() => {
    if (!open) return;
    measure();
  }, [align, measure, offset, open, size]);

  // 面板尺寸随内容变化、视口滚动或缩放时重新回推
  useEffect(() => {
    if (!open) return;
    const node = ref.current;
    if (!node) return;

    let frame: number | null = null;
    function schedule() {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(() => {
        frame = null;
        measure();
      });
    }

    const observer =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(schedule);
    observer?.observe(node);
    window.addEventListener("resize", schedule);
    window.addEventListener("scroll", schedule, true);
    // 入场弹簧结束后再量一次：缩放入场期间 rect 会偏小，箭头与回推需要按最终尺寸校正
    const settle = window.setTimeout(measure, 340);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule, true);
      window.clearTimeout(settle);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [measure, open]);

  useEffect(() => {
    if (!open) return;
    ref.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById(triggerId)?.focus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (ref.current?.contains(target)) return;
      if (document.getElementById(triggerId)?.contains(target)) return;
      setOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open, setOpen, triggerId]);

  // 从触发器那一侧推出来：bottom 面板先贴近触发器 4px，再落到原位
  const lift = side === "bottom" ? -4 : side === "top" ? 4 : 0;
  const transformOrigin = originFor(side, align);

  // 窄屏不超出视口：宽度取 18rem 与「屏宽 − 1.5rem」的较小值
  const classes = cn(
    "absolute z-[var(--star-z-popover)] w-max max-w-[min(18rem,calc(100vw-1.5rem))] focus-visible:outline-none",
    SIDE_CLASS[side],
    className,
  );
  const offsetStyle =
    side === "top"
      ? { marginBottom: offset }
      : side === "bottom"
        ? { marginTop: offset }
        : side === "left"
          ? { marginRight: offset }
          : { marginLeft: offset };
  const positionStyle = alignmentStyle(side, align, collisionShift);
  const arrowStyle: CSSProperties | undefined =
    arrowShift === null || !arrow
      ? undefined
      : side === "top" || side === "bottom"
        ? { left: arrowShift }
        : { top: arrowShift };
  const body = (
    <div
      data-star-motion=""
      data-star-popover-body=""
      className={cn(
        "relative rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] text-[var(--star-fg)] shadow-[var(--star-shadow-pop)]",
        size === "sm" ? "p-2 text-xs" : "p-3 text-sm",
        bodyClassName,
      )}
    >
      <div
        data-star-scroll=""
        data-star-popover-scroll=""
        className="max-h-[min(24rem,calc(100dvh-2rem))] overflow-y-auto [scrollbar-gutter:stable]"
      >
        {children}
      </div>
      {arrow ? (
        <span
          aria-hidden="true"
          data-star-popover-arrow=""
          style={arrowStyle}
          className={cn(
            "absolute size-2 rotate-45 border-[var(--star-border)] bg-[var(--star-surface)]",
            side === "top" && "bottom-[-5px] left-1/2 -translate-x-1/2 border-b border-r",
            side === "bottom" && "left-1/2 top-[-5px] -translate-x-1/2 border-l border-t",
            side === "left" && "right-[-5px] top-1/2 -translate-y-1/2 border-r border-t",
            side === "right" && "left-[-5px] top-1/2 -translate-y-1/2 border-b border-l",
          )}
        />
      ) : null}
    </div>
  );

  /**
   * 焦点模式的收尾：焦点移出内容且没回到触发器时才关闭。
   * 触发器上的「聚焦即开」与内容自动聚焦会连续发生，只靠 trigger 的 blur 判断会把面板立刻关掉。
   */
  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    onBlur?.(event);
    if (trigger !== "focus") return;
    const next = event.relatedTarget as Node | null;
    if (!next) return;
    if (event.currentTarget.contains(next)) return;
    if (document.getElementById(triggerId)?.contains(next)) return;
    setOpen(false);
  }

  // 关动画时直接挂载 / 卸载，不进 AnimatePresence，避免多一帧的残留
  if (!animated) {
    if (!open) return null;
    return (
      <div
        ref={ref}
        id={contentId}
        role="dialog"
        aria-label={dialogLabel}
        aria-labelledby={ariaLabelledBy}
        tabIndex={-1}
        data-star-popover=""
        data-state="open"
        data-animated="false"
        style={{ ...offsetStyle, ...style, ...positionStyle, transformOrigin }}
        className={classes}
        {...callerProps}
        onBlur={handleBlur}
      >
        {body}
      </div>
    );
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={ref}
          key="content"
          id={contentId}
          role="dialog"
          aria-label={dialogLabel}
          aria-labelledby={ariaLabelledBy}
          tabIndex={-1}
          data-star-popover=""
          data-state={open ? "open" : "closed"}
          data-animated="true"
          style={{ ...offsetStyle, ...style, ...positionStyle, transformOrigin }}
          className={classes}
          /* 减弱动效时只留淡入淡出：状态变化仍然可读，但不做位移与缩放 */
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: lift }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
          exit={
            reduce
              ? { opacity: 0, transition: REDUCED_FADE }
              : // 退场不做反向位移；同时立刻断开指针事件，避免「已经在关还能点」的黏滞感
                { opacity: 0, scale: 0.99, pointerEvents: "none", transition: EASE_IN_FAST }
          }
          transition={reduce ? REDUCED_FADE : SPRING_POP}
          {...(callerProps as HTMLMotionProps<"div">)}
          onBlur={handleBlur}
        >
          {body}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/** 气泡关闭按钮属性 */
export type PopoverCloseProps = ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * 气泡关闭按钮
 * @param props 原生按钮属性
 * @returns 关闭按钮
 */
export function PopoverClose({ className, onClick, ...props }: PopoverCloseProps) {
  const { setOpen, triggerId } = usePopover();

  return (
    <button
      type="button"
      data-star-motion=""
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          setOpen(false);
          document.getElementById(triggerId)?.focus();
        }
      }}
      className={cn(
        "inline-flex h-[var(--star-control-h-sm)] items-center justify-center rounded-[var(--star-radius-sm)] px-2.5 text-sm",
        "text-[var(--star-fg-2)] transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)] hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
        className,
      )}
      {...props}
    />
  );
}
