"use client";

import {
  forwardRef,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { ScopedPortal } from "../portal";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";

/** 树节点 */
export interface SortableTreeNode {
  /** 全局唯一标识 */
  id: string;
  /** 节点主体内容 */
  content: ReactNode;
  /** 无障碍名称，默认取 content 的文字 */
  label?: string;
  /** 是否禁止拖动 */
  disabled?: boolean;
  /** 子节点 */
  children?: SortableTreeNode[];
}

/** 投放位置 */
export type SortableTreeDropPosition = "before" | "after" | "inside";

/** 扁平化后的可见行 */
export interface SortableTreeRow {
  /** 当前节点 */
  node: SortableTreeNode;
  /** 层级，从 0 开始 */
  depth: number;
  /** 父节点 id */
  parentId?: string;
  /** 同级索引 */
  index: number;
  /** 同级总数 */
  setSize: number;
  /** 是否包含子节点 */
  hasChildren: boolean;
  /** 是否展开 */
  expanded: boolean;
}

/** 自定义行渲染状态 */
export interface SortableTreeRenderState {
  /** 层级 */
  depth: number;
  /** 是否展开 */
  expanded: boolean;
  /** 是否正在拖动 */
  dragging: boolean;
  /** 当前投放位置 */
  dropPosition?: SortableTreeDropPosition;
  /** 是否禁用拖动 */
  disabled: boolean;
}

/** 完成一次投放时的事件 */
export interface SortableTreeDropEvent {
  /** 被移动的节点 */
  dragNode: SortableTreeNode;
  /** 投放目标节点 */
  targetNode: SortableTreeNode;
  /** 相对目标节点的位置 */
  position: SortableTreeDropPosition;
  /** 投放后的层级，从 0 开始 */
  depth: number;
  /** 投放后的完整树 */
  items: SortableTreeNode[];
}

/** 多层级拖动排序属性 */
export interface SortableTreeProps
  extends Omit<
    HTMLAttributes<HTMLDivElement>,
    "defaultValue" | "onDragStart" | "onDragEnd" | "onDrop"
  > {
  /** 初始树；未传 value / defaultValue 时使用 */
  items?: SortableTreeNode[];
  /** 受控树 */
  value?: SortableTreeNode[];
  /** 非受控初始树 */
  defaultValue?: SortableTreeNode[];
  /** 树变化回调 */
  onValueChange?: (items: SortableTreeNode[]) => void;
  /** 受控展开节点 */
  expandedIds?: string[];
  /** 非受控初始展开节点；默认展开所有父节点 */
  defaultExpandedIds?: string[];
  /** 展开节点变化回调 */
  onExpandedChange?: (ids: string[]) => void;
  /** 可开始拖动的层级，默认所有层级 */
  draggableLevels?: number[];
  /** 在层级白名单之上进一步过滤可拖动节点 */
  canDrag?: (node: SortableTreeNode, depth: number) => boolean;
  /** 最大层级深度，默认 4 */
  maxDepth?: number;
  /** 自定义是否允许投放 */
  canDrop?: (
    dragNode: SortableTreeNode,
    targetNode: SortableTreeNode,
    position: SortableTreeDropPosition,
    depth: number,
  ) => boolean;
  /** 是否显示拖动手柄，默认 true */
  handle?: boolean;
  /** 每级缩进像素，默认 18 */
  indent?: number;
  /** 启动拖动所需的指针位移，默认 5 */
  dragThreshold?: number;
  /** 是否启用边缘自动滚动，默认 true */
  autoScroll?: boolean;
  /** 自动滚动每帧最大像素，默认 16 */
  autoScrollSpeed?: number;
  /** 拖动预览最大宽度，默认 360 */
  previewWidth?: number;
  /** 放入节点内部后是否自动展开，默认 true */
  expandOnDrop?: boolean;
  /** 自定义拖动预览内容 */
  renderDragPreview?: (node: SortableTreeNode) => ReactNode;
  /** 自定义节点无障碍名称与默认预览文字 */
  getNodeLabel?: (node: SortableTreeNode) => string | undefined;
  /** 行额外类名 */
  itemClassName?: string;
  /** 自定义行渲染 */
  renderItem?: (node: SortableTreeNode, state: SortableTreeRenderState) => ReactNode;
  /** 空树内容 */
  empty?: ReactNode;
  /** 树无障碍名称，默认「可排序树」 */
  ariaLabel?: string;
  /** 开始拖动 */
  onDragStart?: (node: SortableTreeNode) => void;
  /** 成功投放，提供目标、位置、深度与完整新树 */
  onDrop?: (event: SortableTreeDropEvent) => void;
  /** 结束拖动 */
  onDragEnd?: (node: SortableTreeNode, items: SortableTreeNode[]) => void;
}

interface DragState {
  id: string;
  startX: number;
  startY: number;
  x: number;
  y: number;
  active: boolean;
  width: number;
  offsetX: number;
  offsetY: number;
}

interface DropTarget {
  id: string;
  position: SortableTreeDropPosition;
  depth: number;
}

const GHOST_ESTIMATED_HEIGHT = 44;
const GHOST_MARGIN = 8;

function nodeLabel(node: SortableTreeNode, getNodeLabel?: (node: SortableTreeNode) => string | undefined) {
  return getNodeLabel?.(node) ?? node.label ??
    (typeof node.content === "string" ? node.content : undefined);
}

function findScrollParent(start: HTMLElement | null): HTMLElement | null {
  let node = start?.parentElement ?? null;
  while (node) {
    const style = window.getComputedStyle(node);
    if (
      /(auto|scroll)/.test(style.overflowY) &&
      node.scrollHeight > node.clientHeight + 1
    ) {
      return node;
    }
    node = node.parentElement;
  }
  return null;
}

function ghostTransform(
  x: number,
  y: number,
  width: number,
  height = GHOST_ESTIMATED_HEIGHT,
  offsetX = 0,
  offsetY = 0,
) {
  const desiredLeft = x - offsetX;
  const desiredTop = y - offsetY;
  if (typeof window === "undefined") {
    return `translate3d(${desiredLeft}px, ${desiredTop}px, 0)`;
  }
  const left = Math.max(
    GHOST_MARGIN,
    Math.min(desiredLeft, window.innerWidth - width - GHOST_MARGIN),
  );
  const top = Math.max(
    GHOST_MARGIN,
    Math.min(desiredTop, window.innerHeight - height - GHOST_MARGIN),
  );
  return `translate3d(${left}px, ${top}px, 0)`;
}

/**
 * 深度优先展开可见行。
 * @param items 树
 * @param expanded 展开节点
 * @returns 可见行列表
 */
export function flattenTree(
  items: SortableTreeNode[],
  expanded: Iterable<string>,
): SortableTreeRow[] {
  const open = new Set(expanded);
  const rows: SortableTreeRow[] = [];
  const walk = (nodes: SortableTreeNode[], depth: number, parentId?: string) => {
    for (let index = 0; index < nodes.length; index += 1) {
      const node = nodes[index];
      const hasChildren = Boolean(node.children?.length);
      const isExpanded = hasChildren && open.has(node.id);
      rows.push({
        node,
        depth,
        parentId,
        index,
        setSize: nodes.length,
        hasChildren,
        expanded: isExpanded,
      });
      if (isExpanded) walk(node.children ?? [], depth + 1, node.id);
    }
  };
  walk(items, 0);
  return rows;
}

/**
 * 收集全部父节点 id。
 * @param items 树
 * @returns 父节点 id 列表
 */
export function collectParentIds(items: SortableTreeNode[]): string[] {
  const ids: string[] = [];
  const walk = (nodes: SortableTreeNode[]) => {
    for (const node of nodes) {
      if (node.children?.length) {
        ids.push(node.id);
        walk(node.children);
      }
    }
  };
  walk(items);
  return ids;
}

/**
 * 查找节点。
 * @param items 树
 * @param id 节点 id
 * @returns 节点或 undefined
 */
export function findTreeNode(
  items: SortableTreeNode[],
  id: string,
): SortableTreeNode | undefined {
  for (const node of items) {
    if (node.id === id) return node;
    const nested = node.children ? findTreeNode(node.children, id) : undefined;
    if (nested) return nested;
  }
  return undefined;
}

/**
 * 判断 target 是否为 root 自身或其后代。
 * @param root 根节点
 * @param targetId 目标 id
 * @returns 是否包含
 */
export function treeContains(root: SortableTreeNode, targetId: string): boolean {
  if (root.id === targetId) return true;
  return root.children?.some((child) => treeContains(child, targetId)) ?? false;
}

function removeTreeNode(
  items: SortableTreeNode[],
  id: string,
): { items: SortableTreeNode[]; removed?: SortableTreeNode } {
  let removed: SortableTreeNode | undefined;
  const next: SortableTreeNode[] = [];
  for (const node of items) {
    if (node.id === id) {
      removed = node;
      continue;
    }
    if (node.children) {
      const result = removeTreeNode(node.children, id);
      if (result.removed) {
        removed = result.removed;
        next.push({ ...node, children: result.items });
        continue;
      }
    }
    next.push(node);
  }
  return { items: next, removed };
}

function insertTreeNode(
  items: SortableTreeNode[],
  targetId: string,
  node: SortableTreeNode,
  position: SortableTreeDropPosition,
): { items: SortableTreeNode[]; inserted: boolean } {
  let inserted = false;
  const next: SortableTreeNode[] = [];
  for (const current of items) {
    if (!inserted && current.id === targetId && position === "inside") {
      inserted = true;
      next.push({
        ...current,
        children: [...(current.children ?? []), node],
      });
      continue;
    }
    if (!inserted && current.children) {
      const nested = insertTreeNode(current.children, targetId, node, position);
      if (nested.inserted) {
        inserted = true;
        next.push({ ...current, children: nested.items });
        continue;
      }
    }
    next.push(current);
  }

  if (!inserted && position !== "inside") {
    const index = next.findIndex((item) => item.id === targetId);
    if (index >= 0) {
      inserted = true;
      const targetIndex = position === "before" ? index : index + 1;
      next.splice(targetIndex, 0, node);
    }
  }
  return { items: next, inserted };
}

/**
 * 把节点移动到目标节点的前、后或内部。
 * 不允许移动到自身或自己的后代；无效移动返回原引用。
 * @param items 当前树
 * @param dragId 拖动节点
 * @param targetId 目标节点
 * @param position 投放位置
 * @returns 新树或原树
 */
export function moveTreeNode(
  items: SortableTreeNode[],
  dragId: string,
  targetId: string,
  position: SortableTreeDropPosition,
): SortableTreeNode[] {
  if (dragId === targetId) return items;
  const dragNode = findTreeNode(items, dragId);
  if (!dragNode || treeContains(dragNode, targetId)) return items;
  const removed = removeTreeNode(items, dragId);
  if (!removed.removed) return items;
  const inserted = insertTreeNode(removed.items, targetId, removed.removed, position);
  return inserted.inserted ? inserted.items : items;
}

function DragHandle({ disabled = false }: { disabled?: boolean }) {
  return (
    <span
      aria-hidden="true"
      data-star-sortable-handle=""
      className={cn(
        "inline-flex size-7 shrink-0 touch-none items-center justify-center rounded-[var(--star-radius-xs)] text-[var(--star-fg-3)]",
        disabled ? "cursor-not-allowed opacity-35" : "cursor-grab active:cursor-grabbing",
      )}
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
 * 多层级拖动排序
 * 可见行扁平渲染，拖动时只更新命中状态，落下后才重建树；支持跨层级、
 * 展开 / 收起、层级白名单、最大深度、自定义投放限制与键盘浏览。
 * @param props 树数据、层级配置、展开状态与拖动回调
 * @returns 可拖动树
 */
export const SortableTree = forwardRef<HTMLDivElement, SortableTreeProps>(
  function SortableTree(
    {
      className,
      items,
      value,
      defaultValue,
      onValueChange,
      expandedIds,
      defaultExpandedIds,
      onExpandedChange,
      draggableLevels,
      canDrag,
      maxDepth = 4,
      canDrop,
      handle = true,
      indent = 18,
      dragThreshold = 5,
      autoScroll = true,
      autoScrollSpeed = 16,
      previewWidth = 360,
      expandOnDrop = true,
      renderDragPreview,
      getNodeLabel,
      itemClassName,
      renderItem,
      empty,
      ariaLabel = "可排序树",
      onDragStart,
      onDrop,
      onDragEnd,
      ...props
    },
    ref,
  ) {
    const fallback = defaultValue ?? value ?? items ?? [];
    const [current, setCurrent] = useControllableState<SortableTreeNode[]>({
      value,
      defaultValue: fallback,
      onChange: onValueChange,
    });
    const [internalExpanded, setInternalExpanded] = useState<Set<string>>(
      () => new Set(defaultExpandedIds ?? collectParentIds(fallback)),
    );
    const open = expandedIds ? new Set(expandedIds) : internalExpanded;
    const rows = useMemo(
      () => flattenTree(current, expandedIds ? new Set(expandedIds) : internalExpanded),
      [current, expandedIds, internalExpanded],
    );
    const byId = useMemo(() => new Map(rows.map((row) => [row.node.id, row])), [rows]);
    const [activeId, setActiveId] = useState<string | undefined>(rows[0]?.node.id);
    const [drag, setDrag] = useState<DragState>();
    const [dropTarget, setDropTarget] = useState<DropTarget>();
    const dragRef = useRef<DragState | undefined>(undefined);
    const dropRef = useRef<DropTarget | undefined>(undefined);
    const rowRefs = useRef(new Map<string, HTMLElement>());
    const ghostRef = useRef<HTMLDivElement>(null);
    const frameRef = useRef(0);
    const cleanupRef = useRef<(() => void) | undefined>(undefined);
    const captureRef = useRef<{ target: HTMLElement; pointerId: number } | undefined>(
      undefined,
    );
    const currentRef = useRef(current);
    const openRef = useRef(open);
    const rowsRef = useRef(rows);
    const byIdRef = useRef(byId);
    currentRef.current = current;
    openRef.current = open;
    rowsRef.current = rows;
    byIdRef.current = byId;
    const instructionsId = useId();

    useEffect(
      () => () => {
        cleanupRef.current?.();
        if (frameRef.current) cancelAnimationFrame(frameRef.current);
        document.body.style.userSelect = "";
        document.body.style.cursor = "";
      },
      [],
    );

    function setExpanded(next: Set<string>) {
      if (!expandedIds) setInternalExpanded(next);
      onExpandedChange?.([...next]);
    }

    function toggleExpanded(id: string) {
      const next = new Set(open);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      setExpanded(next);
    }

    function focusRow(id: string) {
      setActiveId(id);
      rowRefs.current.get(id)?.focus();
    }

    function resolveTarget(x: number, y: number, dragId: string): DropTarget | undefined {
      const direct = document
        .elementsFromPoint(x, y)
        .map((node) => node.closest?.<HTMLElement>("[data-star-tree-row]"))
        .find((node): node is HTMLElement => Boolean(node));
      let rowElement = direct;
      if (!rowElement) {
        let nearest = Number.POSITIVE_INFINITY;
        for (const [id, element] of rowRefs.current) {
          if (id === dragId) continue;
          const rect = element.getBoundingClientRect();
          if (x < rect.left - 32 || x > rect.right + 32) continue;
          const distance = y < rect.top ? rect.top - y : y > rect.bottom ? y - rect.bottom : 0;
          if (distance < nearest && distance <= 36) {
            nearest = distance;
            rowElement = element;
          }
        }
      }
      if (!rowElement) return undefined;

      const targetId = rowElement.dataset.starTreeRow;
      const targetRow = targetId ? byIdRef.current.get(targetId) : undefined;
      const dragNode = findTreeNode(currentRef.current, dragId);
      if (!targetId || !targetRow || !dragNode || targetId === dragId) return undefined;
      if (treeContains(dragNode, targetId)) return undefined;

      const rect = rowElement.getBoundingClientRect();
      const ratio = (y - rect.top) / rect.height;
      let position: SortableTreeDropPosition =
        ratio < 0.27 ? "before" : ratio > 0.73 ? "after" : "inside";
      if (position === "inside" && targetRow.depth + 1 > maxDepth) {
        position = ratio < 0.5 ? "before" : "after";
      }
      const depth = targetRow.depth + (position === "inside" ? 1 : 0);
      if (depth > maxDepth) return undefined;
      if (canDrop?.(dragNode, targetRow.node, position, depth) === false) return undefined;
      return { id: targetId, position, depth };
    }

    function finishDrag(commit: boolean) {
      cleanupRef.current?.();
      cleanupRef.current = undefined;
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
      const capture = captureRef.current;
      if (capture) {
        try {
          if (capture.target.hasPointerCapture(capture.pointerId)) {
            capture.target.releasePointerCapture(capture.pointerId);
          }
        } catch {
          // 部分浏览器会在元素卸载后拒绝释放捕获，窗口监听仍负责收尾
        }
        captureRef.current = undefined;
      }
      const active = dragRef.current?.active;
      const id = dragRef.current?.id;
      const target = dropRef.current;
      dragRef.current = undefined;
      dropRef.current = undefined;
      setDrag(undefined);
      setDropTarget(undefined);
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
      if (commit && active && id && target) {
        const previousTree = currentRef.current;
        const next = moveTreeNode(previousTree, id, target.id, target.position);
        if (next !== previousTree) {
          setCurrent(next);
          currentRef.current = next;
          if (target.position === "inside" && expandOnDrop) {
            setExpanded(new Set([...openRef.current, target.id]));
          }
          const node = findTreeNode(previousTree, id);
          const targetNode = findTreeNode(previousTree, target.id);
          if (node) {
            if (targetNode) {
              onDrop?.({
                dragNode: node,
                targetNode,
                position: target.position,
                depth: target.depth,
                items: next,
              });
            }
            onDragEnd?.(node, next);
          }
        }
      }
    }

    function startDrag(
      event: ReactPointerEvent<HTMLElement>,
      node: SortableTreeNode,
      depth: number,
    ) {
      if (event.button !== 0 || node.disabled) return;
      if (draggableLevels && !draggableLevels.includes(depth)) return;
      if (canDrag?.(node, depth) === false) return;
      const rowElement = event.currentTarget.closest<HTMLElement>("[data-star-tree-row]");
      const rect = rowElement?.getBoundingClientRect();
      const ghostWidth = Math.min(rect?.width ?? 280, Math.max(160, previewWidth));
      const next: DragState = {
        id: node.id,
        startX: event.clientX,
        startY: event.clientY,
        x: event.clientX,
        y: event.clientY,
        active: false,
        width: ghostWidth,
        offsetX: rect ? Math.max(0, Math.min(event.clientX - rect.left, ghostWidth)) : 0,
        offsetY: rect ? Math.max(0, Math.min(event.clientY - rect.top, rect.height)) : 0,
      };
      dragRef.current = next;
      setDrag(next);
      setActiveId(node.id);
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
        captureRef.current = {
          target: event.currentTarget,
          pointerId: event.pointerId,
        };
      } catch {
        // 指针捕获不可用时退回窗口级 pointermove / pointerup
      }
      const scrollParent = findScrollParent(rowElement);
      const scrollSpeed = Math.max(0, autoScrollSpeed);
      let lastSignature = "";

      function tick() {
        frameRef.current = 0;
        const stateNow = dragRef.current;
        if (!stateNow?.active) return;

        if (autoScroll) {
          const bounds = scrollParent?.getBoundingClientRect();
          const top = bounds?.top ?? 0;
          const bottom = bounds?.bottom ?? window.innerHeight;
          const edge = Math.min(64, Math.max(32, (bottom - top) / 4));
          const above = top + edge - stateNow.y;
          const below = stateNow.y - (bottom - edge);
          let delta = 0;
          if (above > 0) {
            delta = -scrollSpeed * Math.min(1, above / edge);
          } else if (below > 0) {
            delta = scrollSpeed * Math.min(1, below / edge);
          }
          if (Math.abs(delta) > 0.1) {
            if (scrollParent) {
              scrollParent.scrollTo({
                top: scrollParent.scrollTop + delta,
                behavior: "instant",
              });
            } else {
              window.scrollBy({ top: delta, behavior: "instant" });
            }
          }
        }

        const scrollTop = scrollParent ? scrollParent.scrollTop : window.scrollY;
        const signature = `${stateNow.x.toFixed(1)}:${stateNow.y.toFixed(1)}:${scrollTop.toFixed(1)}`;
        if (signature !== lastSignature) {
          lastSignature = signature;
          const nextTarget = resolveTarget(stateNow.x, stateNow.y, stateNow.id);
          const previous = dropRef.current;
          if (
            previous?.id !== nextTarget?.id ||
            previous?.position !== nextTarget?.position
          ) {
            dropRef.current = nextTarget;
            setDropTarget(nextTarget);
          }
        }
        frameRef.current = requestAnimationFrame(tick);
      }

      const move = (pointerEvent: PointerEvent) => {
        const state = dragRef.current;
        if (!state) return;
        state.x = pointerEvent.clientX;
        state.y = pointerEvent.clientY;
        if (!state.active) {
          const distance = Math.hypot(state.x - state.startX, state.y - state.startY);
          if (distance < Math.max(1, dragThreshold)) return;
          state.active = true;
          setDrag({ ...state });
          onDragStart?.(node);
          document.body.style.userSelect = "none";
          document.body.style.cursor = "grabbing";
          if (!frameRef.current) frameRef.current = requestAnimationFrame(tick);
        }
        pointerEvent.preventDefault();
        if (ghostRef.current) {
          ghostRef.current.style.transform = ghostTransform(
            state.x,
            state.y,
            state.width,
            ghostRef.current.offsetHeight,
            state.offsetX,
            state.offsetY,
          );
        }
      };
      const up = () => finishDrag(true);
      const cancel = () => finishDrag(false);
      window.addEventListener("pointermove", move, { passive: false });
      window.addEventListener("pointerup", up, { once: true });
      window.addEventListener("pointercancel", cancel, { once: true });
      cleanupRef.current = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        window.removeEventListener("pointercancel", cancel);
      };
    }

    function handleKeyDown(event: KeyboardEvent<HTMLElement>, row: SortableTreeRow) {
      if (event.target !== event.currentTarget) return;
      const visibleRows = rowsRef.current;
      const index = visibleRows.findIndex((item) => item.node.id === row.node.id);
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const next = visibleRows[index + (event.key === "ArrowDown" ? 1 : -1)];
        if (next) focusRow(next.node.id);
        return;
      }
      if (event.key === "Home" || event.key === "End") {
        event.preventDefault();
        const next =
          event.key === "Home" ? visibleRows[0] : visibleRows[visibleRows.length - 1];
        if (next) focusRow(next.node.id);
        return;
      }
      if (event.key === "ArrowRight") {
        if (!row.hasChildren) return;
        event.preventDefault();
        if (!row.expanded) toggleExpanded(row.node.id);
        else if (row.node.children?.[0]) focusRow(row.node.children[0].id);
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        if (row.expanded) toggleExpanded(row.node.id);
        else if (row.parentId) focusRow(row.parentId);
      }
    }

    const dragNode = drag ? findTreeNode(current, drag.id) : undefined;

    return (
      <div
        ref={ref}
        data-star-sortable-tree=""
        data-star-motion=""
        data-dragging={String(Boolean(drag?.active))}
        className={cn("relative min-w-0", className)}
        {...props}
      >
        <p id={instructionsId} className="sr-only">
          拖动把手调整节点，拖到行中央可放入该节点内部；方向键浏览，左右键展开或收起。
        </p>

        {rows.length ? (
          <ul
            role="tree"
            aria-label={ariaLabel}
            aria-describedby={instructionsId}
            className="m-0 flex list-none flex-col gap-1.5 p-0"
          >
            {rows.map((row) => {
              const rowDisabled = row.node.disabled === true;
              const rowDraggable =
                !rowDisabled &&
                (!draggableLevels || draggableLevels.includes(row.depth)) &&
                canDrag?.(row.node, row.depth) !== false;
              const active =
                activeId === row.node.id ||
                (!byId.has(activeId ?? "") && rows[0]?.node.id === row.node.id);
              const dragging = drag?.active && drag.id === row.node.id;
              const target = dropTarget?.id === row.node.id ? dropTarget.position : undefined;
              return (
                <li
                  key={row.node.id}
                  ref={(node) => {
                    if (node) rowRefs.current.set(row.node.id, node);
                    else rowRefs.current.delete(row.node.id);
                  }}
                  role="treeitem"
                  aria-level={row.depth + 1}
                  aria-posinset={row.index + 1}
                  aria-setsize={row.setSize}
                  aria-expanded={row.hasChildren ? row.expanded : undefined}
                  aria-disabled={rowDisabled || undefined}
                  aria-label={
                    nodeLabel(row.node, getNodeLabel)
                  }
                  aria-roledescription="可拖动树节点"
                  tabIndex={active ? 0 : -1}
                  data-star-tree-row={row.node.id}
                  data-depth={row.depth}
                  data-draggable={String(rowDraggable)}
                  data-dragging={String(dragging)}
                  data-drop={target}
                  onFocus={() => setActiveId(row.node.id)}
                  onKeyDown={(event) => handleKeyDown(event, row)}
                  className={cn(
                    "group relative flex min-w-0 touch-none select-none items-center rounded-[var(--star-radius-md)]",
                    "border border-transparent bg-transparent px-1 py-1 text-sm outline-none",
                    "transition-[border-color,background-color,box-shadow,opacity,transform] duration-[var(--star-duration)]",
                    "focus-visible:border-[var(--star-primary)] focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                    "hover:bg-[var(--star-surface-2)]",
                    dragging && "opacity-30",
                    target === "inside" &&
                      "border-[var(--star-primary)] bg-[var(--star-primary-soft)]",
                    itemClassName,
                  )}
                >
                  {target === "before" ? (
                    <span
                      aria-hidden="true"
                      data-star-tree-drop-line="before"
                      className="pointer-events-none absolute left-2 right-2 top-0 h-0.5 origin-left rounded-full bg-[var(--star-primary)]"
                    />
                  ) : null}
                  {target === "after" ? (
                    <span
                      aria-hidden="true"
                      data-star-tree-drop-line="after"
                      className="pointer-events-none absolute bottom-0 left-2 right-2 h-0.5 origin-left rounded-full bg-[var(--star-primary)]"
                    />
                  ) : null}
                  <div
                    className="flex min-w-0 flex-1 items-center"
                    style={{ paddingLeft: row.depth * indent }}
                  >
                    {row.hasChildren ? (
                      <button
                        type="button"
                        tabIndex={-1}
                        data-tree-action=""
                        aria-label={row.expanded ? "收起" : "展开"}
                        aria-expanded={row.expanded}
                        onClick={() => toggleExpanded(row.node.id)}
                        className="mr-1 inline-flex size-6 shrink-0 items-center justify-center rounded-[var(--star-radius-xs)] text-[var(--star-fg-3)] hover:bg-[var(--star-surface-3)] hover:text-[var(--star-fg)]"
                      >
                        <svg
                          viewBox="0 0 16 16"
                          aria-hidden="true"
                          className={cn(
                            "size-3 transition-transform duration-[var(--star-duration-fast)]",
                            row.expanded && "rotate-90",
                          )}
                          fill="currentColor"
                        >
                          <path d="m6 3 5 5-5 5V3Z" />
                        </svg>
                      </button>
                    ) : (
                      <span aria-hidden="true" className="mr-1 size-6 shrink-0" />
                    )}

                    {handle ? (
                      <span
                        onPointerDown={
                          rowDraggable
                            ? (event) => startDrag(event, row.node, row.depth)
                            : undefined
                        }
                      >
                        <DragHandle disabled={!rowDraggable} />
                      </span>
                    ) : null}

                    <div
                      onPointerDown={
                        handle ? undefined : (event) => startDrag(event, row.node, row.depth)
                      }
                      className={cn(
                        "min-w-0 flex-1 rounded-[var(--star-radius-sm)] px-1.5 py-1",
                        !handle && rowDraggable && "cursor-grab active:cursor-grabbing",
                      )}
                    >
                      {renderItem ? (
                        renderItem(row.node, {
                          depth: row.depth,
                          expanded: row.expanded,
                          dragging: Boolean(dragging),
                          dropPosition: target,
                          disabled: !rowDraggable,
                        })
                      ) : (
                        <span className="block truncate">{row.node.content}</span>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="grid min-h-24 place-items-center rounded-[var(--star-radius-md)] border border-dashed border-[var(--star-border)] bg-[var(--star-surface-2)] px-4 text-xs text-[var(--star-fg-3)]">
            {empty ?? "暂无可排序节点"}
          </div>
        )}

        {drag?.active && dragNode
          ? (
            <ScopedPortal>
              <div
                ref={ghostRef}
                aria-hidden="true"
                data-star-tree-ghost=""
                className="pointer-events-none fixed left-0 top-0 z-[var(--star-z-drag)] flex items-center gap-2 rounded-[var(--star-radius-md)] border border-[var(--star-primary)] bg-[var(--star-surface)] px-3 py-2 text-sm shadow-[var(--star-shadow-float)]"
                style={{
                  width: drag.width,
                  maxWidth: "calc(100vw - 1rem)",
                  transform: ghostTransform(
                    drag.x,
                    drag.y,
                    drag.width,
                    GHOST_ESTIMATED_HEIGHT,
                    drag.offsetX,
                    drag.offsetY,
                  ),
                  willChange: "transform",
                }}
              >
                {renderDragPreview ? (
                  renderDragPreview(dragNode)
                ) : (
                  <>
                    <DragHandle />
                    <span className="min-w-0 flex-1 truncate">
                      {nodeLabel(dragNode, getNodeLabel)}
                    </span>
                  </>
                )}
              </div>
            </ScopedPortal>
          )
          : null}
      </div>
    );
  },
);
