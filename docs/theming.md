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

## 暗色策略

库不监听 `prefers-color-scheme`，避免和宿主的主题系统打架。二选一：

1. 根元素加类：`<html class="dark">`
2. 任意祖先加属性：`<div data-theme="dark">`

## 与 Tailwind v4 的关系

`tokens.css` 末尾有 `@theme inline` 映射，装了 Tailwind v4 的项目会额外得到 `bg-star-surface`、`text-star-fg`、`rounded-star-md` 这类工具类。没装 Tailwind 时该块被忽略，`var(--star-*)` 依然可用。

## 对比度

亮色下主文字 / 次文字 / 辅助文字对白底约为 16.5:1 / 6.7:1 / 5.3:1（沿用 gsblog 令牌的既有标注）。暗色与状态色的对比度尚未逐一实测，正式接入前建议用浏览器 DevTools 或 contrast 工具复核，尤其是 `--star-fg-3` 与状态色的小字号场景。
