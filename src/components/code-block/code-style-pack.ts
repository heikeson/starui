/**
 * 代码样式包契约
 * 代码块与页面材质包解耦：一个包只负责 `data-star-code-style` 作用域内的
 * `--star-code-*` 令牌与可选 CSS，CodeBlock 不感知具体风格。
 */
import { createPackRegistry } from "../../lib/pack-registry";

/** 代码样式包 */
export interface CodeStylePack {
  /** 包 id；会写到 `data-star-code-style` */
  id: string;
  /** 预览面板里的名称 */
  label: string;
  /** 预览面板里的一句话说明 */
  description?: string;
  /** 代码块明暗基调；不传时沿用 CodeBlock 的 theme */
  tone?: "light" | "dark";
  /**
   * 代码令牌：
   * - `bg` / `fg` / `muted` / `border`
   * - `keyword` / `string` / `comment` / `number` / `tag`
   * - `highlight` / `scrollbar-thumb` / `scrollbar-thumb-hover`
   * - `selection` / `radius` / `shadow` / `font`
   * 键会规范化为 `--star-code-*`。
   */
  vars?: Record<string, string | number>;
  /** 包内 CSS；约定用 `[data-star-code-style="<id>"]` 作用域 */
  css?: string;
  /** 是否内置包 */
  builtin?: boolean;
}

const ID_PATTERN = /^[a-z][a-z0-9-]*$/;

/**
 * 校验并规范化代码样式包
 * @param pack 样式包定义
 * @returns 规范化后的包
 */
export function defineCodeStylePack(pack: CodeStylePack): CodeStylePack {
  const id = pack.id.trim();
  if (!ID_PATTERN.test(id)) {
    throw new Error(`[starui] 代码样式包 id 必须匹配 ${ID_PATTERN}：${pack.id}`);
  }
  const css = pack.css?.trim() ?? "";
  if (!css && !pack.vars) {
    throw new Error(`[starui] 代码样式包 ${id} 至少需要 css 或 vars`);
  }
  return {
    ...pack,
    id,
    label: pack.label.trim() || id,
    css,
    tone: pack.tone ?? "dark",
  };
}

function toVarName(key: string): string {
  const trimmed = key.trim();
  if (trimmed.startsWith("--star-")) return trimmed;
  if (trimmed.startsWith("star-")) return `--${trimmed}`;
  if (trimmed.startsWith("--")) return trimmed;
  if (trimmed.startsWith("code-")) return `--star-${trimmed}`;
  return `--star-code-${trimmed}`;
}

function tokenEntries(pack: CodeStylePack): Array<[string, string]> {
  return Object.entries(pack.vars ?? {})
    .filter(([, value]) => value !== undefined && value !== "")
    .map(([key, value]) => [toVarName(key), String(value)]);
}

/**
 * 把代码样式包令牌展开为作用域 CSS
 * @param pack 代码样式包
 * @returns 形如 `[data-star-code-style="midnight"]{--star-code-bg:#...;}` 的字符串
 */
export function codeStylePackTokenCss(pack: CodeStylePack): string {
  const entries = tokenEntries(pack);
  if (!entries.length) return "";
  const scope = `[data-star-code-style="${pack.id}"][data-star-code-style]`;
  return `${scope}{${entries.map(([name, value]) => `${name}:${value};`).join("")}}`;
}

/**
 * 一个代码样式包最终注入的完整 CSS
 * @param pack 代码样式包
 * @returns 令牌作用域 + 作者 CSS
 */
export function codeStylePackCss(pack: CodeStylePack): string {
  return [codeStylePackTokenCss(pack), pack.css ?? ""].filter(Boolean).join("\n");
}

/**
 * 代码样式包注册表
 * 支持独立使用，也可交给 CodeStyleProvider 统一订阅与注入。
 * 订阅、快照、增删替换与相等判断来自共享的 `createPackRegistry`，
 * 这里只声明「包怎么校验」和「包怎么展开成 CSS」。
 */
export class CodeStylePackRegistry extends createPackRegistry<CodeStylePack>({
  define: defineCodeStylePack,
  toCss: codeStylePackCss,
}) {}
