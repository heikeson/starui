# 主题与令牌

所有颜色、圆角、阴影、动效时长都定义在 `src/styles/tokens.css`，组件内只引用变量，不写字面色值。

## 令牌清单

| 变量 | 用途 | 亮色 | 暗色 |
|---|---|---|---|
| `--star-bg` | 页面底色 | `#fbfbfc` | `#121413` |
| `--star-surface` | 卡片 / 输入框 | `#ffffff` | `#191c1b` |
| `--star-surface-2` | 次级块 / 骨架 | `#f2f3f4` | `#212524` |
| `--star-surface-3` | 次级块 hover | `#e9eaec` | `#282d2b` |
| `--star-border` | 装饰描边 | `#e6e7e9` | `#2b2f2e` |
| `--star-border-strong` | 控件边界 | `#d5d7da` | `#3a3f3e` |
| `--star-fg` | 主文字 | `#1a1c1e` | `#e9eae8` |
| `--star-fg-2` | 次要文字 | `#585c61` | `#b4b8b5` |
| `--star-fg-3` | 辅助文字 / 占位符 | `#676c72` | `#9a9f9b` |
| `--star-primary` | 主色 | `#1f6f6b` | `#63b8b1` |
| `--star-primary-fg` | 主色上的文字 | `#f7fffe` | `#06211f` |
| `--star-primary-soft` | 主色浅底 | `#e8f2f0` | `#1b2a29` |
| `--star-danger` | 危险 / 错误 | `#a8503f` | `#d98a7a` |
| `--star-success` | 成功 | `#2f6a4f` | `#7fc09b` |
| `--star-warning` | 警示 | `#8a6320` | `#d3a45e` |
| `--star-info` | 信息 / 同步中 | `#2f6f8a` | `#82c4d8` |
| `--star-info-soft` | 信息浅底 | `#e6f2f6` | `#15272d` |
| `--star-overlay` | 遮罩 | `rgb(0 0 0 / 0.5)` | `rgb(0 0 0 / 0.62)` |
| `--star-selection` | 文本选中 | 主色 20% | 主色 20% |
| `--star-scrollbar-thumb` | 滚动条滑块 | 辅助文字 38% | 同左 |
| `--star-space-1` ～ `8` | 8pt 间距阶梯 | 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64px | 同左 |
| `--star-content-prose/width/wide` | 内容宽度 | 42 / 68 / 90rem | 同左 |
| `--star-shell-header/sidebar` | 应用框架尺寸 | 4 / 16rem | 同左 |
| `--star-radius-sm/md/lg` | 控件 / 浮层 / 卡片 | 7 / 10 / 14px | 同左 |
| `--star-shadow-card` | 卡片静置阴影 | — | — |
| `--star-shadow-pop/float` | 浮层 / 浮起面板阴影 | — | — |
| `--star-duration` | 标准过渡时长 | 180ms | 180ms |
| `--star-ease` | 标准缓动 | `cubic-bezier(.16,1,.3,1)` | 同左 |

## 配色预设

令牌文件内置 7 套配色，每套同时定义主色与带色温的中性表面。可直接在主题根节点写
`data-star-palette="<name>"`，或交给 `ThemeProvider`：

| `palette` | 风格 | 亮色主色 | 暗色主色 |
|---|---|---|---|
| `teal` | 青瓷（默认） | `#1f6f6b` | `#63b8b1` |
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

表面风格不写死在基础样式，而是独立的 `StarStylePack`。每个包由三部分组成：
元信息（`id / label / description`）、随包走的设计令牌（`design / darkDesign`）
和一段约定作用域的 CSS。`StylePackProvider` 负责统一注册、注销、注入令牌与 CSS，
组件只读取 `data-star-surface`。

`design` 可以带颜色、圆角、字体、阴影、动效和任意变量；包不需要复用当前配色，
例如手绘包自带纸色 / 墨色 / 马克笔色，科技包自带深空 HUD 调色板。
`darkDesign` 省略时包会锁定自己的光照；内置新拟物包就是这样保持浅色材质的。
只做配色、不改结构的包可以省略 `css`，只提供 `design` / `darkDesign` 即可。

```tsx
import { StylePackProvider, ThemeProvider } from "@heikeson/starui";

<StylePackProvider>
  <ThemeProvider surface="sketch">
    <App />
  </ThemeProvider>
</StylePackProvider>;
```

| 内置包 | 效果 |
|---|---|
| `plain` | 去掉卡片与弹层投影，保留描边 |
| `sketch` | 纸纤维、胶带、咖啡渍、彩色铅笔页边线、马克笔与手写体，自带暖纸调色板 |
| `tech` | 深空 HUD、双层网格、切角按钮、四角标记、扫描线与青 / 蓝 / 品红状态色 |
| `pixel` | 8-bit 调色板、4px 墨框、零圆角、硬阴影与瞬间状态切换 |
| `brutal` | 2px 墨框、硬阴影、直角、酸柠绿 hover 与按压归零 |
| `neumorphic` | 同色材质、左上高光 / 右下暗影、凸起与凹陷双阴影 |
| `organic` | 暖米纸感、亚麻纤维、大圆角、衬线标题与 blob 标签 |

`default` 不是包，表示不注入任何皮肤。内置包位于
`src/components/theme-provider/style-packs/`，新增风格只需要再建一个包文件。

自定义包：

```tsx
import { defineStylePack, StylePackProvider } from "@heikeson/starui";

const blueprint = defineStylePack({
  id: "blueprint",
  label: "蓝图",
  description: "工程网格",
  design: {
    colors: {
      bg: "#0b1f33",
      surface: "#102c47",
      fg: "#d8ecff",
      primary: "#65c4ff",
      "primary-fg": "#04121f",
    },
    radius: { sm: 2, md: 4, lg: 6 },
    shadows: {
      card: "0 0 0 1px rgb(101 196 255 / 0.28)",
    },
  },
  css: `
    :where([data-star-surface="blueprint"]) [data-star-card] {
      border: 1px dashed var(--star-info);
    }
  `,
});

<StylePackProvider packs={[blueprint]}>
  <App />
</StylePackProvider>;
```

运行时增删由 `useStylePacks()` 完成；Provider 会重新注入 CSS，不需要重新挂载：

```tsx
const { packs, register, unregister, has } = useStylePacks();

register(blueprint);      // 添加或替换同 id 包
unregister("tech");       // 移除
has("sketch");            // 查询
```

`StylePackProvider` 默认加载上表七套内置包。独立使用
`ThemeProvider` 时会自动补一个 Provider，也可以用 `stylePacks` 传入自定义包；
已经有外层 Provider 时，由外层统一管理，避免重复注入。

`surface` 会接管对应组件的描边、阴影与圆角语言；需要保留自己的圆角时，
继续用 `design.radius` 覆盖。

样式包优先复用这些稳定标记，不必依赖组件内部类名：

- 表面：`data-star-card`、`data-star-card-title`、`data-star-table`、`data-star-table-scroll`
- 控件：`data-star-button`、`data-star-input`、`data-star-tag`、`data-star-select`
- 面板：`data-star-dialog-panel`、`data-star-popover`、`data-star-picker-panel`、`data-star-toast`、`data-star-context-menu`
- 圆角 / 皮肤：`data-star-shape`、`data-star-surface`

包自带的 `design` 会以 `[data-star-surface="<id>"][data-star-surface]` 作用域注入，
优先级高于全局配色；包 CSS 里仍应优先引用 `--star-*`，这样同一套材质可以同时适配
亮暗两套令牌。需要固定材质光照时，把 `darkDesign` 设成与 `design` 相同即可。

弹层默认 portal 到 `body`。样式包 CSS 由 Provider 注入到文档级，因此
Dialog / Popover / Picker 会自动共享同一套皮肤；单张卡片可以用
`<Card surface="sketch">` 覆盖全局皮肤，前提是页面里已经挂载了对应的样式包。

### 设计令牌覆盖

`design` 覆盖圆角、字体、阴影、动效与任意 `--star-*` 变量，支持亮暗两套：

```tsx
import { ThemeProvider, type StarDesignTokens } from "@heikeson/starui";

const design: StarDesignTokens = {
  radius: { sm: 4, md: 8, lg: 12 },          // 数字按 px
  fonts: { sans: '"Your Sans", sans-serif' },
  shadows: { card: "0 1px 2px rgb(0 0 0 / 0.06)" },
  motion: { duration: 200, "ease-out": "cubic-bezier(.2,0,0,1)" }, // duration 按 ms
  vars: { "card-pad": "1rem", "content-width": "72rem" },          // 任意令牌逃生口
};

<ThemeProvider palette="ocean" design={design} darkDesign={{ shadows: { card: "none" } }}>
  <App />
</ThemeProvider>;
```

同一作用域内 `design.radius` 会覆盖 `shape` 预设；`design.colors` 等价于 `tokens`。
如果只想包一个局部区域，也可以把 `designTokenStyle(design)` 展开到任意元素的 `style` 上，
或用 `designTokenCss(design)` 生成声明字符串。

```tsx
<div style={designTokenStyle({ radius: { md: 6 } })}>
  <Button>局部小圆角</Button>
</div>
```

## 暗色策略

库不监听 `prefers-color-scheme`，避免和宿主的主题系统打架。二选一：

1. 根元素加类：`<html class="dark">`
2. 任意祖先加属性：`<div data-theme="dark">`

## 与 Tailwind v4 的关系

`tokens.css` 末尾有 `@theme inline` 映射，装了 Tailwind v4 的项目会额外得到 `bg-star-surface`、`text-star-fg`、`rounded-star-md` 这类工具类。没装 Tailwind 时该块被忽略，`var(--star-*)` 依然可用。

## 对比度

亮色下主文字 / 次文字 / 辅助文字对白底约为 16.5:1 / 6.7:1 / 5.3:1（沿用 gsblog 令牌的既有标注）。暗色与状态色的对比度尚未逐一实测，正式接入前建议用浏览器 DevTools 或 contrast 工具复核，尤其是 `--star-fg-3` 与状态色的小字号场景。
