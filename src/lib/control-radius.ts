/**
 * @file 控件圆角槽位（button / input / textarea 共用）
 * @description 档位映射 `--star-radius-*` 令牌，其余字符串按任意 CSS 长度透传；
 *  材质包经 `design.radius` 覆盖令牌后槽位自动跟随，无需逐包适配。
 * @created 2026-12-12 18:55
 */
export type ControlRadius = "sm" | "md" | "lg" | "full" | (string & {});

/** 档位 → 令牌值 */
export const CONTROL_RADIUS_VALUE: Record<"sm" | "md" | "lg" | "full", string> = {
  sm: "var(--star-radius-sm)",
  md: "var(--star-radius-md)",
  lg: "var(--star-radius-lg)",
  full: "var(--star-radius-full)",
};

/**
 * 解析圆角槽位为内联 borderRadius：预设档位取令牌，其余按 CSS 长度原样透传
 * @param radius 槽位值；undefined 返回 undefined（不覆盖）
 * @returns borderRadius 值或 undefined
 */
export function resolveControlRadius(radius?: ControlRadius): string | undefined {
  if (!radius) return undefined;
  return CONTROL_RADIUS_VALUE[radius as keyof typeof CONTROL_RADIUS_VALUE] ?? radius;
}
