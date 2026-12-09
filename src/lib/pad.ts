/**
 * @file 补零
 * @description 日历标题、时间列、倒计时、日期选择器各自写过一份
 * `String(value).padStart(2, "0")`，共五处。这里收成一份，宽度可调但默认两位。
 * @created 2026-12-09 19:15
 * @updated 2026-12-09 19:15
 */

/**
 * 左侧补零
 * @param value 数值或字符串
 * @param length 目标宽度，默认 2
 * @returns 补到目标宽度的字符串
 */
export function pad(value: number | string, length = 2): string {
  return String(value).padStart(length, "0");
}
