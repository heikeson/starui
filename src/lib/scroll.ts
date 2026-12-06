const VERTICAL_SCROLL_OVERFLOW = new Set(["auto", "scroll", "overlay"]);

function maxScrollTop(element: HTMLElement): number {
  return Math.max(0, element.scrollHeight - element.clientHeight);
}

function canScrollInDirection(element: HTMLElement, delta: number): boolean {
  const max = maxScrollTop(element);
  if (max <= 1) return false;
  return delta > 0 ? element.scrollTop < max - 1 : element.scrollTop > 1;
}

function normalizeWheelDelta(event: WheelEvent, element: HTMLElement): number {
  if (event.deltaMode === 1) return event.deltaY * 16;
  if (event.deltaMode === 2) return event.deltaY * element.clientHeight;
  return event.deltaY;
}

function chainToScrollableAncestor(start: HTMLElement | null, delta: number): boolean {
  let current = start;

  while (current && current !== document.body && current !== document.documentElement) {
    const style = getComputedStyle(current);
    if (
      VERTICAL_SCROLL_OVERFLOW.has(style.overflowY) &&
      current.scrollHeight - current.clientHeight > 1
    ) {
      if (canScrollInDirection(current, delta)) {
        current.scrollTop += delta;
        return true;
      }
      if (style.overscrollBehaviorY === "contain" || style.overscrollBehaviorY === "none") {
        return false;
      }
    }
    current = current.parentElement;
  }

  const page = document.scrollingElement as HTMLElement | null;
  if (!page || !canScrollInDirection(page, delta)) return false;
  page.scrollTop += delta;
  return true;
}

/**
 * 横向滚动容器的纵向滚动链
 * Chromium 会先把纵向滚轮锁在可横向滚动的元素上；即使它没有纵向可滚内容，
 * 页面也可能只移动一小段。这里在内层纵向无处可滚时，直接把剩余增量交给
 * 最近的可滚动祖先，同时尊重祖先的 `overscroll-behavior-y`。
 * @param element 横向或双向滚动容器
 * @returns 解绑函数
 */
export function attachVerticalWheelChain(element: HTMLElement | null): () => void {
  if (!element) return () => {};
  const node = element;

  function handleWheel(event: WheelEvent) {
    if (event.defaultPrevented || event.ctrlKey || event.shiftKey) return;
    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;

    const style = getComputedStyle(node);
    if (style.overscrollBehaviorY === "contain" || style.overscrollBehaviorY === "none") return;

    const delta = normalizeWheelDelta(event, node);
    if (!delta) return;
    if (canScrollInDirection(node, delta)) return;
    if (!chainToScrollableAncestor(node.parentElement, delta)) return;

    event.preventDefault();
    event.stopPropagation();
  }

  node.addEventListener("wheel", handleWheel, { passive: false });
  return () => node.removeEventListener("wheel", handleWheel);
}
