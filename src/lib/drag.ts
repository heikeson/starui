/** 抽屉 / 弹层方向 */
export type DragSide = "top" | "bottom" | "left" | "right";

/** 二维坐标点（只用到 x / y） */
export interface DragPoint {
  x: number;
  y: number;
}

/**
 * 沿「关闭方向」计算的位移：向下关 bottom 为正，向上关 top 为正，向左关 left 为正，向右关 right 为正。
 * 这样四个方向可以共用一套阈值判断与 transform 映射。
 * @param side 方向
 * @param start 按下时的坐标
 * @param current 当前坐标
 * @returns 位移（px，关闭方向为正）
 */
export function dragDelta(side: DragSide, start: DragPoint, current: DragPoint): number {
  if (side === "bottom") return current.y - start.y;
  if (side === "top") return start.y - current.y;
  if (side === "left") return start.x - current.x;
  return current.x - start.x;
}

/**
 * 位移映射成面板 transform
 * @param side 方向
 * @param offset 关闭方向的位移（px）
 * @returns CSS transform
 */
export function dragTransform(side: DragSide, offset: number): string {
  const value = Math.max(0, offset);
  if (side === "bottom") return `translateY(${value}px)`;
  if (side === "top") return `translateY(${-value}px)`;
  if (side === "left") return `translateX(${-value}px)`;
  return `translateX(${value}px)`;
}

/**
 * 松手时是否该关闭：拖过阈值，或拖了足够距离且速度够快（甩动）。
 * @param delta 关闭方向位移
 * @param velocity 速度（px/ms，关闭方向为正）
 * @param threshold 距离阈值，默认 96px
 * @returns 是否关闭
 */
export function shouldCloseOnDrag(delta: number, velocity: number, threshold = 96): boolean {
  if (delta >= threshold) return true;
  return delta > 24 && velocity > 0.5;
}
