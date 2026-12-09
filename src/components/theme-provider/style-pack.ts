/**
 * 样式包契约
 * 每个风格是一个可注册 / 注销的 CSS 包，ThemeProvider 只负责把选中的 id 写到
 * `data-star-surface`，具体绘制全部由样式包提供。
 */
import { createPackRegistry } from "../../lib/pack-registry";
import { designTokenCss, type StarDesignTokens } from "./style-tokens";

/** 一个可注册的表面风格包 */
export interface StarStylePack {
  /** 包 id；会写到 `data-star-surface`，只用小写字母、数字和连字符 */
  id: string;
  /** 预览面板里的名称 */
  label: string;
  /** 预览面板里的一句话说明 */
  description?: string;
  /**
   * 支持的明暗模式：
   * - `both`：亮色与暗色都支持（有 darkDesign 或本身无色）
   * - `light`：只支持亮色
   * - `dark`：只支持暗色
   * 默认 `both`。暗色专用包不写 darkDesign，亮色令牌即暗色令牌。
   */
  tone?: "light" | "dark" | "both";
  /** 包自带的亮色设计令牌；颜色、圆角、字体、阴影都随包走 */
  design?: StarDesignTokens;
  /** 包自带的暗色设计令牌；省略时沿用亮色令牌，相当于固定该风格的光照 */
  darkDesign?: StarDesignTokens;
  /** 包内 CSS；约定用 `[data-star-surface="<id>"]` 作用域；只有令牌时可省略 */
  css?: string;
  /** 是否内置包；自定义包可以省略 */
  builtin?: boolean;
}

const ID_PATTERN = /^[a-z][a-z0-9-]*$/;

/**
 * 校验并规范化一个样式包
 * @param pack 样式包定义
 * @returns 规范化后的样式包
 */
export function defineStylePack(pack: StarStylePack): StarStylePack {
  const id = pack.id.trim();
  if (!ID_PATTERN.test(id) || id === "default") {
    throw new Error(
      `[starui] 样式包 id 必须匹配 ${ID_PATTERN}，且不能使用保留字 default：${pack.id}`,
    );
  }
  const css = pack.css?.trim() ?? "";
  if (!css && !pack.design && !pack.darkDesign) {
    throw new Error(`[starui] 样式包 ${id} 至少需要 css 或 design / darkDesign 令牌`);
  }
  return {
    ...pack,
    id,
    label: pack.label.trim() || id,
    tone: pack.tone ?? (pack.darkDesign ? "both" : "light"),
    css,
  };
}

/**
 * 把包自带令牌展开成作用域 CSS
 * 用重复属性选择器提高优先级，确保包令牌能覆盖 ThemeProvider 的配色变量，
 * 同时不依赖两个 style 标签的先后顺序。
 * @param pack 样式包
 * @returns 形如 `[data-star-surface="pixel"]{--star-bg:#fff;}` 的字符串
 */
export function stylePackTokenCss(pack: StarStylePack): string {
  const surface = `[data-star-surface="${pack.id}"][data-star-surface]`;
  const light = designTokenCss(pack.design);
  const dark = designTokenCss(pack.darkDesign);
  return [
    light ? `${surface}{${light}}` : "",
    dark
      ? `:where(.dark) ${surface},:where([data-theme="dark"]) ${surface},${surface}.dark,${surface}[data-theme="dark"]{${dark}}`
      : "",
  ]
    .filter(Boolean)
    .join("\n");
}

/**
 * 一个样式包最终注入的完整 CSS：令牌作用域 + 作者 CSS
 * @param pack 样式包
 * @returns 可直接写入 style 标签的字符串
 */
export function stylePackCss(pack: StarStylePack): string {
  return [stylePackTokenCss(pack), pack.css ?? ""].filter(Boolean).join("\n");
}

/**
 * 样式包注册表
 * 可独立使用，也可交给 StylePackProvider 统一订阅；register / unregister 后
 * 提供者会重新注入 CSS，不需要重新挂载组件。
 * 订阅、快照、增删替换与相等判断来自共享的 `createPackRegistry`，
 * 这里只声明「包怎么校验」和「包怎么展开成 CSS」。
 */
export class StylePackRegistry extends createPackRegistry<StarStylePack>({
  define: defineStylePack,
  toCss: stylePackCss,
}) {}
