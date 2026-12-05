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
import { SPRING_SOFT } from "../../lib/motion";

interface TabsContextValue {
  value: string;
  setValue: (next: string) => void;
  baseId: string;
  animated: boolean;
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
  ...props
}: TabsProps) {
  const [current, setCurrent] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
  });
  const baseId = useId();

  return (
    <TabsContext.Provider value={{ value: current, setValue: setCurrent, baseId, animated }}>
      <div className={cn("flex flex-col gap-3", className)} {...props} />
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
  const { value, setValue } = useTabsContext();

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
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
      aria-orientation="horizontal"
      data-star-tabs-list=""
      className={cn(
        // 窄屏标签多时横向滚动，不换行、不挤压
        "relative inline-flex max-sm:w-full items-center gap-1 overflow-x-auto rounded-[var(--star-radius-sm)] bg-[var(--star-surface-2)] p-1",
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
export function TabsTrigger({ className, value, children, ...props }: TabsTriggerProps) {
  const ctx = useTabsContext();
  const reduce = useReducedMotion();
  const selected = ctx.value === value;
  const sliding = selected && ctx.animated;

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
      onClick={() => ctx.setValue(value)}
      className={cn(
        "relative inline-flex h-8 shrink-0 touch-manipulation items-center justify-center whitespace-nowrap rounded-[6px] px-3 text-sm font-medium max-sm:h-10",
        "transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
        selected
          ? cn("text-[var(--star-fg)]", !sliding && "bg-[var(--star-surface)] shadow-sm")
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
          className="absolute inset-0 rounded-[6px] bg-[var(--star-surface)] shadow-sm"
          transition={reduce ? { duration: 0 } : SPRING_SOFT}
        />
      ) : null}
      <span className="relative">{children as ReactNode}</span>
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

  return (
    <div
      role="tabpanel"
      id={`${ctx.baseId}-panel-${value}`}
      aria-labelledby={`${ctx.baseId}-tab-${value}`}
      hidden={!selected}
      tabIndex={0}
      className={cn("focus-visible:outline-none", className)}
      {...props}
    />
  );
}
