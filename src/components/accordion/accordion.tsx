"use client";

import {
  createContext,
  useContext,
  useId,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
} from "react";
import { cn } from "../../lib/cn";

/** 展开模式：单开或任意多开 */
export type AccordionType = "single" | "multiple";

interface AccordionContextValue {
  openValues: string[];
  type: AccordionType;
  toggle: (value: string) => void;
  variant: "bordered" | "ghost" | "separator";
  expandIconPosition: "start" | "end";
  size: "sm" | "md";
}

interface AccordionItemContextValue {
  value: string;
  open: boolean;
  triggerId: string;
  contentId: string;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);
const AccordionItemContext = createContext<AccordionItemContextValue | null>(null);

/**
 * 读取根上下文
 * @returns 展开值、模式与切换函数
 */
function useAccordionContext(): AccordionContextValue {
  const ctx = useContext(AccordionContext);
  if (!ctx) throw new Error("Accordion 子组件必须放在 <Accordion> 内部使用");
  return ctx;
}

/**
 * 读取条目上下文
 * @returns 当前条目状态与无障碍 id
 */
function useAccordionItem(): AccordionItemContextValue {
  const ctx = useContext(AccordionItemContext);
  if (!ctx) throw new Error("AccordionTrigger / AccordionContent 必须放在 <AccordionItem> 内部");
  return ctx;
}

/** 折叠面板属性 */
export interface AccordionProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** 单开（默认）或多开 */
  type?: AccordionType;
  /** 受控展开项 */
  value?: string[];
  /** 非受控初始展开项 */
  defaultValue?: string[];
  /** 展开项变化回调 */
  onValueChange?: (value: string[]) => void;
  /** 外观，默认 separator */
  variant?: "bordered" | "ghost" | "separator";
  /** 展开图标位置，默认 end */
  expandIconPosition?: "start" | "end";
  /** 尺寸，默认 md */
  size?: "sm" | "md";
}

/**
 * 折叠面板
 * 高度过渡用 grid-template-rows 0fr → 1fr，不需要测量内容高度。
 * @param props 模式、受控值/默认值与回调
 * @returns 容器元素
 */
export function Accordion({
  type = "single",
  value,
  defaultValue = [],
  onValueChange,
  variant = "separator",
  expandIconPosition = "end",
  size = "md",
  className,
  children,
  ...props
}: AccordionProps) {
  const [internal, setInternal] = useState<string[]>(defaultValue);
  const openValues = value ?? internal;

  function toggle(item: string) {
    const isOpen = openValues.includes(item);
    const next =
      type === "single"
        ? isOpen
          ? []
          : [item]
        : isOpen
          ? openValues.filter((current) => current !== item)
          : [...openValues, item];

    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  }

  return (
    <AccordionContext.Provider value={{ openValues, type, toggle, variant, expandIconPosition, size }}>
      <div
        data-variant={variant}
        data-size={size}
        data-icon-position={expandIconPosition}
        className={cn(
          "flex flex-col",
          variant === "bordered" && "overflow-hidden rounded-[var(--star-radius-lg)] border border-[var(--star-border)] px-4",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

/** 折叠条目属性 */
export interface AccordionItemProps extends HTMLAttributes<HTMLDivElement> {
  /** 条目标识，与触发器、内容区关联 */
  value: string;
}

/**
 * 折叠条目
 * @param props 条目标识与原生 div 属性
 * @returns 条目容器
 */
export function AccordionItem({ value, className, children, ...props }: AccordionItemProps) {
  const { openValues, variant } = useAccordionContext();
  const baseId = useId();
  const open = openValues.includes(value);

  return (
    <AccordionItemContext.Provider
      value={{ value, open, triggerId: `${baseId}-trigger`, contentId: `${baseId}-content` }}
    >
      <div
        data-state={open ? "open" : "closed"}
        className={cn(
          variant === "separator" && "border-b border-[var(--star-border)]",
          variant === "bordered" && "border-b border-[var(--star-border)] last:border-b-0",
          variant === "ghost" && "border-b-0",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
}

/** 折叠触发按钮属性 */
export type AccordionTriggerProps = ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * 折叠触发器
 * @param props 原生按钮属性
 * @returns 触发按钮
 */
export function AccordionTrigger({ className, children, ...props }: AccordionTriggerProps) {
  const { toggle, expandIconPosition, size } = useAccordionContext();
  const { value, open, triggerId, contentId } = useAccordionItem();

  return (
    <button
      id={triggerId}
      type="button"
      aria-expanded={open}
      aria-controls={contentId}
      data-state={open ? "open" : "closed"}
      data-icon-position={expandIconPosition}
      onClick={() => toggle(value)}
      className={cn(
        "flex w-full items-center gap-3 text-left font-medium text-[var(--star-fg)]",
        size === "sm" ? "py-2 text-xs" : "py-3 text-sm",
        expandIconPosition === "end" ? "justify-between" : "justify-start",
        "transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
        "hover:text-[var(--star-primary)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--star-bg)]",
        className,
      )}
      {...props}
    >
      {expandIconPosition === "start" ? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
          className={cn(
            "size-4 shrink-0 text-[var(--star-fg-3)]",
            "transition-transform ease-[var(--star-ease-out)]",
            open ? "rotate-180 duration-[var(--star-duration-slow)]" : "duration-[var(--star-duration)]",
          )}
        >
          <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : null}
      <span className="min-w-0 flex-1">{children}</span>
      {expandIconPosition === "end" ? (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
        className={cn(
          "size-4 shrink-0 text-[var(--star-fg-3)]",
          "transition-transform ease-[var(--star-ease-out)]",
          open ? "rotate-180 duration-[var(--star-duration-slow)]" : "duration-[var(--star-duration)]",
        )}
      >
        <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      ) : null}
    </button>
  );
}

/** 折叠内容属性 */
export type AccordionContentProps = HTMLAttributes<HTMLDivElement>;

/**
 * 折叠内容
 * 关闭时保留 DOM 以便过渡；用 aria-hidden 让读屏忽略，内容里不要放必填控件。
 * @param props 原生 div 属性
 * @returns 内容区
 */
export function AccordionContent({ className, children, ...props }: AccordionContentProps) {
  const { open, triggerId, contentId } = useAccordionItem();

  return (
    <div
      id={contentId}
      role="region"
      aria-labelledby={triggerId}
      aria-hidden={!open}
      inert={!open}
      data-state={open ? "open" : "closed"}
      data-star-motion=""
      className={cn(
        "grid transition-[grid-template-rows]",
        // 展开用标准时长，收起再快一档；高度与内容透明度同时过渡，避免文字被「擦」出来
        open
          ? "grid-rows-[1fr] duration-[var(--star-duration)] ease-[var(--star-ease-out)]"
          : "grid-rows-[0fr] duration-[var(--star-duration-fast)] ease-[var(--star-ease-in)]",
        className,
      )}
      {...props}
    >
      <div className="min-h-0 overflow-hidden">
        <div
          data-star-motion=""
          className={cn(
            "pb-3 text-sm leading-relaxed text-[var(--star-fg-2)]",
            "transition-[opacity,transform] ease-[var(--star-ease-out)]",
            open
              ? "translate-y-0 opacity-100 duration-[var(--star-duration)]"
              : "-translate-y-1 opacity-0 duration-[var(--star-duration-fast)]",
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

/** 折叠说明属性 */
export type AccordionDescriptionProps = HTMLAttributes<HTMLParagraphElement>;

/**
 * 折叠条目描述
 * @param props 原生 p 属性
 * @returns 描述段落
 */
export function AccordionDescription({ className, ...props }: AccordionDescriptionProps) {
  return <p className={cn("pb-1 text-xs text-[var(--star-fg-3)]", className)} {...props} />;
}
