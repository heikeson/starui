"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";
import { EASE_IN_FAST, SPRING_POP } from "../../lib/motion";

/** 选项 */
export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

/** 选择器属性 */
export interface SelectProps {
  /** 选项 */
  options: SelectOption[];
  /** 受控值 */
  value?: string;
  /** 非受控初始值 */
  defaultValue?: string;
  /** 值变化回调 */
  onValueChange?: (value: string) => void;
  /** 未选中时的占位文本 */
  placeholder?: string;
  /** 尺寸，默认 md */
  size?: "sm" | "md";
  /** 禁用 */
  disabled?: boolean;
  /** 无障碍名称 */
  label?: string;
  className?: string;
}

/**
 * 选择器
 * 触发器是 `combobox`，面板是 `listbox`：方向键移动高亮、Enter 选中、Esc 收起，
 * 关闭后焦点回到触发器；点击面板外收起。选项结果里带对勾，选中态不靠颜色单独表达。
 * @param props 选项、受控值与尺寸
 * @returns 选择器
 */
export function Select({
  options,
  value,
  defaultValue = "",
  onValueChange,
  placeholder = "请选择",
  size = "md",
  disabled = false,
  label = "选择",
  className,
}: SelectProps) {
  const [current, setCurrent] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
  });
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const baseId = useId();
  const listId = `${baseId}-listbox`;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const selected = options.find((option) => option.value === current);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (panelRef.current?.contains(target) || triggerRef.current?.contains(target)) return;
      setOpen(false);
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  useEffect(() => {
    if (open) setActiveIndex(options.findIndex((option) => option.value === current));
  }, [open, options, current]);

  function commit(index: number) {
    const option = options[index];
    if (!option || option.disabled) return;
    setCurrent(option.value);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function move(step: number) {
    if (!options.length) return;
    let next = activeIndex;
    for (let count = 0; count < options.length; count += 1) {
      next = (next + step + options.length) % options.length;
      if (!options[next]?.disabled) break;
    }
    setActiveIndex(next);
  }

  return (
    <div className={cn("relative inline-flex flex-col gap-1", className)}>
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-label={label}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={open ? listId : undefined}
        disabled={disabled}
        data-star-motion=""
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            if (!open) setOpen(true);
            else move(event.key === "ArrowDown" ? 1 : -1);
          }
          if (event.key === "Escape") setOpen(false);
          if (event.key === "Enter" && open) {
            event.preventDefault();
            commit(activeIndex);
          }
        }}
        className={cn(
          "inline-flex items-center justify-between gap-2 rounded-[var(--star-radius-sm)] border",
          "border-[var(--star-border-strong)] bg-[var(--star-surface)] text-[var(--star-fg)]",
          "transition-[border-color,box-shadow] duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
          "hover:border-[var(--star-fg-3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
          "disabled:cursor-not-allowed disabled:opacity-50",
          size === "sm" ? "h-8 min-w-40 px-2.5 text-xs" : "h-10 min-w-48 px-3 text-sm",
        )}
      >
        <span className={cn("truncate", !selected && "text-[var(--star-fg-3)]")}>
          {selected?.label ?? placeholder}
        </span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
          className={cn(
            "size-4 shrink-0 text-[var(--star-fg-3)] transition-transform duration-[var(--star-duration)] ease-[var(--star-ease-out)]",
            open && "rotate-180",
          )}
        >
          <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            ref={panelRef}
            id={listId}
            role="listbox"
            aria-label={label}
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98, transition: EASE_IN_FAST }}
            transition={SPRING_POP}
            className={cn(
              "absolute left-0 top-full z-40 mt-1 max-h-64 w-full min-w-full overflow-y-auto",
              "rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-1",
              "shadow-[var(--star-shadow-pop)]",
            )}
            data-star-scroll=""
          >
            {options.map((option, index) => {
              const isSelected = option.value === current;
              return (
                <div
                  key={option.value}
                  role="option"
                  aria-selected={isSelected}
                  aria-disabled={option.disabled || undefined}
                  data-active={index === activeIndex ? "true" : undefined}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => commit(index)}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-2 rounded-[6px] px-2.5 py-1.5 text-sm",
                    "text-[var(--star-fg-2)] transition-colors duration-[var(--star-duration-fast)]",
                    "hover:bg-[var(--star-surface-2)] data-[active=true]:bg-[var(--star-surface-2)] data-[active=true]:text-[var(--star-fg)]",
                    option.disabled && "pointer-events-none opacity-40",
                    isSelected && "text-[var(--star-fg)]",
                  )}
                >
                  <span className="truncate">{option.label}</span>
                  {isSelected ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                      className="size-3.5 shrink-0 text-[var(--star-primary)]"
                    >
                      <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : null}
                </div>
              );
            })}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
