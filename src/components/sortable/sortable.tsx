"use client";

import {
  forwardRef,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { Reorder, useReducedMotion } from "motion/react";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";

/** 排序方向 */
export type SortableOrientation = "vertical" | "horizontal";

/** 可排序条目 */
export interface SortableItem {
  /** 稳定标识，用于受控顺序与动画布局 */
  id: string;
  /** 默认条目的主体内容 */
  content: ReactNode;
  /** 无障碍名称，默认取 content 的文字 */
  label?: string;
  /** 该条目是否禁止拖动 */
  disabled?: boolean;
}

/** 自定义条目渲染状态 */
export interface SortableRenderState {
  /** 当前顺序中的索引 */
  index: number;
  /** 是否正在拖动 */
  dragging: boolean;
  /** 是否禁用 */
  disabled: boolean;
  /** 拖动手柄槽位；handle=false 时为 null */
  handle: ReactNode;
}

/** 排序列表属性 */
export interface SortableProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onDragStart" | "onDragEnd"> {
  /** 全部条目 */
  items: SortableItem[];
  /** 受控顺序 */
  value?: string[];
  /** 非受控初始顺序 */
  defaultValue?: string[];
  /** 顺序变化回调，第二参数为按新顺序整理后的条目 */
  onValueChange?: (ids: string[], items: SortableItem[]) => void;
  /** 排列方向，默认 vertical */
  orientation?: SortableOrientation;
  /**
   * 指针拖动的边界，默认 "container"。
   * "container" 时拖动被限制在 Sortable 列表容器的可视范围内；
   * "none" 时保持自由拖动，不做容器边界限制。
   */
  dragBoundary?: "container" | "none";
  /** 是否整体禁用，默认 false */
  disabled?: boolean;
  /** 条目间距，默认 8px */
  gap?: string;
  /** 是否显示拖动手柄，默认 true */
  handle?: boolean;
  /** 条目额外类名 */
  itemClassName?: string;
  /** 自定义条目渲染 */
  renderItem?: (item: SortableItem, state: SortableRenderState) => ReactNode;
  /** 空列表内容 */
  empty?: ReactNode;
  /** 列表无障碍名称，默认「可排序列表」 */
  ariaLabel?: string;
  /** 开始拖动某项 */
  onDragStart?: (id: string) => void;
  /** 结束拖动某项 */
  onDragEnd?: (id: string, ids: string[]) => void;
}

const GRAB_KEYS = new Set([
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "Home",
  "End",
  "Escape",
]);

/**
 * 把持久化顺序与最新条目对齐：
 * 去掉已不存在的 id 与重复项，新加入的条目按数组原顺序追加到末尾。
 * @param items 最新条目
 * @param order 已有顺序
 * @returns 与 items 一一对应的顺序
 */
export function reconcileOrder(items: SortableItem[], order: string[]): string[] {
  const available = new Set(items.map((item) => item.id));
  const seen = new Set<string>();
  const kept = order.filter((id) => {
    if (!available.has(id) || seen.has(id)) return false;
    seen.add(id);
    return true;
  });
  return [...kept, ...items.map((item) => item.id).filter((id) => !seen.has(id))];
}

/**
 * 按方向移动单个条目；起点或终点相同时返回原数组，避免无意义回写。
 * @param order 当前顺序
 * @param id 要移动的条目
 * @param direction 移动方向
 * @returns 新顺序
 */
export function moveSortableId(
  order: string[],
  id: string,
  direction: "up" | "down" | "start" | "end",
): string[] {
  const index = order.indexOf(id);
  if (index < 0) return order;
  const target =
    direction === "start"
      ? 0
      : direction === "end"
        ? order.length - 1
        : direction === "up"
          ? index - 1
          : index + 1;
  if (target < 0 || target >= order.length || target === index) return order;
  const next = order.slice();
  next.splice(index, 1);
  next.splice(target, 0, id);
  return next;
}

function DragHandle() {
  return (
    <span
      aria-hidden="true"
      data-star-sortable-handle=""
      className="inline-flex size-7 shrink-0 items-center justify-center rounded-[var(--star-radius-xs)] text-[var(--star-fg-3)]"
    >
      <svg viewBox="0 0 20 20" className="size-3.5" fill="currentColor">
        {[5, 10, 15].map((y) => (
          <g key={y}>
            <circle cx="6" cy={y} r="1.2" />
            <circle cx="14" cy={y} r="1.2" />
          </g>
        ))}
      </svg>
    </span>
  );
}

/**
 * 拖动排序
 * 复用 motion 的 Reorder：指针拖动、自动滚动、Space 抓取、方向键移动、Esc 取消都可直接使用。
 * 受控与非受控只暴露一套 value / defaultValue / onValueChange；新条目会自动补齐顺序。
 * @param props 条目、顺序、方向与拖拽回调
 * @returns 排序列表
 */
export const Sortable = forwardRef<HTMLDivElement, SortableProps>(function Sortable(
  {
    className,
    items,
    value,
    defaultValue,
    onValueChange,
    orientation = "vertical",
    dragBoundary = "container",
    disabled = false,
    gap = "var(--star-space-2)",
    handle = true,
    itemClassName,
    renderItem,
    empty,
    ariaLabel = "可排序列表",
    onDragStart,
    onDragEnd,
    ...props
  },
  ref,
) {
  const [current, setCurrent] = useControllableState<string[]>({
    value,
    defaultValue: defaultValue ?? items.map((item) => item.id),
    onChange: (ids) => onValueChange?.(ids, orderItems(items, ids)),
  });
  const [draggingId, setDraggingId] = useState<string>();
  const [grabbedId, setGrabbedId] = useState<string>();
  const originalOrderRef = useRef<string[]>([]);
  const orderRef = useRef<string[]>([]);
  const itemRefs = useRef(new Map<string, HTMLLIElement>());
  const dragBoundaryRef = useRef<HTMLUListElement | null>(null);
  const instructionsId = useId();
  const reduce = useReducedMotion();
  const order = reconcileOrder(items, current);
  orderRef.current = order;
  const byId = new Map(items.map((item) => [item.id, item]));
  const orderedItems = order.flatMap((id) => {
    const item = byId.get(id);
    return item ? [item] : [];
  });

  function commitOrder(next: string[]) {
    orderRef.current = next;
    setCurrent(next);
  }

  function focusItem(id: string) {
    itemRefs.current.get(id)?.focus();
  }

  function focusRelative(id: string, key: string) {
    const index = orderedItems.findIndex((item) => item.id === id);
    if (index < 0) return false;
    const step =
      key === "Home"
        ? -index
        : key === "End"
          ? orderedItems.length - 1 - index
          : orientation === "horizontal"
            ? key === "ArrowLeft"
              ? -1
              : key === "ArrowRight"
                ? 1
                : 0
            : key === "ArrowUp"
              ? -1
              : key === "ArrowDown"
                ? 1
                : 0;
    if (!step) return false;

    let target = index + step;
    while (target >= 0 && target < orderedItems.length) {
      const candidate = orderedItems[target];
      if (!(disabled || candidate.disabled)) {
        focusItem(candidate.id);
        return true;
      }
      target += Math.sign(step);
    }
    return false;
  }

  return (
    <div
      ref={ref}
      data-star-sortable=""
      data-orientation={orientation}
      data-disabled={String(disabled)}
      data-drag-boundary={dragBoundary}
      className={cn("relative min-w-0", className)}
      {...props}
    >
      <p id={instructionsId} className="sr-only">
        按空格抓取条目，用方向键移动，再按空格放下；Esc 取消本次移动。
      </p>

      {orderedItems.length ? (
        <Reorder.Group
          ref={dragBoundaryRef}
          as="ul"
          axis={orientation === "horizontal" ? "x" : "y"}
          values={order}
          onReorder={(next) => setCurrent(next)}
          aria-label={ariaLabel}
          aria-describedby={instructionsId}
          data-star-scroll=""
          data-drag-boundary={dragBoundary}
          className={cn(
            "flex min-w-0 list-none p-0",
            orientation === "horizontal"
              ? "flex-row gap-0 overflow-x-auto pb-2"
              : "flex-col overflow-visible",
          )}
          style={{ gap }}
        >
          {orderedItems.map((item, index) => {
            const itemDisabled = disabled || item.disabled === true;
            const dragging = draggingId === item.id || grabbedId === item.id;
            const handleNode = handle ? <DragHandle /> : null;
            return (
              <Reorder.Item
                key={item.id}
                as="li"
                value={item.id}
                ref={(node: HTMLLIElement | null) => {
                  if (node) itemRefs.current.set(item.id, node);
                  else itemRefs.current.delete(item.id);
                }}
                {...(itemDisabled ? { drag: false } : {})}
                {...(itemDisabled ? { tabIndex: -1 } : {})}
                dragConstraints={
                  dragBoundary === "container" ? dragBoundaryRef : false
                }
                dragElastic={dragBoundary === "container" ? 0 : 0.08}
                aria-label={
                  item.label ??
                  (typeof item.content === "string" ? item.content : undefined)
                }
                aria-roledescription="可拖动排序项"
                aria-disabled={itemDisabled || undefined}
                data-dragging={String(dragging)}
                data-disabled={String(itemDisabled)}
                data-drag-boundary={dragBoundary}
                data-star-motion=""
                onDragStart={() => {
                  setGrabbedId(undefined);
                  setDraggingId(item.id);
                  onDragStart?.(item.id);
                }}
                onDragEnd={() => {
                  setDraggingId((active) => (active === item.id ? undefined : active));
                  onDragEnd?.(item.id, orderRef.current);
                }}
                onBlur={(event) => {
                  if (
                    grabbedId !== item.id ||
                    (event.relatedTarget instanceof Node &&
                      event.currentTarget.contains(event.relatedTarget))
                  ) {
                    return;
                  }
                  setGrabbedId(undefined);
                  onDragEnd?.(item.id, orderRef.current);
                }}
                onKeyDown={(event) => {
                  if (
                    event.target !== event.currentTarget ||
                    itemDisabled ||
                    event.repeat ||
                    event.altKey ||
                    event.ctrlKey ||
                    event.metaKey
                  ) {
                    return;
                  }

                  if (event.key === " ") {
                    event.preventDefault();
                    if (grabbedId === item.id) {
                      setGrabbedId(undefined);
                      onDragEnd?.(item.id, orderRef.current);
                    } else {
                      setDraggingId(undefined);
                      originalOrderRef.current = orderRef.current;
                      setGrabbedId(item.id);
                      onDragStart?.(item.id);
                    }
                    return;
                  }

                  if (grabbedId !== item.id) {
                    if (GRAB_KEYS.has(event.key) && event.key !== "Escape") {
                      if (focusRelative(item.id, event.key)) event.preventDefault();
                    }
                    return;
                  }
                  if (!GRAB_KEYS.has(event.key)) return;
                  event.preventDefault();

                  if (event.key === "Escape") {
                    commitOrder(originalOrderRef.current);
                    setGrabbedId(undefined);
                    onDragEnd?.(item.id, originalOrderRef.current);
                    return;
                  }

                  const direction =
                    event.key === "Home"
                      ? "start"
                      : event.key === "End"
                        ? "end"
                        : orientation === "horizontal"
                          ? event.key === "ArrowLeft"
                            ? "up"
                            : event.key === "ArrowRight"
                              ? "down"
                              : undefined
                          : event.key === "ArrowUp"
                            ? "up"
                            : event.key === "ArrowDown"
                              ? "down"
                              : undefined;
                  if (!direction) return;
                  commitOrder(moveSortableId(orderRef.current, item.id, direction));
                }}
                whileDrag={reduce ? undefined : { scale: 1.015 }}
                transition={reduce ? { duration: 0 } : undefined}
                className={cn(
                  "relative flex min-w-0 touch-none select-none items-center rounded-[var(--star-radius-md)]",
                  "border border-[var(--star-border)] bg-[var(--star-surface)] px-2.5 py-2.5 text-sm",
                  "shadow-[var(--star-shadow-card)] outline-none",
                  "transition-[border-color,box-shadow,background-color] duration-[var(--star-duration)]",
                  "focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                  itemDisabled
                    ? "cursor-not-allowed opacity-45"
                    : "cursor-grab active:cursor-grabbing",
                  dragging &&
                    "z-10 border-[var(--star-primary)] bg-[var(--star-surface)] shadow-[var(--star-shadow-float)]",
                  orientation === "horizontal" && "min-w-52 shrink-0",
                  itemClassName,
                )}
              >
                {renderItem
                  ? renderItem(item, {
                      index,
                      dragging,
                      disabled: itemDisabled,
                      handle: handleNode,
                    })
                  : (
                    <>
                      {handleNode}
                      <span className="min-w-0 flex-1 truncate px-1.5">{item.content}</span>
                      <span
                        aria-hidden="true"
                        className="w-7 shrink-0 text-right font-mono text-star-2xs tabular-nums text-[var(--star-fg-3)]"
                      >
                        {index + 1}
                      </span>
                    </>
                  )}
              </Reorder.Item>
            );
          })}
        </Reorder.Group>
      ) : (
        <div className="grid min-h-24 place-items-center rounded-[var(--star-radius-md)] border border-dashed border-[var(--star-border)] bg-[var(--star-surface-2)] px-4 text-xs text-[var(--star-fg-3)]">
          {empty ?? "暂无可排序项"}
        </div>
      )}
    </div>
  );
});

function orderItems(items: SortableItem[], ids: string[]): SortableItem[] {
  const byId = new Map(items.map((item) => [item.id, item]));
  return reconcileOrder(items, ids).flatMap((id) => {
    const item = byId.get(id);
    return item ? [item] : [];
  });
}
