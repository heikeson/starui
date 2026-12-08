"use client";

import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";

/** 分栏方向：横向为左右，纵向为上下 */
export type SplitPaneOrientation = "horizontal" | "vertical";

/** 分栏属性 */
export interface SplitPaneProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** 受控分栏比例，范围由 min / max 约束，单位为百分比 */
  value?: number;
  /** 非受控初始比例，默认 50 */
  defaultValue?: number;
  /** 拖动或键盘调整时触发 */
  onValueChange?: (value: number) => void;
  /** 开始指针拖动时触发 */
  onResizeStart?: () => void;
  /** 一次拖动结束或一次键盘调整结束时触发 */
  onResizeEnd?: (value: number) => void;
  /** 分栏方向，默认 horizontal */
  orientation?: SplitPaneOrientation;
  /** 第一栏最小比例，默认 15 */
  min?: number;
  /** 第一栏最大比例，默认 85 */
  max?: number;
  /** 键盘单步比例，默认 2；Shift 加速 5 倍 */
  step?: number;
  /** 双击分隔条恢复的比例，默认 50 */
  resetValue?: number;
  /** 双击是否复位，默认 true */
  resetOnDoubleClick?: boolean;
  /** 是否允许拖动与键盘调整，默认 true */
  resizable?: boolean;
  /** 是否允许键盘调整，默认 true */
  keyboardResizable?: boolean;
  /** 是否禁用全部交互，默认 false */
  disabled?: boolean;
  /** 分隔条厚度（px），默认 10 */
  dividerSize?: number;
  /** 是否显示分隔条中央抓手，默认 true */
  showHandle?: boolean;
  /** 自定义分隔条中央内容 */
  handleContent?: ReactNode;
  /** 第一栏内容 */
  first: ReactNode;
  /** 第二栏内容 */
  second: ReactNode;
  /** 分隔条无障碍名称，默认「调整分栏大小」 */
  dividerLabel?: string;
  /** 第一栏额外类名 */
  firstClassName?: string;
  /** 第二栏额外类名 */
  secondClassName?: string;
  /** 分隔条额外类名 */
  dividerClassName?: string;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * 可调整分栏
 * 用 CSS fr 在扣除分隔条后分配剩余空间，面板最小尺寸由 minmax(0, …) 兜底。
 * 指针移动在 rAF 内合并，拖动结束才触发 onResizeEnd；分隔条支持方向键、Home / End
 * 与双击复位，并提供完整的 separator 语义。
 * @param props 比例、范围、方向、两栏内容与回调
 * @returns 分栏容器
 */
export const SplitPane = forwardRef<HTMLDivElement, SplitPaneProps>(function SplitPane(
  {
    className,
    value,
    defaultValue = 50,
    onValueChange,
    onResizeStart,
    onResizeEnd,
    orientation = "horizontal",
    min = 15,
    max = 85,
    step = 2,
    resetValue = 50,
    resetOnDoubleClick = true,
    resizable = true,
    keyboardResizable = true,
    disabled = false,
    dividerSize = 10,
    showHandle = true,
    handleContent,
    first,
    second,
    dividerLabel = "调整分栏大小",
    firstClassName,
    secondClassName,
    dividerClassName,
    style,
    ...props
  },
  ref,
) {
  const safeMin = clamp(min, 0, 100);
  const safeMax = clamp(Math.max(max, safeMin), safeMin, 100);
  const [current, setCurrent] = useControllableState<number>({
    value,
    defaultValue: clamp(defaultValue, safeMin, safeMax),
    onChange: (next) => onValueChange?.(next),
  });
  const [dragging, setDragging] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const currentRef = useRef(current);
  const pendingRef = useRef<number | undefined>(undefined);
  const frameRef = useRef(0);
  const baseId = useId();
  const firstId = `${baseId}-first`;
  const secondId = `${baseId}-second`;
  currentRef.current = current;

  useEffect(
    () => () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
    },
    [],
  );

  const horizontal = orientation === "horizontal";
  const interactive = resizable && !disabled;
  const keyboardEnabled = interactive && keyboardResizable;
  const resolvedDividerSize = Math.max(4, dividerSize);
  const ratio = clamp(current, safeMin, safeMax);

  function commit(next: number, end = false) {
    const bounded = clamp(next, safeMin, safeMax);
    if (bounded === currentRef.current) {
      if (end) onResizeEnd?.(bounded);
      return;
    }
    currentRef.current = bounded;
    setCurrent(bounded);
    if (end) onResizeEnd?.(bounded);
  }

  function ratioFromPointer(event: ReactPointerEvent<HTMLDivElement>): number {
    const rect = rootRef.current?.getBoundingClientRect();
    if (!rect) return currentRef.current;
    const raw = horizontal
      ? ((event.clientX - rect.left) / Math.max(rect.width, 1)) * 100
      : ((event.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
    return clamp(raw, safeMin, safeMax);
  }

  function queueRatio(next: number) {
    pendingRef.current = next;
    if (frameRef.current) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = 0;
      const queued = pendingRef.current;
      pendingRef.current = undefined;
      if (queued !== undefined) commit(queued);
    });
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (!interactive || event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    onResizeStart?.();
    document.body.style.userSelect = "none";
    document.body.style.cursor = horizontal ? "col-resize" : "row-resize";
    queueRatio(ratioFromPointer(event));
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!dragging) return;
    queueRatio(ratioFromPointer(event));
  }

  function finishPointer(event: ReactPointerEvent<HTMLDivElement>) {
    if (!dragging) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
    }
    const queued = pendingRef.current;
    pendingRef.current = undefined;
    if (queued !== undefined) commit(queued, true);
    document.body.style.userSelect = "";
    document.body.style.cursor = "";
    setDragging(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!keyboardEnabled) return;
    const decreaseKey = horizontal ? "ArrowLeft" : "ArrowUp";
    const increaseKey = horizontal ? "ArrowRight" : "ArrowDown";
    const delta = event.shiftKey ? step * 5 : step;
    let next: number | undefined;

    if (event.key === decreaseKey) next = currentRef.current - delta;
    else if (event.key === increaseKey) next = currentRef.current + delta;
    else if (event.key === "Home") next = safeMin;
    else if (event.key === "End") next = safeMax;
    else return;

    event.preventDefault();
    commit(next, true);
  }

  const gridStyle: CSSProperties = horizontal
    ? {
        gridTemplateColumns: `minmax(0, ${ratio}fr) auto minmax(0, ${100 - ratio}fr)`,
      }
    : {
        gridTemplateRows: `minmax(0, ${ratio}fr) auto minmax(0, ${100 - ratio}fr)`,
      };

  return (
    <div
      ref={(node) => {
        rootRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      data-star-split-pane=""
      data-orientation={orientation}
      data-dragging={String(dragging)}
      data-disabled={String(!interactive)}
      className={cn(
        "grid h-full min-h-0 w-full min-w-0 overflow-hidden",
        className,
      )}
      style={{ ...gridStyle, ...style }}
      {...props}
    >
      <div
        id={firstId}
        data-star-split-pane-first=""
        className={cn("min-h-0 min-w-0 overflow-hidden", firstClassName)}
      >
        {first}
      </div>

      <div
        role="separator"
        aria-orientation={horizontal ? "vertical" : "horizontal"}
        aria-label={dividerLabel}
        aria-controls={`${firstId} ${secondId}`}
        aria-valuemin={safeMin}
        aria-valuemax={safeMax}
        aria-valuenow={Math.round(ratio)}
        aria-disabled={!interactive || undefined}
        tabIndex={keyboardEnabled ? 0 : -1}
        data-star-split-pane-divider=""
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointer}
        onPointerCancel={finishPointer}
        onDoubleClick={() => {
          if (interactive && resetOnDoubleClick) commit(resetValue, true);
        }}
        onKeyDown={handleKeyDown}
        style={
          horizontal
            ? { width: resolvedDividerSize, boxSizing: "border-box" }
            : { height: resolvedDividerSize, boxSizing: "border-box" }
        }
        className={cn(
          "group relative z-10 flex touch-none select-none items-center justify-center",
          "bg-[var(--star-surface-2)] outline-none transition-colors duration-[var(--star-duration)]",
          "focus-visible:bg-[var(--star-primary-soft)] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--star-ring)]",
          horizontal
            ? "cursor-col-resize border-x border-[var(--star-border)]"
            : "cursor-row-resize border-y border-[var(--star-border)]",
          dragging && "bg-[var(--star-primary-soft)]",
          !interactive && "cursor-default opacity-55",
          dividerClassName,
        )}
      >
        {handleContent ?? (showHandle ? (
          <span
            aria-hidden="true"
            data-star-split-pane-handle=""
            className={cn(
              "rounded-full bg-[var(--star-border-strong)] transition-[width,height,background-color] duration-[var(--star-duration)]",
              horizontal ? "h-7 w-0.5" : "h-0.5 w-7",
              "group-hover:bg-[var(--star-primary)] group-focus-visible:bg-[var(--star-primary)]",
              dragging && "bg-[var(--star-primary)]",
            )}
          />
        ) : null)}
      </div>

      <div
        id={secondId}
        data-star-split-pane-second=""
        className={cn("min-h-0 min-w-0 overflow-hidden", secondClassName)}
      >
        {second}
      </div>
    </div>
  );
});
