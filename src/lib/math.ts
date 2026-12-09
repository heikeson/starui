/**
 * @file 数值工具
 * @description `Math.min(Math.max(v, min), max)` 在组件里被内联了二十来处，
 * 另有两份本地 clamp 定义（popover、split-pane）参数顺序还不一致。
 * 这里统一成一个签名：先夹下界再夹上界，与原先的 `Math.min(Math.max(v, min), max)` 逐值等价。
 * 注意 `min > max` 时按原式仍返回 `max`，调用方自己保证区间合法。
 * @created 2026-12-09 19:15
 * @updated 2026-12-09 19:15
 */

/**
 * 把数值夹在区间内
 * @param value 待夹的数值
 * @param min 下界
 * @param max 上界
 * @returns 夹好后的数值
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
