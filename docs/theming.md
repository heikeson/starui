# 主题与令牌

所有颜色、圆角、阴影、动效时长都定义在 `src/styles/tokens.css`，组件内只引用变量，不写字面色值。

## 令牌清单

| 变量 | 用途 | 亮色 | 暗色 |
|---|---|---|---|
| `--star-font-sans` / `--star-font-mono` | 正文字体 / 等宽字体 | `Inter` / `Segoe UI` / `system-ui` 等 / `JetBrains Mono` / `Consolas` 等 | 同左 |
| `--star-bg` | 页面底色 | `#ffffff` | `#0a0c0d` |
| `--star-surface` | 卡片 / 输入框 | `#ffffff` | `#121618` |
| `--star-surface-2` | 次级块 / 骨架 | `#f2f5f5` | `#191e21` |
| `--star-surface-3` | 次级块 hover | `#e7eded` | `#22282d` |
| `--star-qr-surface` / `--star-qr-fg` / `--star-qr-fg-2` | 二维码等固定浅底面板的表面与文字，不随明暗反色 | `#ffffff` / `#1a1c1e` / `#585c61` | 同左 |
| `--star-tag-violet` / `--star-tag-pink` / `--star-tag-teal` / `--star-tag-orange` / `--star-tag-lime` / `--star-tag-amber` / `--star-tag-slate` | `Tag` 扩展命名色板基色，可通过同名令牌覆写 | `#a06ee0` / `#ee7fa2` / `#3fb39b` / `#e8945f` / `#9dba3c` / `#e2b93b` / `#7c8a9c` | 同左 |
| `--star-on-brand` | 品牌色底（分享渠道按钮等）上的文字色 | `#ffffff` | `#ffffff` |
| `--star-border` | 装饰描边 | `#e2e8e8` | `#262c31` |
| `--star-border-strong` | 控件边界 | `#cdd8d7` | `#3a4148` |
| `--star-fg` | 主文字 | `#111718` | `#edf2f3` |
| `--star-fg-2` | 次要文字 | `#485558` | `#a9b6bb` |
| `--star-fg-3` | 辅助文字 / 占位符 | `#657377` | `#8a989e` |
| `--star-primary` | 主色 | `#00857c` | `#3ae8d8` |
| `--star-primary-fg` | 主色上的文字 | `#ffffff` | `#04201d` |
| `--star-primary-soft` | 主色浅底 | `#d6f7f3` | `#0a2c29` |
| `--star-danger` | 危险 / 错误 | `#dc372c` | `#ff7468` |
| `--star-success` | 成功 | `#0a855b` | `#3ee6a4` |
| `--star-warning` | 警示 | `#ad6403` | `#ffc34d` |
| `--star-info` | 信息 / 同步中 | `#0b7aab` | `#38c6f4` |
| `--star-info-soft` | 信息浅底 | `#e1f4fd` | `#0f2732` |
| `--star-danger-hover` / `--star-danger-fg` / `--star-danger-ring` / `--star-danger-soft` | 危险态悬停 / 文字 / 焦点环 / 浅底 | `#b92a20` / `#ffffff` / `rgb(220 55 44 / 0.34)` / `#fdeae8` | `#ff958b` / `#2b0b08` / `rgb(255 116 104 / 0.36)` / `#2e1311` |
| `--star-success-soft` / `--star-warning-soft` | 成功 / 警告浅底 | `#e2f7ee` / `#fdf2dd` | `#0d2b20` / `#2c2211` |
| `--star-success-hover` / `--star-success-fg` / `--star-success-ring` | 成功态悬停 / 文字 / 焦点环 | `#086b49` / `#ffffff` / `rgb(10 133 91 / 0.32)` | `#6cf0bd` / `#032417` / `rgb(62 230 164 / 0.34)` |
| `--star-warning-hover` / `--star-warning-fg` / `--star-warning-ring` | 警告态悬停 / 文字 / 焦点环 | `#8c5002` / `#ffffff` / `rgb(173 100 3 / 0.32)` | `#ffd37a` / `#2b1c04` / `rgb(255 195 77 / 0.34)` |
| `--star-info-hover` / `--star-info-fg` | 信息态悬停 / 文字 | `#086289` / `#ffffff` | `#6bd6f8` / `#04202c` |
| `--star-info-ring` | 信息态焦点环 | `rgb(11 122 171 / 0.32)` | `rgb(56 198 244 / 0.34)` |
| `--star-overlay` | 遮罩 | `rgb(0 0 0 / 0.5)` | `rgb(0 0 0 / 0.62)` |
| `--star-selection` | 文本选中 | 主色 20% | 主色 20% |
| `--star-scrollbar-size` / `--star-scrollbar-thumb` / `--star-scrollbar-thumb-hover` / `--star-scrollbar-track` | 滚动条尺寸 / 滑块 / 滑块悬停 / 轨道 | `8px` / 辅助文字 38% / 62% / `transparent` | 同左 |
| `--star-space-1` / `--star-space-2` / `--star-space-3` / `--star-space-4` / `--star-space-6` / `--star-space-8` / `--star-space-12` / `--star-space-16` | 8pt 间距阶梯 | 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64px | 同左 |
| `--star-content-prose` / `--star-content-width` / `--star-content-wide` | 内容宽度 | 42 / 68 / 90rem | 同左 |
| `--star-shell-header` / `--star-shell-sidebar` | 应用框架尺寸 | 4 / 16rem | 同左 |
| `--star-radius-xs` / `--star-radius-sm` / `--star-radius-md` / `--star-radius-lg` / `--star-radius-full` | 细边 / 控件 / 浮层 / 卡片 / 胶囊 | 4 / 7 / 10 / 14px / 999px | 同左 |
| `--star-shadow-raise` | 贴着表面的小凸起（开关滑块、标签指示块、提示气泡） | — | — |
| `--star-shadow-card` | 卡片静置阴影 | — | — |
| `--star-shadow-pop` / `--star-shadow-float` | 浮层 / 浮起面板阴影 | — | — |
| `--star-sheen-rgb` / `--star-shade-rgb` | 中性高光 / 投影的通道值（流光、眩光、光标阴影、图片投影用 `rgb(var(--star-sheen-rgb) / …)`） | `255 255 255` / `0 0 0` | 同左 |
| `--star-duration` | 标准过渡时长 | 180ms | 180ms |
| `--star-duration-instant` / `--star-duration-fast` / `--star-duration-slow` | 退场 / 快速 / 缓慢档位 | 80 / 120 / 320ms | 同左 |
| `--star-spin-duration` | 转圈一圈的周期；它是循环速度，不走 duration 阶梯 | 900ms | 同左 |
| `--star-breathe-duration` | 呼吸类无限动画周期：骨架、点阵、时间轴待办共用 | 4500ms | 同左 |
| `--star-text-3xs` / `--star-text-2xs` / `--star-text-xs` / `--star-text-base` / `--star-text-2xl` | 9 / 10 / 11 / 13 / 26px 五档字号（`@theme` 映射为 `text-star-3xs` 等工具类；12 / 14 / 16 用 `text-xs` / `text-sm` / `text-base`） | 9 / 10 / 11 / 13 / 26px | 同左 |
| `--star-ease` | 标准缓动 | `cubic-bezier(.16,1,.3,1)` | 同左 |
| `--star-state-hover` / `--star-state-press` | 交互状态层透明度（M3）：hover / 按下与焦点，供 `color-mix(in srgb, currentColor var(--star-state-hover), transparent)` 混色 | `8%` / `10%` | 同左 |
| `--star-z-sticky` / `--star-z-popover` / `--star-z-progress` / `--star-z-picker` / `--star-z-overlay` / `--star-z-menu` / `--star-z-drag` / `--star-z-toast` / `--star-z-cursor` | 层叠阶梯：吸顶 / 气泡 / 进度条 / 日历 / 门户 / 菜单 / 拖拽 / 提示 / 光标 | 20 / 40 / 60 / 65 / 70 / 75 / 80 / 90 / 100 | 同左 |
| `--star-card-pad` | 卡片默认内边距 | `1.25rem` | 同左 |
| `--star-shimmer` | 骨架流光高光 | `rgb(255 255 255 / 0.6)` | `rgb(255 255 255 / 0.07)` |
| `--star-theme-duration` | 亮暗切换圆形揭幕时长 | 520ms | 同左 |
| `--star-code-bg` / `--star-code-fg` / `--star-code-muted` / `--star-code-border` | 代码块固定暗色面板：底色 / 前景 / 弱化文字 / 描边 | `#0f1213` / `#e9eef0` / `#8b9399` / `#252b2e` | 同左 |
| `--star-code-keyword` / `--star-code-string` / `--star-code-comment` / `--star-code-number` / `--star-code-tag` / `--star-code-highlight` | 代码语法高亮：关键字 / 字符串 / 注释 / 数字 / 标签 / 高亮底 | `#3ae8d8` / `#5fe6a4` / `#7c858b` / `#ffd166` / `#ff857a` / `rgb(58 232 216 / 0.15)` | 同左 |
| `--star-code-radius` / `--star-code-shadow` / `--star-code-font` | 代码块圆角 / 阴影 / 字体 | `var(--star-radius-lg)` / `var(--star-shadow-card)` / `var(--star-font-mono)` | 同左 |
| `--star-code-scrollbar-thumb` / `--star-code-scrollbar-thumb-hover` | 代码块滚动条滑块 / 悬停 | `color-mix(in oklab, var(--star-code-fg) 26%, transparent)` / 48% | 同左 |

上表的时长与曲线都能通过 `design.motion` 覆盖，数字按 ms（`breathe-duration` 也按 ms）。`ease*` 保持字符串原样。

### 动效令牌语义表

时长四档与缓动语义（对齐 Material 3 与微交互通行标准）：

| 场景 | 令牌 | 值 |
|---|---|---|
| 按压回弹收尾、拖拽收尾 | `--star-duration-instant` | 80ms |
| 颜色 / 边框过渡、hover 底色、图标切换 | `--star-duration-fast` | 120ms |
| 默认过渡：Tooltip、开关、行进场 | `--star-duration` | 180ms |
| 面板展开、卡片进场、弹窗退场 | `--star-duration-slow` | 320ms |

| 场景 | 令牌 |
|---|---|
| 屏内往返（指示块滑动、阴影增强） | `--star-ease-standard` |
| 入场（淡入、上浮、展开） | `--star-ease-out` |
| 退场（淡出、收起） | `--star-ease-in` |
| 通用（组件默认缓动） | `--star-ease` |

选型规则：同一动作全站只用同一个令牌；过冲与回弹交给 `lib/motion.ts` 的弹簧（CSS 弹性缓动已按设计决策移除，避免发飘）；无限循环动画（转圈、呼吸、跑马灯）不走本阶梯，各有专属周期令牌；`prefers-reduced-motion` 下由 foundation 压平，循环动画在 `base/animations.css` 显式关闭。

令牌值会写入作用域 `<style>`，因此 `ThemeProvider` 的 `tokens` / `darkTokens` / `design.vars`
会在写入前做校验：名字只允许字母、数字、下划线与连字符，值里出现 `;` `}` `<` `>`
的那一条会被直接跳过（这些字符能跳出声明或标签）；整段注入还会统一转义 `</style>`。

## 配色预设

令牌文件内置 7 套配色，每套同时定义主色与带色温的中性表面。可直接在主题根节点写
`data-star-palette="<name>"`，或交给 `ThemeProvider`：

| `palette` | 风格 | 亮色主色 | 暗色主色 |
|---|---|---|---|
| `teal` | 青瓷（默认） | `#00857c` | `#3ae8d8` |
| `indigo` | 靛蓝 | `#4f46e5` | `#9aa8ff` |
| `amber` | 琥珀 | `#a16207` | `#e3b25d` |
| `rose` | 玫瑰 | `#be185d` | `#f39ac2` |
| `forest` | 森林 | `#2f6a4f` | `#7fc09b` |
| `ocean` | 海蓝 | `#0e7490` | `#6cc5db` |
| `graphite` | 石墨 | `#475569` | `#b9c3d1` |

```tsx
import { STAR_PALETTES, ThemeProvider } from "@heikeson/starui";

<ThemeProvider palette="indigo" colorScheme="dark">
  <App />
</ThemeProvider>;
```

`STAR_PALETTES` 可用于生成选择器；`ThemeProvider` 的 `palette` 写在包装节点的
`data-star-palette` 上，同一作用域的 `tokens` / `darkTokens` 对同名变量有更高优先级。

## 换主色

只改两个变量即可，派生色（hover / soft / ring）需要一起给，否则 hover 仍是旧色：

```css
:root {
  --star-primary: #2f6a8f;
  --star-primary-hover: #255770;
  --star-primary-soft: #e6eff5;
  --star-ring: rgb(47 106 143 / 0.32);
}
```

## 样式定制接口

颜色、圆角、字体、阴影与动效都由 `tokens.css` 的 CSS 变量提供，组件只读变量。
`ThemeProvider` 暴露三组接口，不需要改组件代码，也不需要新增构建插件：

### 形状预设

`shape` 直接套用样式包里的圆角预设，作用域整棵子树：

```tsx
<ThemeProvider shape="soft">
  <App />
</ThemeProvider>
```

| `shape` | 风格 | xs / sm / md / lg |
|---|---|---|
| `default` | 默认 | 4 / 7 / 10 / 14px |
| `sharp` | 硬朗 | 2 / 3 / 5 / 7px |
| `soft` | 柔和 | 6 / 10 / 14 / 20px |

预设值写在 `tokens.css` 的 `[data-star-shape]` 规则里，也可以直接在根节点写
`data-star-shape="sharp"`。`--star-radius-full` 始终保持胶囊。

### 表面样式包

表面风格不写死在基础样式，而是独立的 `StarStylePack`。每个包包含元信息
（`id / label / description`，以及可选的 `labelEn / descriptionEn` 英文文案）、随包走的设计令牌（`design / darkDesign`）、可选 CSS、
图标表现预设（`iconStyle`）和按名称覆盖的 SVG 字形（`icons`）。`StylePackProvider`
负责统一注册、注销、注入令牌与 CSS；组件通过稳定的 `data-star-*` 钩子读取当前材质。

`design` 可以带颜色、圆角、字体、阴影、动效和任意变量；包不需要复用当前配色，
例如手绘包自带纸色 / 墨色 / 马克笔色，科技包自带深空 HUD 调色板。
`darkDesign` 省略时包会锁定自己的光照；内置新拟物包就是这样保持浅色材质的。
只做配色、不改结构的包可以省略 `css`，只提供 `design` / `darkDesign` 即可。

```tsx
import {
  sketchStylePack,
  StylePackProvider,
  ThemeProvider,
} from "@heikeson/starui";

<StylePackProvider packs={[sketchStylePack]}>
  <ThemeProvider surface="sketch">
    <App />
  </ThemeProvider>
</StylePackProvider>;
```

### 自定义图标包与材质图标

`defineIconPack()` 定义的包保存 SVG 子节点或结构化 SVG 路径，图标仍共用 StarUI 的尺寸、
线宽、语气色和无障碍壳层。图标包必须提供具体字形，不能嵌套另一个图标包引用；
图标包引用只用于材质包的 `icons`。使用 `pack:name` 或 `<Icon pack="…" name="…" />` 选择：

```tsx
import {
  defineIconPack,
  Icon,
  IconPackProvider,
} from "@heikeson/starui";

const brandIcons = defineIconPack({
  id: "brand",
  icons: {
    logo: {
      paths: [
        { d: "M12 3 21 20H3L12 3Z" },
        { d: "M12 9v5", strokeWidth: 2.4 },
      ],
    },
  },
});

<IconPackProvider packs={[brandIcons]}>
  <Icon name="brand:logo" label="品牌标志" />
</IconPackProvider>;
```

扩展图标包也可以作为材质字形的依赖，但不允许材质包直接导入其 SVG 内容。使用引用形式后，
只有目标图标包已经通过 `IconPackProvider` 注册，材质才会解析并显示该字形：

```tsx
const material = defineStylePack({
  id: "brand-material",
  label: "品牌材质",
  icons: {
    logo: { pack: "brand", name: "logo" },
  },
});

<IconPackProvider packs={[brandIcons]}>
  <StylePackProvider packs={[material]}>
    <ThemeProvider surface="brand-material">
      <Icon name="logo" />
    </ThemeProvider>
  </StylePackProvider>
</IconPackProvider>;
```

如果 `brandIcons` 没有导入或没有注册，`brand:logo` 的引用不可解析：非内置名称保持缺失，
同名内置名称回退到内置字形；主包不会代持或打包该扩展图标包的内容。

材质包可以设置 `iconStyle`，由 StarUI 为手绘、像素、漫画、玻璃等预设生成相应描边与效果；
也可以通过 `icons` 对特定名称提供 SVG 字形覆盖。现有 15 套内置材质都为全部 64 个内置名称
提供结构化 `surface` 字形，再叠加材质描边、连接、滤镜与高光；自定义材质包仍可按名称稀疏覆盖。
调用方显式传入 `pack` 或 `pack:name` 时优先使用指定图标包，`children` 自定义 SVG 内容始终优先。

```ts
import { defineStylePack } from "@heikeson/starui";

export const blueprint = defineStylePack({
  id: "blueprint",
  label: "蓝图",
  iconStyle: "tech",
  icons: {
    sparkles: {
      paths: [
        { d: "M12 3v5m0 8v5M3 12h5m8 0h5" },
        { d: "M12 9v6m-3-3h6", strokeWidth: 2.2 },
      ],
    },
  },
});
```

样式包 CSS 可用稳定钩子按名称做更细的修改，例如：

```css
[data-star-surface="blueprint"] [data-star-icon-name="sparkles"] svg {
  filter: drop-shadow(0 0 4px var(--star-primary));
}
```

| 内置包 | 明暗支持 | 效果 |
|---|---|---|
| `plain` | 亮暗兼得 | 去掉卡片与弹层投影，保留描边 |
| `sketch` | 亮暗兼得 | 纸纤维、胶带、咖啡渍、彩色铅笔页边线、马克笔与手写体，自带暖纸调色板 |
| `tech` | **暗色专用** | 深空 HUD、双层网格、切角按钮、四角标记、扫描线与青 / 蓝 / 品红状态色；切换时以全屏横向切片、故障位移与扫描带完成材质启动；不写 `darkDesign`，亮色令牌即暗色令牌 |
| `pixel` | 亮暗兼得 | 8-bit 调色板、4px 墨框、零圆角、硬阴影与瞬间状态切换 |
| `brutal` | 亮暗兼得 | 2px 墨框、硬阴影、直角、酸柠绿 hover 与按压归零 |
| `neumorphic` | 亮暗兼得 | 同色材质、左上高光 / 右下暗影、凸起与凹陷双阴影 |
| `organic` | 亮暗兼得 | 暖米纸感、亚麻纤维、大圆角、衬线标题与 blob 标签 |
| `vintage` | **仅亮色** | 奶油纸纹、棕褐油墨、票券虚线、邮戳标签与全大写衬线标题；锁死位移，不做浮起 |
| `geometric` | **仅亮色** | 纯白 12 栏网格、角落黑圆与红黄块、0 / 全圆角、粗黑字与硬切状态 |
| `comic` | **仅亮色** | 纸白网点、4px 墨线、硬阴影、气泡对话框与手写体；按压变红并归零阴影 |
| `cel` | **仅亮色** | 3px 墨线、零圆角平涂、单层硬阴影与 75ms 抽帧；按压挤压下沉 |
| `clay` | **仅亮色** | 粉彩纸底、超大圆角、四段式内外阴影与 300ms 弹簧；按压拉宽压扁 |
| `notion` | 亮暗兼得 | 米纸 / 深灰两套独立令牌、发丝线、4px 圆角；只换底色，不做位移缩放 |
| `liquid-glass` | 亮暗兼得 | 水色光场 + 半透明折射面板；卡片、控件和浮层统一使用 `backdrop-filter`、方向高光与 `url(#star-liquid-refraction)` 边缘折射，切换时由多股液团生长、漂移并合并覆盖新 UI |
| `macos` | **仅暗色** | 三层灰、系统蓝 / 绿 / 橙 / 红、1px 白色低透明描边、40px vibrancy 与 44px 表格行 |

每个包用 `tone` 声明支持的明暗模式：`both`（默认，有 `darkDesign` 时成立）、
`light`（只支持亮色）、`dark`（只支持暗色）。暗色专用包不写 `darkDesign`，
其 `design` 同时用于亮暗两侧；预览站的样式包列表会显示该状态。

每个 `ThemeProvider` 都会输出 `data-star-surface-boundary`。注入样式时，作者 CSS
会自动包进以当前 `data-star-surface` 为根、下列任一新表面为终点的 `@scope`：

```css
@scope ([data-star-surface="tech"])
  to ([data-star-surface], [data-star-surface-boundary]) {
  :where(:scope) [data-star-card] { /* … */ }
}
```

因此外层科技材质的 `[data-star-card]` 不会再命中内层手绘、默认或自定义材质；
内层材质仍按自己的包独立绘制。自定义包继续按
`[data-star-surface="<id>"] ...` 写 CSS 即可，序列化时会自动改写为作用域内的
`:where(:scope)`，不需要手写 `@scope`。该边界依赖原生 CSS Scope（Chrome 118+、
Safari 17.4+、Firefox 146+）。

`default` 不是包，表示不注入任何皮肤。内置包位于
`src/components/theme-provider/style-packs/`，新增风格只需要再建一个包文件。

只支持单一光照的包（`vintage` / `geometric` / `comic` / `cel` / `clay` 为亮色，
`tech` / `macos` 为暗色）在另一种模式下会保持自身光照，不会自动反色；需要双模式时
在包里补 `darkDesign` 并把 `tone` 改为 `both`。

### 材质替换动画

材质切换会同时更换令牌、背景、阴影、滤镜和图标字形，普通 CSS `transition` 无法完整
插值旧规则。`StarStylePack` 可以声明替换偏好，由 `transitionSurface` 统一在整页新旧快照
之间执行：

```ts
import { defineStylePack } from "@heikeson/starui/style-pack";

export const blueprint = defineStylePack({
  id: "blueprint",
  label: "蓝图",
  css: `/* … */`,
  transition: {
    effect: "blueprint-scan", // 自定义安全 id；none 表示直接替换
    duration: 720,            // 0–1000ms
    easing: "var(--star-ease-standard)",
    reducedMotion: "fade",    // fade | none
    css: `
      html[data-star-surface-transition="replace"][data-star-surface-effect="blueprint-scan"] {
        /* 见下方的 View Transition 伪元素示例 */
      }
    `,
  },
});
```

调用方用 Hook 切换材质，并把状态、根节点属性和 React 写入放在同一个回调里：

```tsx
const { transitionSurface, isTransitioning } = useSurfaceTransition({
  surface,
  packs,
});

transitionSurface({
  next: "blueprint",
  apply: () => {
    document.documentElement.dataset.starSurface = "blueprint";
    setSurface("blueprint");
  },
});
```

浏览器支持 View Transition 时，根节点会在动画期间临时带：

```html
data-star-surface-transition="replace"
data-star-surface-from="sketch"
data-star-surface-to="blueprint"
data-star-surface-effect="blueprint-scan"
```

动画名和关键帧属于材质包，不属于核心枚举。`transition.css` 会在全局注入，
材质包用 `data-star-surface-effect` 限定自己的规则即可定义扫描、擦除、故障或
任何 View Transition 形态：

```css
html[data-star-surface-transition="replace"][data-star-surface-effect="blueprint-scan"]::view-transition-old(root) {
  animation: blueprint-old
    var(--star-surface-transition-duration)
    var(--star-surface-transition-easing) both;
}

html[data-star-surface-transition="replace"][data-star-surface-effect="blueprint-scan"]::view-transition-new(root) {
  animation: blueprint-new
    var(--star-surface-transition-duration)
    var(--star-surface-transition-easing) both;
}

@keyframes blueprint-old {
  to {
    opacity: 0;
    filter: saturate(0.35);
  }
}

@keyframes blueprint-new {
  from {
    clip-path: inset(50% 0);
  }
  to {
    clip-path: inset(0);
  }
}
```

不写自定义 CSS 时使用核心的 `crossfade` 默认淡化；`none` 适合新野兽派、像素、
漫画等硬切材质。内置液态玻璃的多液团流场、科技材质的全屏切片扫描等关键帧都随各自
材质包注入。`prefers-reduced-motion` 下按 `reducedMotion` 直接切换或只保留
80ms 淡入，并强制停掉包内转场动画。当前完整快照动画面向整页材质替换；局部
`ThemeProvider` 的多实例切换仍建议先用 `@starting-style` 做轻量入场。

转场伪元素覆盖整个视口。自定义效果优先动画 `opacity`、`transform` 和
`clip-path`；避免在 `::view-transition-old/new(root)` 上逐帧改变 `filter`、
`backdrop-filter` 或大面积 `background-position`，这些属性会让浏览器重复合成
或重绘整页快照。不要把整页快照做 `translate` / `scale` 抖动，否则所有文字、
面板和浮层会一起摇晃；局部运动应放在遮罩、扫描层或材质自身装饰上。

#### 自定义材质包

安装后在自己的项目里建包文件即可，不需要改 StarUI 源码：

```bash
npm i @heikeson/starui
# 或 pnpm add / yarn add / bun add @heikeson/starui
```

```tsx
import "@heikeson/starui/styles.css";
```

```ts
// src/style-packs/blueprint.ts
import { defineStylePack } from "@heikeson/starui/style-pack";

export const blueprint = defineStylePack({
  id: "blueprint",              // 小写字母 / 数字 / 连字符，不能叫 default
  label: "蓝图",
  description: "工程网格",
  tone: "both",                 // light | dark | both
  design: {
    colors: {
      bg: "#0b1f33",
      surface: "#102c47",
      "surface-2": "#16395a",
      fg: "#d8ecff",
      "fg-2": "#9fc4e0",
      primary: "#65c4ff",
      "primary-fg": "#04121f",
    },
    radius: { sm: 2, md: 4, lg: 6 },
    shadows: {
      raise: "0 0 0 1px rgb(101 196 255 / 0.2)",
      card: "0 0 0 1px rgb(101 196 255 / 0.28)",
    },
    fonts: { sans: '"IBM Plex Mono", monospace' },
    vars: { "card-pad": "1.25rem" },
  },
  darkDesign: {
    colors: {
      bg: "#06121f",
      surface: "#0a1d30",
      fg: "#cfe8ff",
      primary: "#7fd2ff",
      "primary-fg": "#03101c",
    },
  },
  css: `
    [data-star-surface="blueprint"] [data-star-card] {
      border: 1px dashed var(--star-info);
    }
    [data-star-surface="blueprint"] [data-star-button] {
      letter-spacing: 0.04em;
    }
    [data-star-surface="blueprint"] [data-star-dialog-panel],
    [data-star-surface="blueprint"] [data-star-popover] {
      border: 1px dashed var(--star-info);
    }
  `,
});
```

约束：`id` 必须匹配 `^[a-z][a-z0-9-]*$`；`css`、`design`、`darkDesign` 至少有一个；
自定义包不要写 `builtin`。只写 `design` 而不写 `darkDesign` 时，包会锁定自己的光照；
需要亮暗双模就补 `darkDesign`。

注册方式三选一：

```tsx
// 1. ThemeProvider 直接注入；保留内置包用展开
import { ThemeProvider, BUILTIN_STYLE_PACKS } from "@heikeson/starui";
import { blueprint } from "./style-packs/blueprint";

<ThemeProvider
  surface="blueprint"
  stylePacks={[...BUILTIN_STYLE_PACKS, blueprint]}
>
  <App />
</ThemeProvider>;
```

```tsx
// 2. 运行时注册 / 注销，CSS 即时更新
import { StylePackProvider, useStylePacks } from "@heikeson/starui";

function RegisterPacks() {
  const { register, unregister } = useStylePacks();
  useEffect(() => {
    register(blueprint);
    return () => unregister(blueprint.id);
  }, [register, unregister]);
  return null;
}

<StylePackProvider>
  <RegisterPacks />
  <App />
</StylePackProvider>;
```

```tsx
// 3. 外部注册表：多入口、SSR 或需要在 React 外调用时
import { StylePackRegistry, BUILTIN_STYLE_PACKS, StylePackProvider } from "@heikeson/starui";

const registry = new StylePackRegistry([...BUILTIN_STYLE_PACKS, blueprint]);
registry.register(blueprint);
registry.unregister("blueprint");

<StylePackProvider registry={registry}>
  <App />
</StylePackProvider>;
```

引用：

```tsx
<ThemeProvider surface="blueprint">…</ThemeProvider>
<div data-star-surface="blueprint">…</div>
<Card surface="blueprint">…</Card>
```

要把材质包发布成独立 npm 包，导出 `defineStylePack()` 的结果即可：

```ts
// @your-scope/starui-blueprint
import { defineStylePack } from "@heikeson/starui/style-pack";

export const blueprint = defineStylePack({ … });
```

消费方安装后，用上面任一方式注册，再用 `surface="blueprint"` 选择。
材质包 CSS 必须写在 `[data-star-surface="<id>"]` 作用域下；弹层通过 portal 挂到
`body` 后仍会复制 `data-star-surface`，因此同一套规则能命中。

`StylePackProvider` 默认不注册任何材质包。优先从
`@heikeson/starui/style-packs/<name>` 导入所需包并传给 `packs`，例如
`@heikeson/starui/style-packs/pixel`；`BUILTIN_STYLE_PACKS` 仅作为显式全量聚合使用。
独立使用 `ThemeProvider` 时，只有 `stylePacks` 中传入的包会加载；已经有外层 Provider 时，
由外层统一管理，避免重复注入。

Provider 还会自动挂载一次 `OrnamentDefs`（零尺寸 SVG 定义层），材质包可直接引用
`filter: url(#star-liquid-refraction)`，不需要每个页面手写 `<defs>`。装饰组件本身是
`Ornament`：

```tsx
import { Card, Ornament } from "@heikeson/starui";

<Card className="relative overflow-visible">
  <Ornament kind="tape" placement="top" size="lg" className="text-[var(--star-warning)]" />
  <Ornament kind="sparkle" placement="bottom-right" animated color="var(--star-primary)" />
  …
</Card>;
```

可用形态：`tape` `pin` `staple` `scribble` `circle` `burst` `halftone` `speed` `sparkle`
`glint` `blob` `grid` `stamp` `torn` `dots`；落点支持九宫格方位。装饰是绝对定位，
宿主需要 `relative`；`animated` 在 `prefers-reduced-motion` 下自动关闭。

默认会注入**全部已注册包**的 CSS。生产环境如果只需要一套皮肤，用 `inject` 收窄注入，
注册表仍然保留全部包，之后切换 `surface` 时不需要重新注册：

```tsx
<StylePackProvider packs={BUILTIN_STYLE_PACKS} inject="sketch">
  <ThemeProvider surface="sketch">
    <App />
  </ThemeProvider>
</StylePackProvider>;
```

`inject` 可传单个 id 或 id 数组；传空数组则不注入。15 套内置包全量注入约 180 KB CSS，
单套 1–25 KB，按需收窄能直接减小 DOM 样式体积。

`surface` 会接管对应组件的描边、阴影与圆角语言；需要保留自己的圆角时，
继续用 `design.radius` 覆盖。

样式包优先复用这些稳定标记，不必依赖组件内部类名（完整契约与逐组件清单见
`docs/hooks.md`）：

- 表面：`data-star-card`、`data-star-card-title`、`data-star-table`、`data-star-table-scroll`
- 控件：`data-star-button`、`data-star-input`、`data-star-tag`、`data-star-select`
- 面板：`data-star-dialog-panel`、`data-star-popover`、`data-star-picker-panel`、`data-star-toast`、`data-star-context-menu`
- 圆角 / 皮肤：`data-star-shape`、`data-star-surface`

包自带的 `design` 会以 `[data-star-surface="<id>"][data-star-surface]` 作用域注入，
优先级高于全局配色；包 CSS 里仍应优先引用 `--star-*`，这样同一套材质可以同时适配
亮暗两套令牌。需要固定材质光照时，把 `darkDesign` 设成与 `design` 相同即可。

弹层默认通过作用域 portal 挂到 `body`：组件会在原位置留下
`data-star-portal-anchor` 锚点，宿主 `data-star-portal-scope` 会复制最近的
`data-star-theme` / `data-star-surface` / `data-star-palette` / `data-star-shape`
与暗色 class。因此 Select / TimePicker / DatePicker / Toast / ContextMenu 等浮层
即使脱离原 DOM 层级，仍会命中当前材质包、配色和亮暗令牌。样式包可以直接写
`[data-star-portal-scope][data-star-surface="<id>"] ...` 定制浮层，不必区分是否 portal。

单张卡片可以用 `<Card surface="sketch">` 覆盖全局皮肤，前提是页面里已经挂载了
对应的样式包。

### 代码样式包

代码块有独立的 `CodeStylePack`，与页面材质包解耦，避免浅色纸面材质强行套到代码面板上。
每个包只声明 `data-star-code-style` 作用域内的 `--star-code-*` 令牌与可选 CSS，
`CodeBlock` 只负责读取 `codeStyle`。`CodeStyleProvider` 负责注册、注销和注入；
没有 Provider 时，`CodeBlock` 会为当前内置包注入一份回退 CSS。

```tsx
import {
  CodeBlock,
  CodeStyleProvider,
  defineCodeStylePack,
} from "@heikeson/starui";

const blueprintCode = defineCodeStylePack({
  id: "blueprint",
  label: "蓝图",
  tone: "dark",
  vars: {
    bg: "#0b1f33",
    fg: "#d8ecff",
    keyword: "#65c4ff",
    border: "#2b5b76",
  },
  css: `
    [data-star-code-style="blueprint"] {
      border-style: dashed;
    }
  `,
});

<CodeStyleProvider packs={[blueprintCode]}>
  <CodeBlock code={source} codeStyle="blueprint" />
</CodeStyleProvider>;
```

| 内置代码样式 | 基调 | 效果 |
|---|---|---|
| `midnight` | 深色 | 默认墨绿面板，高饱和青绿语法色 |
| `paper` | 浅色 | 暖白纸面与柔和描边 |
| `terminal` | 深色 | 黑底荧光绿、扫描线与等宽字 |
| `sketch` | 浅色 | 暖纸纹、虚线墨框与马克笔高亮 |
| `github-dark` | 深色 | GitHub 暗色：中性灰蓝、清晰语法色 |
| `github-light` | 浅色 | 白底细边框，适合文档与浅色工作台 |
| `nord` | 深色 | 低饱和极地蓝灰，冷色语法 |
| `dracula` | 深色 | 紫黑底、粉紫与青绿高饱和语法 |
| `solarized-dark` | 深色 | 经典青黑底、暖黄与青色语法 |
| `solarized-light` | 浅色 | 暖纸底、低对比语法，适合长读 |
| `monokai` | 深色 | 黑底暖黄关键字与荧光强调 |
| `rose-pine` | 深色 | 低饱和紫灰底、玫瑰与鸢尾语法 |

代码块的选中态由面板自身令牌推导，不读页面 `--star-selection`：
选中底色为 `fg` 25% 混入 `bg`，选中文字固定为 `--star-code-fg`。
因此深色包不会出现「深色字压深色底」，浅色包也不会出现浅色语法字叠浅底。
包内仍可覆盖 `selection` 令牌或写自己的 `[data-star-code-style="<id>"] ::selection`。

`wrap` 默认 `true`，长行在面板宽度内自动换行；传 `wrap={false}` 时由 `ScrollArea`
横向延伸并滚动。`theme` 支持 `light / dark / auto`：`auto` 先读宿主根节点的
`.dark` / `data-theme`，没有显式标记时再跟随系统 `prefers-color-scheme`；
显式 `codeStyle` 始终优先于主题映射，未传 `codeStyle` 时才映射到
`paper`（亮）/ `midnight`（暗）。

### 按亮暗与材质主题选包

`codeStyle` 除了字符串，还可以传映射对象，让同一份页面在不同亮暗或材质包下自动换代码样式：

```tsx
<CodeBlock
  code={source}
  theme="auto"
  codeStyle={{
    light: "github-light",
    dark: "github-dark",
    surface: {
      sketch: "sketch",
      tech: "terminal",
      pixel: "monokai",
    },
  }}
/>
```

解析顺序固定为：

1. 最近的 `[data-star-surface]`（没有则看根节点）命中 `surface` 映射；
2. 当前亮暗命中 `light` / `dark`；
3. 都没有时回到主题默认 `paper` / `midnight`。

`theme` 只决定“当前是亮还是暗”，不覆盖显式字符串；`surface` 映射只按材质包 id 匹配，
不会读取材质包的颜色。材质包被移除或未配置映射时，会自动回落到亮暗映射，不需要改组件。

### 滚动区高度

`ScrollArea` 的高度默认是自动的：内容多高容器多高，`maxHeight` 只做上限，
超过后才出现纵向滚动条。需要固定视觉高度时传 `height`：

```tsx
<ScrollArea maxHeight="16rem">{children}</ScrollArea>
<ScrollArea height="12rem">{children}</ScrollArea>
```

`CodeBlock` 默认 `maxHeight="24rem"`，同样是“封顶 + 自动高度”；传 `maxHeight={false}`
可完全取消封顶，让代码块按行数自然撑开。

### 设计令牌覆盖

`design` 覆盖圆角、字体、阴影、动效与任意 `--star-*` 变量，支持亮暗两套：

```tsx
import { ThemeProvider, type StarDesignTokens } from "@heikeson/starui";

const design: StarDesignTokens = {
  radius: { sm: 4, md: 8, lg: 12 },          // 数字按 px
  fonts: { sans: '"Your Sans", sans-serif' },
  // raise 给小元素（开关滑块、指示块、气泡），card 给卡片，pop 给浮层
  shadows: {
    raise: "0 1px 2px rgb(0 0 0 / 0.08)",
    card: "0 1px 2px rgb(0 0 0 / 0.06)",
  },
  motion: { duration: 200, "ease-out": "cubic-bezier(.2,0,0,1)" }, // duration 按 ms
  vars: { "card-pad": "1rem", "content-width": "72rem" },          // 任意令牌逃生口
};

<ThemeProvider
  palette="ocean"
  design={design}
  darkDesign={{ shadows: { raise: "none", card: "none" } }}
>
  <App />
</ThemeProvider>;
```

**为什么 raise 要单独一档**：`card` / `pop` 带负扩散（`-14px` / `-18px`），
阴影会比元素本身小一圈。在 320px 的卡片上看不出来，但在 20px 的开关滑块上，
`20 - 36` 是负数，阴影直接消失。所以小凸起必须有自己的、扩散不为负的一档。

同一作用域内 `design.radius` 会覆盖 `shape` 预设；`design.colors` 等价于 `tokens`。
如果只想包一个局部区域，也可以把 `designTokenStyle(design)` 展开到任意元素的 `style` 上，
或用 `designTokenCss(design)` 生成声明字符串。

```tsx
<div style={designTokenStyle({ radius: { md: 6 } })}>
  <Button>局部小圆角</Button>
</div>
```

### 按钮配色槽位

`Button` 的 `color` 接受五个槽位 `primary` / `success` / `warning` / `danger` / `info`，
按钮据此在自身写入 `--star-btn-bg` / `--star-btn-hover` / `--star-btn-fg` / `--star-btn-ring`，
值来自当前材质包的对应状态令牌：

```tsx
<Button color="success">成功</Button>   {/* 取当前材质包的 --star-success 等 */}
<Button color="brand">品牌</Button>     {/* 消费方在祖先定义 --star-brand 系列时生效 */}
<Button color="#07c160">微信绿</Button> {/* 裸色值：内联填充，不参与材质包适配 */}
```

优先级由 CSS 就近原则决定：消费方内联 > 材质包 `design.colors` > `:root` 默认。
材质包想支持配色槽位时，把按钮填充写成 `var(--star-btn-bg, 默认值)`，
文字写成 `var(--star-btn-fg, 默认值)`；不写则组件默认就支持。

### 控件尺寸

控件高度走 8pt 阶梯，四个令牌同时供 Button / Input / Select / Segmented /
DatePicker / TimePicker / DateTimePicker / HoldToConfirm 使用：

| 令牌 | 默认 | 对应档位 |
| --- | --- | --- |
| `--star-control-h-sm` | `2rem` (32px) | `sm` / `small` |
| `--star-control-h-md` | `2.5rem` (40px) | `md` / `medium`（默认） |
| `--star-control-h-lg` | `3rem` (48px) | `lg` / `large` |
| `--star-control-h-xl` | `3.5rem` (56px) | `xl` |

想整体改一套密度，用 `SizeProvider` 包住子树；数字按 px，也可以传任意 CSS 长度：

```tsx
import { Button, SizeProvider } from "@heikeson/starui";

<SizeProvider sm={28} md={36} lg={44} xl={52}>
  <Button size="md">36px 高</Button>
  <Button size={44}>单实例 44px</Button>
</SizeProvider>;
```

`SizeProvider` 只写 `--star-control-*` 变量、不产生布局盒（`display: contents`），
所以不会打断 flex / grid。也可以挂在 `ThemeProvider` 上：

```tsx
<ThemeProvider design={{ vars: { "control-h-md": 36, "control-h-lg": "2.75rem" } }}>
  <App />
</ThemeProvider>;
```

单实例自定义：下表中的组件都可以直接把 `size` 传成数字，只影响这一枚，
其余字号与内边距沿用默认档位。

| 组件 | 单实例写法 | 作用 |
| --- | --- | --- |
| `Button` / `IconButton` | `<Button size={44}>` / `<IconButton size={44} />` | 高度 / 宽高 |
| `Input` | `<Input size={36} />` | 高度 |
| `Select` | `<Select size={36} />` | 最小高度 |
| `Segmented` | `<Segmented size={36} />` | 选项高度 |
| `Tag` | `<Tag size={30}>` | 高度 |
| `Textarea` | `<Textarea size={120} />` | 最小高度 |
| `Tabs` | `<Tabs size={36}>` | 触发器高度 |
| `Rate` | `<Rate size={22} />` | 图标尺寸 |
| `Spinner` / `SuccessCheck` | `<Spinner size={18} />` | 图标宽高 |
| `DatePicker` / `TimePicker` / `DateTimePicker` | `<DatePicker size={44} />` | 触发器高度 |
| `HoldToConfirm` | `<HoldToConfirm size={44} />` | 高度 |
| `Avatar` / `Cursor` | `<Avatar size={48} />` / `<Cursor size={24} />` | 宽高 |
| `Pagination` | `<Pagination size={40} total={238} />` | 页码按钮边长（箭头、省略号同步） |
| `Badge` / `NotificationBadge` | `<Badge size={24} />` | 高度（圆点为边长） |
| `Icon` | `<Icon size={22} />` | 宽高 |
| `Checkbox` / `RadioGroup` | `<Checkbox size={20} />` / `<RadioGroup size={20}>` | 控件边长 |
| `Switch` | `<Switch size={28} />` | 轨道高度（宽度按比例推导） |
| `Progress` | `<Progress size={12} />` | 线条高度 / 圆环直径 |
| `Steps` | `<Steps size={32} />` | 步骤圆点边长 |
| `ThemeToggle` | `<ThemeToggle size={40} />` | 按钮边长 |
| `Toolbar` | `<Toolbar size={14} />` | 字号与间距 |
| `Image` / `QRCode` | `<Image size={200} />` / `<QRCode size={200} />` | 宽度 / 边长 |
| `Title` / `Countdown` / `NumberTicker` | `<Title size={28} />` | 字号 |

```tsx
<div className="flex items-center gap-3">
  <Button size={44}>44px 按钮</Button>
  <Input size={36} placeholder="36px 输入框" />
  <Tag size={30}>30px 标签</Tag>
</div>
```

自定义尺寸只作用于当前实例，且预设档位仍然可用。显式传 px 时组件不再按窄屏自动放大触控区，
调用方需要自行保证可点击区域；未传数字时仍遵循 44px 触控下限。排版型组件的 `size`
同时支持档位与 px 字号，圆角和阴影继续走令牌。

### 宽度与高度

`Button` / `Tag` / `Input` 支持独立的 `width` 与 `height`：

```tsx
<Button width="auto" height={40}>由内容决定宽度</Button>
<Button width={200} height="auto">固定宽、高度随内容</Button>
<Input width="clamp(10rem, 30vw, 20rem)" height={44} />
```

- 数字按 px，字符串接受任意 CSS 长度；
- `width` 默认 `auto`，`height` 默认跟随 `size`；
- `height="auto"` 只在宽度显式非 auto 时生效；宽高同时 auto 会被拒绝，高度回落到 `size`，
  避免二维尺寸完全由内容决定；
- `height` 优先于 `size`。

### 尺寸与圆角工具导出

`size` 自定义相关的 `ControlSize`、`ControlSizePreset` 与以下函数从包根导出，供自定义控件复用同一套尺寸规则：

| 导出 | 说明 |
| --- | --- |
| `ControlSizePreset` | `"sm" \| "md" \| "lg"` 三档预设 |
| `ControlSize` | 预设档位或直接给 px 数字 |
| `ControlExtent` | 控件宽高：px 数字或任意 CSS 长度（含 `auto`） |
| `isCustomSize(size)` | 是否为有限正数尺寸 |
| `isAutoExtent(value)` | 是否为字符串 `auto` |
| `customSizeStyle(size, property?)` | 生成行内 `height`（或 `minHeight`）样式；预设档位返回 `undefined` |
| `controlExtentStyle(width, height)` | 生成宽高样式；宽度未显式或为 auto 时忽略高度 auto |
| `customBoxStyle(size)` | 生成等宽高的正方形行内样式，图标类组件使用 |

圆角槽位同理：`ControlRadius`（`"sm" | "md" | "lg" | "full"` 或任意 CSS 长度）与 `resolveControlRadius(radius)` 从包根导出；预设档位映射到 `--star-radius-*`，其余字符串原样透传。

## 暗色策略

库不监听 `prefers-color-scheme`，避免和宿主的主题系统打架。二选一：

1. 根元素加类：`<html class="dark">`
2. 任意祖先加属性：`<div data-theme="dark">`

### ThemeToggle 不写主题

`ThemeToggle` 只负责「把用户的选择和点击位置交出去」，**不往 DOM 写任何主题状态**。
它接受 `theme` 受控值与 `onThemeChange`，回调签名是 `(next, origin)`：

```tsx
const [theme, setTheme] = useState<"light" | "dark">("light");

<ThemeToggle
  theme={theme}
  onThemeChange={(next) => {
    // 由你决定主题落在哪：html、某个容器，还是 ThemeProvider 的 state
    document.documentElement.classList.toggle("dark", next === "dark");
    setTheme(next === "system" ? theme : next);
  }}
/>;
```

这么设计是因为宿主可能用 next-themes、自建 store 或本库的 `ThemeProvider` 管理主题。
如果组件自己也写 `html.dark`，两边就会互相覆盖，表现为主题跳变。

`reveal` 样式会替调用方跑 `document.startViewTransition`，并在被包裹的那一帧里调用
`onThemeChange`——所以回调里必须**同步**写主题，异步（例如等一个 fetch）会让新快照仍是旧配色。
浏览器不支持 View Transitions 或系统要求减弱动效时，自动退化为直接调用回调，不假装有动画。

## 与 Tailwind v4 的关系

`tokens.css` 末尾有 `@theme inline` 映射，装了 Tailwind v4 的项目会额外得到 `bg-star-surface`、`text-star-fg`、`rounded-star-md` 这类工具类。没装 Tailwind 时该块被忽略，`var(--star-*)` 依然可用。

非 Tailwind 项目请引 `@heikeson/starui/styles.standalone.css`：它已把组件实际用到的工具类预编译进产物，
并保留同一套 `--star-*` 令牌与样式包。两种入口只选一种，主题覆盖代码不需要改。

## 对比度

亮色下主文字 / 次文字 / 辅助文字对白底约为 18.1:1 / 7.7:1 / 4.9:1；暗色下对 `#0a0c0d` 约为 17.4:1 / 9.4:1 / 6.6:1。亮色主色与四组状态色对白底均不低于 4.5:1，暗色主色与状态色对深底均高于 7:1；正式接入前仍建议用浏览器 DevTools 或 contrast 工具复核小字号场景。
