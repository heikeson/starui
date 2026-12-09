/**
 * @file 链接与跳转的安全校验
 * @description 页脚、导航这类组件的 `href` 常来自 CMS 或用户配置。
 * React 不会拦截 `javascript:` 协议（只在开发期警告），点一下就会执行脚本，
 * 所以渲染成 `<a>` 之前先按协议白名单过滤：http(s) / mailto / tel / 绝对路径 /
 * 锚点 / 相对路径放行，其余（`javascript:`、`data:`、`vbscript:` 等）拒绝。
 * @created 2026-12-09 20:35
 * @updated 2026-12-09 20:35
 */

/** 允许的协议前缀 */
const SAFE_SCHEME = /^(?:https?:|mailto:|tel:|\/|#|\.{1,2}\/)/i;

/**
 * 判断 href 能否安全地渲染成链接
 * @param href 待校验地址
 * @returns 安全时为 true
 */
export function isSafeHref(href: string | undefined): boolean {
  if (!href) return false;
  const value = href.trim();
  if (!value) return false;
  if (SAFE_SCHEME.test(value)) return true;
  // 没有协议分隔符的普通相对路径（`about`、`docs/page`）也放行
  return !value.includes(":");
}