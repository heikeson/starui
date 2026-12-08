/**
 * 代码样式包契约
 * 代码块与页面材质包解耦：一个包只负责 `data-star-code-style` 作用域内的
 * `--star-code-*` 令牌与可选 CSS，CodeBlock 不感知具体风格。
 */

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

function packsEqual(a: CodeStylePack[], b: CodeStylePack[]): boolean {
  return (
    a.length === b.length &&
    a.every(
      (pack, index) =>
        pack.id === b[index].id &&
        pack.label === b[index].label &&
        pack.description === b[index].description &&
        pack.tone === b[index].tone &&
        JSON.stringify(pack.vars) === JSON.stringify(b[index].vars) &&
        (pack.css ?? "") === (b[index].css ?? ""),
    )
  );
}

/**
 * 代码样式包注册表
 * 支持独立使用，也可交给 CodeStyleProvider 统一订阅与注入。
 */
export class CodeStylePackRegistry {
  private items: CodeStylePack[];
  private listeners = new Set<() => void>();

  constructor(initial: CodeStylePack[] = []) {
    this.items = initial.map(defineCodeStylePack);
  }

  /** 订阅变化；返回取消订阅函数 */
  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  /** 当前快照 */
  getSnapshot = (): CodeStylePack[] => this.items;

  /** SSR 快照与客户端一致 */
  getServerSnapshot = (): CodeStylePack[] => this.items;

  /** 注册或替换同 id 的包 */
  register = (pack: CodeStylePack): void => {
    const next = defineCodeStylePack(pack);
    const index = this.items.findIndex((item) => item.id === next.id);
    this.items =
      index === -1
        ? [...this.items, next]
        : this.items.map((item, itemIndex) => (itemIndex === index ? next : item));
    this.emit();
  };

  /** 移除一个包；不存在时静默返回 */
  unregister = (id: string): void => {
    if (!this.items.some((pack) => pack.id === id)) return;
    this.items = this.items.filter((pack) => pack.id !== id);
    this.emit();
  };

  /** 用新列表整体替换；内容相同时不触发订阅 */
  replace = (packs: CodeStylePack[]): void => {
    const next = packs.map(defineCodeStylePack);
    if (packsEqual(this.items, next)) return;
    this.items = next;
    this.emit();
  };

  /** 读取一个包 */
  get = (id: string): CodeStylePack | undefined =>
    this.items.find((pack) => pack.id === id);

  /** 判断包是否存在 */
  has = (id: string): boolean => this.items.some((pack) => pack.id === id);

  /** 当前包列表 */
  list = (): CodeStylePack[] => this.items;

  /** 拼接所有包 CSS，供 CodeStyleProvider 注入 */
  toCss = (): string => this.items.map(codeStylePackCss).join("\n");

  private emit(): void {
    for (const listener of this.listeners) listener();
  }
}
