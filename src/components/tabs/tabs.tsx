"use client";

import {
  createContext,
  useContext,
  useId,
  useRef,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { motion, useReducedMotion } from "motion/react";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";
import { customSizeStyle } from "../../lib/control-size";
import { SPRING_SOFT } from "../../lib/motion";

interface TabsContextValue {
  value: string;
  setValue: (next: string) => void;
  baseId: string;
  animated: boolean;
  variant: "line" | "segmented" | "card" | "plain";
  size: "sm" | "md" | "lg" | number;
  orientation: "horizontal" | "vertical";
}

const TabsContext = createContext<TabsContextValue | null>(null);

/**
 * 读取 Tabs 上下文，缺失时抛错，避免把子组件用在错误位置。
 * @returns Tabs 上下文
 */
function useTabsContext(): TabsContextValue {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error("Tabs 子组件必须放在 <Tabs> 内部使用");
  return ctx;
}

/** Tabs 容器属性 */
export interface TabsProps extends HTMLAttributes<HTMLDivElement> {
  /** 受控值 */
  value?: string;
  /** 非受控初始值 */
  defaultValue: string;
  /** 切换回调 */
  onValueChange?: (value: string) => void;
  /** 是否让选中指示块滑动，默认 true；传 false 时选中项直接换底色 */
  animated?: boolean;
  /** 外观，默认 segmented；plain 无外壳（无边框 / 底色 / 内边距），选中项只铺轻底 */
  variant?: "line" | "segmented" | "card" | "plain";
  /** 尺寸，默认 md；传数字按 px 高度自定义 */
  size?: "sm" | "md" | "lg" | number;
  /** 方向，默认 horizontal */
  orientation?: "horizontal" | "vertical";
  /**
   * 纵向 Tabs 的窄容器降级（≤26rem 时折回顶部横向标签栏）：
   * 不传为自动——只有带 `TabsContent` 面板的两栏布局才降级，纯导航（只渲染 TabsList）保持纵向列表；
   * 传 `true` 强制降级，传 `false` 强制不降级。渲染为 `data-responsive`。
   */
  responsive?: boolean;
}

/**
 * 标签页容器（受控 / 非受控）
 * @param props 当前值、默认值与回调
 * @returns 容器元素
 */
export function Tabs({
  className,
  value,
  defaultValue,
  onValueChange,
  animated = true,
  variant = "segmented",
  size = "md",
  orientation = "horizontal",
  responsive,
  ...props
}: TabsProps) {
  const [current, setCurrent] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
  });
  const baseId = useId();

  return (
    <TabsContext.Provider
      value={{ value: current, setValue: setCurrent, baseId, animated, variant, size, orientation }}
    >
      <div
        data-star-tabs=""
        data-variant={variant}
        data-size={String(size)}
        data-orientation={orientation}
        data-responsive={responsive === undefined ? undefined : String(responsive)}
        className={cn(
          "flex min-h-0 gap-3",
          orientation === "vertical" ? "flex-row" : "flex-col",
          className,
        )}
        {...props}
      />
    </TabsContext.Provider>
  );
}

/**
 * 标签栏；左右方向键在选项间移动并激活
 * @param props 原生 div 属性
 * @returns 标签栏元素
 */
export function TabsList({
  className,
  onKeyDown,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  const listRef = useRef<HTMLDivElement>(null);
  const { value, setValue, orientation, variant, size } = useTabsContext();

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const keys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"];
    if (!keys.includes(event.key)) return;

    const tabs = Array.from(
      listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])') ?? [],
    );
    if (tabs.length === 0) return;

    event.preventDefault();
    const index = tabs.findIndex((tab) => tab.dataset.value === value);
    let next = index;
    if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    if (event.key === "ArrowUp") next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "ArrowDown") next = (index + 1) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;

    const target = tabs[next];
    if (!target) return;
    setValue(target.dataset.value ?? "");
    target.focus();
  }

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-orientation={orientation}
      data-star-tabs-list=""
      data-star-scroll=""
      className={cn(
        "relative inline-flex gap-1",
        orientation === "horizontal"
          ? "items-center max-sm:w-full overflow-x-auto overflow-y-clip overscroll-x-contain"
          : "min-h-0 max-h-full flex-col items-stretch overflow-y-auto",
        variant === "segmented" && "rounded-[var(--star-radius-sm)] bg-[var(--star-surface-2)] p-1",
        variant === "card" && "rounded-[var(--star-radius-sm)] border border-[var(--star-border)] p-1",
        variant === "line" && "gap-3 border-b border-[var(--star-border)]",
        variant === "plain" && "p-0 border-0 bg-transparent",
        size === "sm" && "text-xs",
        size === "lg" && "text-base",
        className,
      )}
      onKeyDown={handleKeyDown}
      {...props}
    >
      {children}
    </div>
  );
}

/** 标签选项属性 */
export interface TabsTriggerProps extends HTMLAttributes<HTMLButtonElement> {
  /** 对应面板的标识 */
  value: string;
}

/**
 * 标签选项
 * 选中块的滑动交给 motion 的 `layoutId`：新旧指示块共享同一个布局身份，
 * 切换时自动在两者位置之间做弹簧动画，不再需要测量 offsetLeft / offsetWidth。
 * @param props 标识与原生按钮属性
 * @returns 选项按钮
 */
export function TabsTrigger({ className, value, children, style, ...props }: TabsTriggerProps) {
  const ctx = useTabsContext();
  const reduce = useReducedMotion();
  const selected = ctx.value === value;
  const sliding = selected && ctx.animated && ctx.variant === "segmented";
  const presetSize = typeof ctx.size === "number" ? "md" : ctx.size;
  const sizeClass =
    presetSize === "sm"
      ? "h-7 px-2.5 text-xs"
      : presetSize === "lg"
        ? "h-10 px-4 text-base"
        : "h-8 px-3 text-sm";

  return (
    <button
      type="button"
      role="tab"
      id={`${ctx.baseId}-tab-${value}`}
      aria-controls={`${ctx.baseId}-panel-${value}`}
      aria-selected={selected}
      tabIndex={selected ? 0 : -1}
      data-value={value}
      data-state={selected ? "active" : "inactive"}
      data-star-motion=""
      data-star-tabs-trigger=""
      style={{ ...customSizeStyle(ctx.size), ...style }}
      onClick={() => ctx.setValue(value)}
      className={cn(
        "relative inline-flex shrink-0 touch-manipulation items-center justify-center whitespace-nowrap font-medium max-sm:min-h-10",
        ctx.orientation === "vertical" && "w-full justify-start",
        sizeClass,
        ctx.variant === "line" && "rounded-none",
        ctx.variant === "card" && "rounded-[var(--star-radius-sm)]",
        ctx.variant === "plain" && "rounded-[var(--star-radius-sm)]",
        ctx.variant === "segmented" && "rounded-[var(--star-radius-sm)]",
        "transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
        selected
          ? cn(
              "text-[var(--star-fg)]",
              !sliding &&
                ctx.variant === "segmented" &&
                "bg-[var(--star-surface)] shadow-[var(--star-shadow-raise)]",
              ctx.variant === "line" && "border-b-2 border-[var(--star-primary)]",
              ctx.variant === "card" &&
                "border border-[var(--star-border)] bg-[var(--star-surface)] shadow-[var(--star-shadow-raise)]",
              // 无外壳变体：选中项只铺轻底，不再画边框与阴影
              ctx.variant === "plain" && "bg-[var(--star-surface-2)]",
            )
          : "text-[var(--star-fg-3)] hover:text-[var(--star-fg)]",
        className,
      )}
      {...props}
    >
      {sliding ? (
        <motion.span
          aria-hidden="true"
          layoutId={`${ctx.baseId}-tab-indicator`}
          data-star-tabs-indicator=""
          data-star-motion=""
          className="absolute inset-0 rounded-[var(--star-radius-sm)] bg-[var(--star-surface)] shadow-[var(--star-shadow-raise)]"
          transition={reduce ? { duration: 0 } : SPRING_SOFT}
        />
      ) : null}
      {/* children 容器：flex + nowrap 保证「图标 + 文字」同一行；
          否则作为 flex item 会被压到内容宽，中文标签在 span 内折行（纵向侧栏导航曾出现图标在上、文字在下） */}
      <span className="relative flex min-w-0 items-center gap-1.5 whitespace-nowrap">
        {children as ReactNode}
      </span>
    </button>
  );
}

/** 面板属性 */
export interface TabsContentProps extends HTMLAttributes<HTMLDivElement> {
  /** 对应选项的标识 */
  value: string;
}

/**
 * 标签面板：未选中时用 hidden 属性隐藏，保留 DOM 与状态
 * @param props 标识与原生 div 属性
 * @returns 面板元素
 */
export function TabsContent({ className, value, ...props }: TabsContentProps) {
  const ctx = useTabsContext();
  const selected = ctx.value === value;
  const vertical = ctx.orientation === "vertical";

  return (
    <div
      role="tabpanel"
      id={`${ctx.baseId}-panel-${value}`}
      aria-labelledby={`${ctx.baseId}-tab-${value}`}
      hidden={!selected}
      tabIndex={0}
      data-star-tabs-panel=""
      data-animated={String(ctx.animated)}
      data-star-motion=""
      data-star-scroll={vertical ? "" : undefined}
      data-star-tabs-content=""
      className={cn(
        "min-w-0 focus-visible:outline-none",
        vertical && "min-h-0 flex-1 overflow-y-auto",
        className,
      )}
      {...props}
    />
  );
}
