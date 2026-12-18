import type { SortableTreeNode, SortableTreeDropPosition, SortableTreeRow } from "./sortable-tree";

export const GHOST_ESTIMATED_HEIGHT = 44;
export const GHOST_MARGIN = 8;

export function nodeLabel(node: SortableTreeNode, getNodeLabel?: (node: SortableTreeNode) => string | undefined) {
  return getNodeLabel?.(node) ?? node.label ??
    (typeof node.content === "string" ? node.content : undefined);
}

export function findScrollParent(start: HTMLElement | null): HTMLElement | null {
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

export function ghostTransform(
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

export function removeTreeNode(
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

export function insertTreeNode(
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

