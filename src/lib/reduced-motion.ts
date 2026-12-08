/**
 * 读取系统「减弱动效」偏好。
 * CSS 侧由 base/foundation.css 统一压平过渡；JS 驱动的动画（数字滚动、长按进度）必须自己判断。
 * @returns 是否要求减少动效
 */
export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
