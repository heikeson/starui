/**
 * @file 注入样式文本的安全处理
 * @description ThemeProvider、StylePackProvider、CodeBlock 都会把拼好的 CSS 写进
 * `<style dangerouslySetInnerHTML>`。值可能来自宿主（主题令牌、设计令牌的 `vars` 逃生口），
 * 原先只做类型检查：`</style>` 能提前闭合标签变成任意 HTML，`}` 能跳出当前规则写任意声明
 * （包括 `url()` 外带）。这里提供两个最小工具：注入前转义闭合序列，写入前拒绝危险字符。
 * @created 2026-12-09 20:10
 * @updated 2026-12-09 20:10
 */

/**
 * 转义会提前闭合 `<style>` 的序列
 * @param css 待注入的样式文本
 * @returns 可安全放进 style 标签的文本
 */
export function escapeStyleContent(css: string): string {
  return css.replace(/<\/style/gi, "<\\/style");
}

/**
 * 判断单条声明的值能否直接拼进规则
 * 拒绝 `;`（另起一条声明）、`}`（跳出规则块）、`<` / `>`（跳出标签）。
 * @param value 令牌值
 * @returns 安全时为 true
 */
export function isSafeCssValue(value: string): boolean {
  return !/[;}<>]/.test(value);
}

/**
 * 判断令牌名能否拼进 `--star-*` 变量名
 * @param name 去掉前缀后的键名
 * @returns 只由字母、数字、下划线与连字符组成时为 true
 */
export function isSafeCssKey(name: string): boolean {
  return /^[a-zA-Z0-9_-]+$/.test(name);
}
