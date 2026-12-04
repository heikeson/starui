"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
} from "react";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";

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
  /** 是否播放选中指示条的滑动动画，默认 true；传 false 时指示条不渲染，选中项直接换底色 */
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

/** 指示条位置：left / width 以像素计，ready 为 false 时不显示 */
interface IndicatorRect {
  left: number;
  width: number;
  ready: boolean;
}

/**
 * 标签栏；左右方向键在选项间移动并激活，选中指示条跟随滑动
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
  const { value, setValue, animated } = useTabsContext();
  const [indicator, setIndicator] = useState<IndicatorRect>({ left: 0, width: 0, ready: false });

  const measure = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const active = list.querySelector<HTMLElement>('[role="tab"][data-state="active"]');
    if (!active) {
      setIndicator((prev) => (prev.ready ? { ...prev, ready: false } : prev));
      return;
    }
    setIndicator({ left: active.offsetLeft, width: active.offsetWidth, ready: true });
  }, []);

  // 选中项变化后重新测量；ResizeObserver 负责字体加载、容器缩放等引起的宽度变化
  useEffect(() => {
    if (!animated) return;
    measure();

    const list = listRef.current;
    if (!list || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => measure());
    observer.observe(list);
    return () => observer.disconnect();
  }, [animated, measure, value, children]);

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
      className={cn(
        "relative inline-flex items-center gap-1 rounded-[var(--star-radius-sm)] bg-[var(--star-surface-2)] p-1",
        className,
      )}
      onKeyDown={handleKeyDown}
      {...props}
    >
      {animated ? (
        <span
          aria-hidden="true"
          data-star-motion=""
          data-star-tabs-indicator=""
          className={cn(
            "pointer-events-none absolute top-1 bottom-1 left-0 rounded-[6px]",
            "bg-[var(--star-surface)] shadow-sm",
            "transition-[transform,width,opacity] duration-[var(--star-duration)] ease-[var(--star-ease-out)]",
          )}
          style={{
            width: `${indicator.width}px`,
            transform: `translateX(${indicator.left}px)`,
            opacity: indicator.ready ? 1 : 0,
          }}
        />
      ) : null}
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
 * @param props 标识与原生按钮属性
 * @returns 选项按钮
 */
export function TabsTrigger({ className, value, ...props }: TabsTriggerProps) {
  const ctx = useTabsContext();
  const selected = ctx.value === value;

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
        "relative inline-flex h-8 items-center justify-center rounded-[6px] px-3 text-sm font-medium",
        "transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
        selected
          ? cn("text-[var(--star-fg)]", !ctx.animated && "bg-[var(--star-surface)] shadow-sm")
          : "text-[var(--star-fg-3)] hover:text-[var(--star-fg)]",
        className,
      )}
      {...props}
    />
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
