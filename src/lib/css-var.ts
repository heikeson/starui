/**
 * @file CSS 变量名规范化
 * @description 主题令牌（`--star-*`）与代码样式包（`--star-code-*`）各写过一份 `toVarName`，
 * 分支顺序与前三段完全一致，只有「目标前缀」和「短写前缀」不同。这里合成为一份：
 * 已经带 `--` 的原样返回，`star-` 短写按 star 家族补全，`code-` 这类短写按别名补全，
 * 其余按目标前缀补全。
 * @created 2026-12-09 19:20
 * @updated 2026-12-09 19:20
 */

/** 规范化选项 */
export interface ToVarNameOptions {
  /** 目标前缀，默认 `star`；代码样式包用 `star-code` */
  prefix?: string;
  /** 已属于 `--star-` 家族的短写前缀，例如代码包的 `code-` 会补成 `--star-code-*` */
  alias?: string;
}

/**
 * 把令牌键规范化为 CSS 变量名
 * @param key 令牌键，可写 `radius-md` / `--star-radius-md` / `star-radius-md`
 * @param options 目标前缀与短写前缀
 * @returns 以 `--` 开头的变量名
 */
export function toVarName(key: string, options: ToVarNameOptions = {}): string {
  const { prefix = "star", alias } = options;
  const trimmed = key.trim();
  if (trimmed.startsWith("--")) return trimmed;
  if (trimmed.startsWith("star-")) return `--${trimmed}`;
  if (alias && trimmed.startsWith(`${alias}-`)) return `--star-${trimmed}`;
  return `--${prefix}-${trimmed}`;
}
