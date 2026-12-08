"use client";

import {
  useId,
  useRef,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { motion, useReducedMotion } from "motion/react";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";
import { SPRING_POP } from "../../lib/motion";

/** 移动端分栏当前激活的面板 */
export type SplitPaneMobileValue = "first" | "second";

/** 移动端分栏属性；窄屏下用顶部标签切换面板，替代两侧同时展示 */
export interface SplitPaneMobileProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** 第一栏内容 */
  first: ReactNode;
  /** 第二栏内容 */
  second: ReactNode;
  /** 第一栏标签，默认「文件」 */
  firstLabel?: ReactNode;
  /** 第二栏标签，默认「预览」 */
  secondLabel?: ReactNode;
  /** 受控激活面板 */
  value?: SplitPaneMobileValue;
  /** 非受控初始面板，默认 first */
  defaultValue?: SplitPaneMobileValue;
  /** 切换面板时触发 */
  onValueChange?: (value: SplitPaneMobileValue) => void;
  /** 是否显示顶部切换条，默认 true */
  showTabs?: boolean;
  /** 切换条无障碍名称，默认「切换分栏面板」 */
  tabsLabel?: string;
  /** 第一栏额外类名 */
  firstClassName?: string;
  /** 第二栏额外类名 */
  secondClassName?: string;
}

const TABS: SplitPaneMobileValue[] = ["first", "second"];

/**
 * 移动端分栏
 * 与 SplitPane 同目录的窄屏替代方案：不再左右挤压，而是把两栏放进同一宽度的
 * 切换面板，保持完整可读宽度。两栏始终挂载，仅用 hidden 藏起非激活一侧，
 * 因此内部滚动位置与表单状态不会因为切换而丢失。
 * @param props 两栏内容、标签与切换回调
 */
export function SplitPaneMobile({
  first,
  second,
  firstLabel = "文件",
  secondLabel = "预览",
  value,
  defaultValue = "first",
  onValueChange,
  showTabs = true,
  tabsLabel = "切换分栏面板",
  className,
  firstClassName,
  secondClassName,
  ...rest
}: SplitPaneMobileProps) {
  const baseId = useId();
  const reduce = useReducedMotion();
  const tabRefs = useRef<Record<SplitPaneMobileValue, HTMLButtonElement | null>>({
    first: null,
    second: null,
  });
  const [active, setActive] = useControllableState<SplitPaneMobileValue>({
    value,
    defaultValue,
    onChange: onValueChange,
  });

  const labels: Record<SplitPaneMobileValue, ReactNode> = {
    first: firstLabel,
    second: secondLabel,
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const next: SplitPaneMobileValue =
      active === "first" ? "second" : "first";
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div
      data-star-motion=""
      className={cn("flex min-h-0 w-full flex-col overflow-hidden", className)}
      {...rest}
    >
      {showTabs ? (
        <div
          role="tablist"
          aria-label={tabsLabel}
          onKeyDown={handleKeyDown}
          data-star-motion=""
          className="relative flex shrink-0 items-center gap-1 border-b border-[var(--star-border)] bg-[var(--star-surface-2)] p-1"
        >
          {TABS.map((key) => {
            const selected = active === key;
            return (
              <button
                key={key}
                ref={(node) => {
                  tabRefs.current[key] = node;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${key}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel-${key}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(key)}
                className={cn(
                  "relative h-8 flex-1 rounded-[var(--star-radius-sm)] px-3 text-xs font-medium transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                  selected
                    ? "text-[var(--star-fg)]"
                    : "text-[var(--star-fg-3)] hover:text-[var(--star-fg)]",
                )}
              >
                {selected ? (
                  <motion.span
                    layoutId={`${baseId}-tab-indicator`}
                    aria-hidden="true"
                    transition={reduce ? { duration: 0 } : SPRING_POP}
                    className="absolute inset-0 rounded-[var(--star-radius-sm)] bg-[var(--star-surface)] shadow-[var(--star-shadow-sm)]"
                  />
                ) : null}
                <span className="relative">{labels[key]}</span>
              </button>
            );
          })}
        </div>
      ) : null}

      <div
        role="tabpanel"
        data-star-split-panel=""
        data-active={active === "first"}
        id={`${baseId}-panel-first`}
        aria-labelledby={showTabs ? `${baseId}-tab-first` : undefined}
        hidden={active !== "first"}
        style={active === "first" ? undefined : { display: "none" }}
        className={cn("min-h-0 flex-1", firstClassName)}
      >
        {first}
      </div>
      <div
        role="tabpanel"
        data-star-split-panel=""
        data-active={active === "second"}
        id={`${baseId}-panel-second`}
        aria-labelledby={showTabs ? `${baseId}-tab-second` : undefined}
        hidden={active !== "second"}
        style={active === "second" ? undefined : { display: "none" }}
        className={cn("min-h-0 flex-1", secondClassName)}
      >
        {second}
      </div>
    </div>
  );
}
