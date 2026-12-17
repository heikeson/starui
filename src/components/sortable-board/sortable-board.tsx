"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { Reorder, useReducedMotion } from "motion/react";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";

/** 看板条目 */
export interface SortableBoardItem {
  /** 全局唯一标识，跨列移动时依赖此值 */
  id: string;
  /** 条目主体内容 */
  content: ReactNode;
  /** 无障碍名称，默认取 content 的文字 */
  label?: string;
  /** 该条目是否禁止拖动 */
  disabled?: boolean;
}

/** 看板列 */
export interface SortableBoardColumn {
  /** 列标识 */
  id: string;
  /** 列标题 */
  title: ReactNode;
  /** 列说明 */
  description?: ReactNode;
  /** 该列初始条目 */
  items: SortableBoardItem[];
  /** 该列是否整体禁止拖动 */
  disabled?: boolean;
}

/** 看板顺序：列 id → 条目 id 列表 */
export type SortableBoardValue = Record<string, string[]>;

/** 自定义看板条目渲染状态 */
export interface SortableBoardRenderState {
  /** 当前列 id */
  columnId: string;
  /** 当前列内索引 */
  index: number;
  /** 是否正在指针拖动 */
  dragging: boolean;
  /** 是否禁用 */
  disabled: boolean;
}

/** 跨列拖动排序属性 */
export interface SortableBoardProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "defaultValue" | "onDragStart" | "onDragEnd"> {
  /** 看板列与初始条目 */
  columns: SortableBoardColumn[];
  /** 受控顺序 */
  value?: SortableBoardValue;
  /** 非受控初始顺序 */
  defaultValue?: SortableBoardValue;
  /** 顺序变化回调；跨列时可能连续触发两次，请始终以最新值覆盖 */
  onValueChange?: (value: SortableBoardValue) => void;
  /** 是否整体禁用，默认 false */
  disabled?: boolean;
  /** 条目额外类名 */
  itemClassName?: string;
  /** 列额外类名 */
  columnClassName?: string;
  /** 自定义条目渲染 */
  renderItem?: (item: SortableBoardItem, state: SortableBoardRenderState) => ReactNode;
  /** 空列内容 */
  empty?: ReactNode;
  /** 是否允许把条目从一列移动到另一列，默认全部允许 */
  canMove?: (id: string, fromColumn: string, toColumn: string) => boolean;
  /** 看板无障碍名称，默认「可跨列排序看板」 */
  ariaLabel?: string;
  /** 列宽；默认 min(18rem, calc(100vw - 2.5rem))，窄屏自适应且宽屏保持稳定 */
  columnWidth?: string;
  /** 是否显示列头计数，默认 true */
  showCount?: boolean;
  /** 拖动时是否高亮指针所在列，默认 true */
  highlightDropTarget?: boolean;
}

const DEFAULT_COLUMN_WIDTH = "min(18rem, calc(100vw - 2.5rem))";

/**
 * 读取指针下方的看板列 id；只接受当前看板内的列，避免嵌套看板串扰。
 * @param root 当前看板根节点
 * @param point motion 提供的页面坐标
 * @param ignored 正在拖动的元素，避免它遮住指针下方的列
 * @returns 指针所在列 id，未命中时为 undefined
 */
export function getColumnAtPoint(
  root: HTMLElement | null,
  point: { x: number; y: number },
  ignored?: Element | null,
): string | undefined {
  if (
    !root ||
    typeof document === "undefined" ||
    typeof document.elementFromPoint !== "function"
  ) {
    return undefined;
  }

  const scrollX = typeof window === "undefined" ? 0 : window.scrollX;
  const scrollY = typeof window === "undefined" ? 0 : window.scrollY;
  const x = point.x - scrollX;
  const y = point.y - scrollY;
  const readColumn = (candidate: Element | null | undefined) => {
    if (!candidate) return undefined;
    const column = candidate.closest<HTMLElement>(
      "[data-star-sortable-board-column]",
    );
    if (
      !column ||
      !root.contains(column) ||
      column.closest("[data-star-sortable-board]") !== root
    ) {
      return undefined;
    }
    return column.getAttribute("data-star-sortable-board-column") ?? undefined;
  };

  const hit = document.elementFromPoint(x, y);
  if (!(hit instanceof Element)) return undefined;

  if (!ignored?.contains(hit)) return readColumn(hit);

  if (typeof document.elementsFromPoint === "function") {
    for (const candidate of document.elementsFromPoint(x, y)) {
      if (ignored.contains(candidate)) continue;
      const columnId = readColumn(candidate);
      if (columnId) return columnId;
    }
  }

  return undefined;
}

/**
 * 把持久化看板顺序与最新列数据对齐：
 * 去重、移除未知项，新条目追加到其声明列末尾。
 * @param columns 最新列与条目
 * @param value 已有顺序
 * @returns 覆盖所有列且条目全局唯一的顺序
 */
export function normalizeBoardValue(
  columns: SortableBoardColumn[],
  value: SortableBoardValue,
): SortableBoardValue {
  const itemIds = new Map<string, string>();
  for (const column of columns) {
    for (const item of column.items) {
      if (!itemIds.has(item.id)) itemIds.set(item.id, column.id);
    }
  }

  const assigned = new Set<string>();
  for (const column of columns) {
    for (const id of value[column.id] ?? []) {
      if (itemIds.has(id)) assigned.add(id);
    }
  }

  const seen = new Set<string>();
  const next: SortableBoardValue = {};
  for (const column of columns) {
    const ids = value[column.id] ?? [];
    const kept = ids.filter((id) => {
      if (!itemIds.has(id) || seen.has(id)) return false;
      seen.add(id);
      return true;
    });
    for (const item of column.items) {
      if (
        seen.has(item.id) ||
        assigned.has(item.id) ||
        itemIds.get(item.id) !== column.id
      ) {
        continue;
      }
      seen.add(item.id);
      kept.push(item.id);
    }
    next[column.id] = kept;
  }
  return next;
}

/**
 * 把条目移动到目标列；用于外部按钮、菜单等非拖拽操作。
 * @param value 当前看板顺序
 * @param id 要移动的条目
 * @param toColumn 目标列
 * @param index 目标索引；默认追加到末尾
 * @returns 新顺序
 */
export function moveBoardItem(
  value: SortableBoardValue,
  id: string,
  toColumn: string,
  index?: number,
): SortableBoardValue {
  const next: SortableBoardValue = {};
  for (const [columnId, ids] of Object.entries(value)) {
    next[columnId] = ids.filter((itemId) => itemId !== id);
  }
  const target = next[toColumn] ?? [];
  const insertAt = index === undefined ? target.length : Math.max(0, Math.min(index, target.length));
  target.splice(insertAt, 0, id);
  next[toColumn] = target;
  return next;
}

function BoardDragHandle() {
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
 * 跨列拖动排序
 * 在同一个 `Reorder.Board` 内组合多个纵向 `Reorder.Group`：列内重排、跨列移动、
 * 指针自动滚动与键盘 Space / 方向键 / Home / End / Esc 都由 motion 接管。
 * 条目 id 必须跨列唯一；跨列移动时顺序回调可能连续触发两次，以最后值为准。
 * @param props 列、条目、顺序、移动限制与自定义渲染
 * @returns 可跨列拖动的看板
 */
export const SortableBoard = forwardRef<HTMLDivElement, SortableBoardProps>(
  function SortableBoard(
    {
      className,
      columns,
      value,
      defaultValue,
      onValueChange,
      disabled = false,
      itemClassName,
      columnClassName,
      renderItem,
      empty,
      canMove,
      ariaLabel = "可跨列排序看板",
      columnWidth,
      showCount = true,
      highlightDropTarget = true,
      ...props
    },
    ref,
  ) {
    const rootRef = useRef<HTMLDivElement>(null);
    const setRootRef = useCallback(
      (node: HTMLDivElement | null) => {
        rootRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref],
    );
    const initialValue = Object.fromEntries(
      columns.map((column) => [column.id, column.items.map((item) => item.id)]),
    );
    const [current, setCurrent] = useControllableState<SortableBoardValue>({
      value,
      defaultValue: defaultValue ?? initialValue,
      onChange: (next) => onValueChange?.(next),
    });
    const currentRef = useRef(current);
    currentRef.current = current;
    const [draggingId, setDraggingId] = useState<string>();
    const itemRefs = useRef(new Map<string, HTMLLIElement>());
    const columnRefs = useRef(new Map<string, HTMLElement>());
    const dropTargetColumnRef = useRef<string | undefined>(undefined);
    const draggingElementRef = useRef<HTMLElement | null>(null);
    const instructionsId = useId();
    const reduce = useReducedMotion();
    const resolvedColumnWidth = columnWidth?.trim() || DEFAULT_COLUMN_WIDTH;
    const order = normalizeBoardValue(columns, current);
    const byId = new Map(
      columns.flatMap((column) => column.items.map((item) => [item.id, item] as const)),
    );
    const dragSourceColumn = draggingId
      ? columns.find((column) => (order[column.id] ?? []).includes(draggingId))
      : undefined;
    const columnContaining = (ids: string[]) =>
      columns.find((column) =>
        ids.some((id) => (order[column.id] ?? []).includes(id)),
      );

    const clearDropTargets = useCallback(() => {
      dropTargetColumnRef.current = undefined;
      for (const columnId of columnRefs.current.keys()) {
        const node = columnRefs.current.get(columnId);
        if (!node) continue;
        node.setAttribute("data-drop-target", "false");
        node.setAttribute("data-drop-allowed", "false");
        const empty = node.querySelector<HTMLElement>(
          "[data-star-sortable-board-empty]",
        );
        empty?.setAttribute("data-drop-target", "false");
        empty?.setAttribute("data-drop-active", "false");
      }
    }, []);

    useEffect(() => {
      if (!draggingId) return;

      const clearDropTarget = () => {
        draggingElementRef.current = null;
        clearDropTargets();
      };
      window.addEventListener("pointerup", clearDropTarget);
      window.addEventListener("pointercancel", clearDropTarget);
      window.addEventListener("blur", clearDropTarget);

      return () => {
        window.removeEventListener("pointerup", clearDropTarget);
        window.removeEventListener("pointercancel", clearDropTarget);
        window.removeEventListener("blur", clearDropTarget);
      };
    }, [clearDropTargets, draggingId]);

    function commitColumn(columnId: string, ids: string[]) {
      const next = { ...currentRef.current, [columnId]: ids };
      currentRef.current = next;
      setCurrent(next);
    }

    function canDropInto(column: SortableBoardColumn): boolean {
      if (!draggingId) return false;
      if (disabled || dragSourceColumn?.disabled || column.disabled) return false;
      const item = byId.get(draggingId);
      if (item?.disabled) return false;
      if (!dragSourceColumn) return true;
      return canMove?.(draggingId, dragSourceColumn.id, column.id) ?? true;
    }

    function highlightColumn(columnId?: string) {
      if (columnId === dropTargetColumnRef.current) return;
      clearDropTargets();
      if (!columnId) return;

      const column = columns.find((candidate) => candidate.id === columnId);
      const node = columnRefs.current.get(columnId);
      if (!column || !node) return;

      const allowed = canDropInto(column);
      dropTargetColumnRef.current = columnId;
      node.setAttribute("data-drop-target", "true");
      node.setAttribute("data-drop-allowed", String(allowed));
      const empty = node.querySelector<HTMLElement>(
        "[data-star-sortable-board-empty]",
      );
      empty?.setAttribute("data-drop-target", "true");
      empty?.setAttribute("data-drop-active", String(allowed));
    }

    const highlightColumnRef = useRef(highlightColumn);
    highlightColumnRef.current = highlightColumn;

    useEffect(() => {
      if (!draggingId || !highlightDropTarget) return;

      const handlePointerMove = (event: PointerEvent) => {
        const nextColumnId = getColumnAtPoint(
          rootRef.current,
          {
            x: event.clientX + window.scrollX,
            y: event.clientY + window.scrollY,
          },
          draggingElementRef.current,
        );
        highlightColumnRef.current(nextColumnId);
      };

      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      return () => {
        window.removeEventListener("pointermove", handlePointerMove);
      };
    }, [draggingId, highlightDropTarget]);

    return (
      <div
        ref={setRootRef}
        data-star-sortable-board=""
        data-disabled={String(disabled)}
        data-show-count={String(showCount)}
        data-highlight-drop-target={String(highlightDropTarget)}
        className={cn("min-w-0", className)}
        {...props}
      >
        <p id={instructionsId} className="sr-only">
          按空格抓取条目，用方向键在列内或跨列移动，再按空格放下；Esc 取消本次移动。
        </p>

        <Reorder.Board
          canMove={(id, from, to) => {
            const fromColumn =
              columns.find((column) => (order[column.id] ?? []).includes(String(id))) ??
              columnContaining(from as string[]);
            const toColumn =
              columnContaining(to as string[]) ??
              columns.find((column) => (order[column.id] ?? []).length === 0);
            if (disabled || fromColumn?.disabled || toColumn?.disabled) return false;
            const item = byId.get(String(id));
            if (item?.disabled) return false;
            if (!fromColumn || !toColumn) return true;
            return canMove?.(String(id), fromColumn.id, toColumn.id) ?? true;
          }}
        >
          <div
            data-star-scroll=""
            role="group"
            aria-label={ariaLabel}
            className="flex min-w-0 gap-3 overflow-x-auto pb-2"
          >
            {columns.map((column) => {
              const columnDisabled = disabled || column.disabled === true;
              const ids = order[column.id] ?? [];
              const items = ids.flatMap((id) => {
                const item = byId.get(id);
                return item ? [item] : [];
              });
              const title =
                typeof column.title === "string" ? column.title : String(column.id);
              return (
                <section
                  key={column.id}
                  ref={(node) => {
                    if (node) columnRefs.current.set(column.id, node);
                    else columnRefs.current.delete(column.id);
                  }}
                  data-star-sortable-board-column={column.id}
                  data-drop-target="false"
                  data-drop-allowed="false"
                  aria-label={title}
                  style={
                    {
                      "--star-sortable-board-column-width": resolvedColumnWidth,
                    } as CSSProperties
                  }
                  className={cn(
                    "flex w-[var(--star-sortable-board-column-width)] max-w-full min-w-0 shrink-0 flex-col gap-3",
                    "rounded-[var(--star-radius-lg)] border border-[var(--star-border)]",
                    "bg-[var(--star-surface-2)] p-3 shadow-[var(--star-shadow-card)]",
                    "transition-[border-color,background-color,box-shadow] duration-[var(--star-duration)]",
                    columnDisabled && "opacity-60",
                    columnClassName,
                  )}
                >
                  <header className="flex min-w-0 items-start gap-2 px-0.5">
                    <div className="min-w-0 flex-1">
                      <h3 className="break-words text-sm font-semibold leading-snug">
                        {column.title}
                      </h3>
                      {column.description ? (
                        <p className="mt-1 break-words text-star-xs leading-relaxed text-[var(--star-fg-3)]">
                          {column.description}
                        </p>
                      ) : null}
                    </div>
                    {showCount ? (
                      <span
                        data-star-sortable-board-count=""
                        aria-label={`${items.length} 项`}
                        className="mt-0.5 shrink-0 rounded-full bg-[var(--star-surface)] px-2 py-0.5 font-mono text-star-2xs tabular-nums text-[var(--star-fg-3)]"
                      >
                        {items.length}
                      </span>
                    ) : null}
                  </header>

                  <Reorder.Group
                    as="ul"
                    axis="y"
                    values={ids}
                    onReorder={(next) => commitColumn(column.id, next)}
                    aria-label={`${title} 可排序列表`}
                    aria-describedby={instructionsId}
                    data-star-sortable-board-list={column.id}
                    className="flex min-h-24 list-none flex-col gap-2 p-0"
                  >
                    {items.map((item, index) => {
                      const itemDisabled = columnDisabled || item.disabled === true;
                      const dragging = draggingId === item.id;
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
                          dragElastic={0.08}
                          aria-label={
                            item.label ??
                            (typeof item.content === "string" ? item.content : undefined)
                          }
                          aria-roledescription="可跨列拖动排序项"
                          aria-disabled={itemDisabled || undefined}
                          data-dragging={String(dragging)}
                          data-disabled={String(itemDisabled)}
                          data-star-motion=""
                          onDragStart={() => {
                            draggingElementRef.current =
                              itemRefs.current.get(item.id) ?? null;
                            setDraggingId(item.id);
                            clearDropTargets();
                          }}
                          onDragEnd={() => {
                            draggingElementRef.current = null;
                            setDraggingId((active) =>
                              active === item.id ? undefined : active,
                            );
                            clearDropTargets();
                          }}
                          whileDrag={reduce ? undefined : { scale: 1.015 }}
                          transition={reduce ? { duration: 0 } : undefined}
                          className={cn(
                            "relative flex min-w-0 touch-none select-none items-center rounded-[var(--star-radius-md)]",
                            "border border-[var(--star-border)] bg-[var(--star-surface)] px-3 py-2.5 text-sm",
                            "shadow-[var(--star-shadow-card)] outline-none",
                            "transition-[border-color,box-shadow,background-color] duration-[var(--star-duration)]",
                            "focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                            itemDisabled
                              ? "cursor-not-allowed opacity-45"
                              : "cursor-grab active:cursor-grabbing",
                            dragging &&
                              "z-10 border-[var(--star-primary)] shadow-[var(--star-shadow-float)]",
                            itemClassName,
                          )}
                        >
                          {renderItem ? (
                            renderItem(item, {
                              columnId: column.id,
                              index,
                              dragging,
                              disabled: itemDisabled,
                            })
                          ) : (
                            <>
                              <BoardDragHandle />
                              <span className="min-w-0 flex-1 truncate px-1.5">
                                {item.content}
                              </span>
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
                    {!items.length ? (
                      <li
                        data-star-sortable-board-empty=""
                        data-drop-target="false"
                        data-drop-active="false"
                        className={cn(
                          "grid min-h-20 place-items-center rounded-[var(--star-radius-md)]",
                          "border border-dashed px-3 text-center text-star-xs",
                          "border-[var(--star-border)] text-[var(--star-fg-3)]",
                          "transition-[border-color,background-color,color] duration-[var(--star-duration)]",
                        )}
                      >
                        {empty !== undefined ? (
                          empty
                        ) : (
                          <>
                            <span data-star-sortable-board-empty-idle>
                              拖到这里
                            </span>
                            <span
                              data-star-sortable-board-empty-active
                              className="hidden"
                            >
                              松手放入
                            </span>
                            <span
                              data-star-sortable-board-empty-blocked
                              className="hidden"
                            >
                              此列不可放入
                            </span>
                          </>
                        )}
                      </li>
                    ) : null}
                  </Reorder.Group>
                </section>
              );
            })}
          </div>
        </Reorder.Board>
      </div>
    );
  },
);
