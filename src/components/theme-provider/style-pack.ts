/**
 * 样式包契约
 * 每个风格是一个可注册 / 注销的 CSS 包，ThemeProvider 只负责把选中的 id 写到
 * `data-star-surface`，具体绘制全部由样式包提供。
 */
import { createPackRegistry } from "../../lib/pack-registry";
import {
  isStarIconGlyphReference,
  type StarIconGlyph,
  type StarIconStyle,
} from "../icon/icon-pack";
import { designTokenCss, type StarDesignTokens } from "./style-tokens";

/**
 * 材质包自定义的转场 id。
 * 核心只负责把它写到 `data-star-surface-effect`，具体动画由包内
 * `transition.css` 提供；`none` 是唯一会跳过 View Transition 的保留值。
 */
export type StarStylePackTransitionEffect = string;

/** 材质替换动画偏好 */
export interface StarStylePackTransition {
  /** 转场 id；默认 crossfade，none 表示直接替换，其余值由包内 CSS 定义 */
  effect?: StarStylePackTransitionEffect;
  /** 动画时长（ms）；0–1000，默认 260 */
  duration?: number;
  /** CSS 时间函数；默认 var(--star-ease-standard) */
  easing?: string;
  /** 系统要求减弱动效时降级为 fade 或 none；默认 fade */
  reducedMotion?: "fade" | "none";
  /**
   * 材质包私有转场 CSS；会注入到全局，而不是包表面的 `@scope` 内。
   * 请用 `data-star-surface-effect` 限定，避免不同材质互相覆盖。
   */
  css?: string;
}

/** 一个可注册的表面风格包 */
export interface StarStylePack {
  /** 包 id；会写到 `data-star-surface`，只用小写字母、数字和连字符 */
  id: string;
  /** 预览面板里的名称 */
  label: string;
  /** 预览面板里的英文名称；未提供时回落到 `label` */
  labelEn?: string;
  /** 预览面板里的一句话说明 */
  description?: string;
  /** 预览面板里的英文说明；未提供时回落到 `description` */
  descriptionEn?: string;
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
  /** 可选图标字形覆盖；未列出的名称回退内置图标，显式传入 pack 时改读应用图标包 */
  icons?: Record<string, StarIconGlyph>;
  /** 图标的材质表现；包 CSS 仍可通过 data-star-icon-* 钩子继续扩展 */
  iconStyle?: StarIconStyle;
  /** 材质替换动画偏好；实际过渡由 transitionSurface / useSurfaceTransition 执行 */
  transition?: StarStylePackTransition;
  /** 是否内置包；自定义包可以省略 */
  builtin?: boolean;
}

const ID_PATTERN = /^[a-z][a-z0-9-]*$/;
const TRANSITION_DURATION_MAX = 1000;

/**
 * 校验并规范化材质替换动画偏好。
 * @param id 样式包 id，仅用于报错
 * @param transition 包声明的动画
 * @returns 补齐默认值后的动画
 */
function defineTransition(
  id: string,
  transition?: StarStylePackTransition,
): StarStylePackTransition {
  const effect = transition?.effect?.trim() || "crossfade";
  if (!ID_PATTERN.test(effect)) {
    throw new Error(`[starui] 样式包 ${id} 的 transition.effect 无效：${effect}`);
  }

  const duration = transition?.duration ?? 260;
  if (
    typeof duration !== "number" ||
    !Number.isFinite(duration) ||
    duration < 0 ||
    duration > TRANSITION_DURATION_MAX
  ) {
    throw new Error(
      `[starui] 样式包 ${id} 的 transition.duration 必须在 0–${TRANSITION_DURATION_MAX}ms 之间`,
    );
  }

  const easing = transition?.easing?.trim() || "var(--star-ease-standard)";
  if (!/^[a-zA-Z0-9#(),.%\s+-]+$/.test(easing)) {
    throw new Error(`[starui] 样式包 ${id} 的 transition.easing 含不安全字符`);
  }

  const reducedMotion = transition?.reducedMotion ?? "fade";
  if (reducedMotion !== "fade" && reducedMotion !== "none") {
    throw new Error(
      `[starui] 样式包 ${id} 的 transition.reducedMotion 必须是 fade 或 none`,
    );
  }

  return {
    effect,
    duration,
    easing,
    reducedMotion,
    css: transition?.css?.trim() ?? "",
  };
}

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
  if (
    !css &&
    !pack.design &&
    !pack.darkDesign &&
    !pack.icons &&
    !pack.iconStyle &&
    !pack.transition?.css?.trim()
  ) {
    throw new Error(
      `[starui] 样式包 ${id} 至少需要 css、design / darkDesign 令牌、图标覆盖或转场 CSS`,
    );
  }
  for (const [name, glyph] of Object.entries(pack.icons ?? {})) {
    if (!/^[a-z][a-z0-9-]*$/.test(name) || glyph == null) {
      throw new Error(`[starui] 样式包 ${id} 的图标名或字形无效：${name}`);
    }
    if (
      isStarIconGlyphReference(glyph) &&
      (!/^[a-z][a-z0-9-]*$/.test(glyph.pack) ||
        !/^[a-z][a-z0-9-]*$/.test(glyph.name))
    ) {
      throw new Error(`[starui] 样式包 ${id} 的图标引用无效：${glyph.pack}:${glyph.name}`);
    }
  }
  return {
    ...pack,
    id,
    label: pack.label.trim() || id,
    tone: pack.tone ?? (pack.darkDesign ? "both" : "light"),
    iconStyle: pack.iconStyle ?? "line",
    transition: defineTransition(id, pack.transition),
    css,
  };
}

const ICON_STYLE_CSS: Record<StarIconStyle, string> = {
  line: "stroke-linecap:round;stroke-linejoin:round;",
  sketch: "stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 1px 0 color-mix(in srgb,var(--star-fg) 18%,transparent));",
  tech: "stroke-linecap:square;filter:drop-shadow(0 0 4px color-mix(in srgb,var(--star-primary) 62%,transparent));",
  pixel: "shape-rendering:crispEdges;stroke-linecap:square;stroke-linejoin:miter;",
  brutal: "stroke-linecap:square;stroke-linejoin:miter;filter:drop-shadow(1px 1px 0 var(--star-fg));",
  neumorphic: "stroke-linecap:round;filter:drop-shadow(1px 1px 1px color-mix(in srgb,var(--star-fg) 16%,transparent));",
  organic: "stroke-linecap:round;stroke-linejoin:round;",
  vintage: "stroke-linecap:butt;stroke-linejoin:bevel;",
  geometric: "stroke-linecap:square;stroke-linejoin:miter;",
  comic: "stroke-linejoin:round;filter:drop-shadow(1px 2px 0 var(--star-fg));",
  cel: "stroke-linecap:square;stroke-linejoin:bevel;",
  clay: "stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 2px 2px color-mix(in srgb,var(--star-fg) 20%,transparent));",
  notion: "stroke-linecap:round;stroke-linejoin:round;",
  "liquid-glass": "stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 4px color-mix(in srgb,var(--star-primary) 52%,transparent));",
  macos: "stroke-linecap:round;stroke-linejoin:round;",
};

/** 材质包内置图标表现 CSS；字形仍由图标包或包内 icons 字段提供。 */
export function stylePackIconCss(pack: StarStylePack): string {
  const style = pack.iconStyle ?? "line";
  if (style === "line") return "";
  return `[data-star-icon-style="${style}"] svg{${ICON_STYLE_CSS[style]}}`;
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
 * 把材质包作者 CSS 收进当前材质作用域。
 * `@scope` 的 `to` 边界会在下一个材质根停止匹配，避免外层材质的后代选择器
 * 穿透嵌套 `ThemeProvider`。根选择器改写为 `:where(:scope)`，保持原来的零优先级。
 * @param pack 样式包
 * @returns 带嵌套边界的作者 CSS
 */
function scopeStylePackCss(pack: StarStylePack): string {
  const surfaceSelector = `[data-star-surface="${pack.id}"]`;
  const scopedCss = (pack.css ?? "")
    .replaceAll(`:where(${surfaceSelector})`, ":where(:scope)")
    .replaceAll(surfaceSelector, ":where(:scope)");
  if (!scopedCss.trim()) return "";
  return `@scope (${surfaceSelector}) to ([data-star-surface], [data-star-surface-boundary]) {\n${scopedCss}\n}`;
}

/**
 * 一个样式包最终注入的完整 CSS：令牌作用域 + 作者 CSS
 * @param pack 样式包
 * @returns 可直接写入 style 标签的字符串
 */
export function stylePackCss(pack: StarStylePack): string {
  return [
    stylePackTokenCss(pack),
    stylePackIconCss(pack),
    scopeStylePackCss(pack),
    pack.transition?.css ?? "",
  ]
    .filter(Boolean)
    .join("\n");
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
