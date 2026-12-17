# StarUI

[English](./README.en.md)

React 18.2+ 的组件库。令牌驱动、默认样式不含 Preflight、不绑定任意路由或状态库；Tailwind v4 可选。

- **定位**：**自用**组件包，只服务作者自有项目（如 `blog-heikeson2026`），不追求替代任何通用组件库；需要完整组件清单、官方文档与长期支持时，请直接用[原项目](#实现来源与许可)。
- **当前版本**：`0.18.0`（发布到 npm：`@heikeson/starui`）
- **GitHub**：[heikeson/starui](https://github.com/heikeson/starui) · [问题反馈](https://github.com/heikeson/starui/issues)
- **运行要求**：React ≥ 18.2；Tailwind CSS ≥ 4 仅在使用 `styles.css` 时需要
- **产物内容**：根 ESM + CJS、101 个组件 ESM 子路径、15 套样式包子路径、类型声明、`styles.css` 与预编译的 `styles.standalone.css`

## 安装

任选一种包管理器，装到宿主项目里：

```bash
npm install @heikeson/starui
pnpm add @heikeson/starui
yarn add @heikeson/starui
bun add @heikeson/starui
```

安装后有两种接入方式，按宿主项目是否已有 Tailwind v4 选择：

| 宿主项目 | 样式入口 | 需要 Tailwind |
|---|---|---|
| 已有 Tailwind v4 | `@heikeson/starui/styles.css` | 是，让 Tailwind 扫描库产物 |
| 没有 Tailwind | `@heikeson/starui/styles.standalone.css` | 否，工具类已预编译 |

`styles.css` 只带令牌与基础层，组件上的工具类由消费端 Tailwind 生成；
`styles.standalone.css` 在发布时已扫描 `dist` 并编译全部实际用到的工具类，
不含 Preflight，只补组件需要的最小兼容 reset。两种入口都保留 `--star-*` 令牌与样式包能力。

只在选择 `styles.css` 时安装 Tailwind。按项目已有的接入方式补插件，不要重复装两套：

| 构建工具 | 额外安装 | 说明 |
|---|---|---|
| Vite | `npm i -D tailwindcss @tailwindcss/vite` | 在 `vite.config.ts` 注册 `tailwindcss()` |
| Next.js / PostCSS | `npm i -D tailwindcss @tailwindcss/postcss` | 在 `postcss.config.mjs` 注册插件 |
| 已配置 Tailwind v4 | 不需要额外安装 | 只补 `@import` 与 `@source` |

同样的 `-D` 换成对应前缀即可：`pnpm add -D …`、`yarn add -D …`、`bun add -d …`。

`@tailwindcss/postcss` 只用于 Next.js / PostCSS；Vite 项目应使用 `@tailwindcss/vite`。

```ts
// Vite
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({ plugins: [tailwindcss()] });

// Next.js / PostCSS：postcss.config.mjs
export default { plugins: { "@tailwindcss/postcss": {} } };
```

### 用 pnpm 时的 `@source` 注意点

用 `styles.css` 时那一行 `@source` 指向 `node_modules`，而 **pnpm 的 `node_modules` 是符号链接**。
Tailwind v4 扫描符号链接目录曾有已知问题（社区多次报告，后续版本陆续修过），
表现是「结构在、样式全丢」，而且**不报错**。新版本多数已正常，但值得先验证一次。

| 情况 | 处理 |
|---|---|
| npm / yarn（node_modules 是实体目录） | `@source "../node_modules/@heikeson/starui/dist"` 直接可用 |
| pnpm 下确认扫到了 | 不用改，继续用 `styles.css` |
| pnpm 下扫不到 | 改用 `styles.standalone.css`，它不依赖扫描，装完即用 |
| 想继续用 `styles.css` | 在 `.npmrc` 加 `node-linker=hoisted`，让 pnpm 生成扁平实体 `node_modules` |

**先验证，再决定要不要改。** 构建后搜一下产物 CSS：

```bash
grep -c '\.items-center' dist/**/*.css   # 大于 0 说明扫到了
```

`@source` 的路径是**相对当前 CSS 文件**解析的，写错同样不报错，只会静默失效。
层级对不上时优先怀疑这里：

```css
/* app/globals.css → 宿主根 node_modules */
@source "../node_modules/@heikeson/starui/dist";

/* src/app/globals.css → 上两级才到宿主根 */
@source "../../node_modules/@heikeson/starui/dist";
```

改完 `@source` 要重启 dev server，Tailwind 不会热更新扫描范围。

## 接入

**已有 Tailwind v4**：在全局 CSS 里引入令牌，并让 Tailwind 扫描库产物：

```css
@import "tailwindcss";
@import "@heikeson/starui/styles.css";

/* 路径相对于当前 CSS 文件 */
@source "../node_modules/@heikeson/starui/dist";
```

**没有 Tailwind**：只引独立入口，不需要 `@source`，也不需要任何 Tailwind 插件：

```css
/* app/globals.css */
@import "@heikeson/starui/styles.standalone.css";
```

两种方式只能选一种，不要同时引入。组件用法完全相同：

```tsx
import { Button, Card, CardContent, Switch } from "@heikeson/starui";

export function Demo() {
  return (
    <Card>
      <CardContent>
        <Button>保存</Button>
        <Switch aria-label="通知" defaultChecked />
      </CardContent>
    </Card>
  );
}
```

### 按需引入

组件子路径会直接进入单个组件及其依赖；根入口的 ESM 产物也已按 chunk 拆分，
消费端 bundler 同样可以摇掉未使用组件：

```tsx
import { Button } from "@heikeson/starui/button";
import { Chart } from "@heikeson/starui/chart";
import { Calendar } from "@heikeson/starui/calendar";
```

- 组件子路径只提供 **ESM**；需要 `require()` 时继续用根入口。
- 只引 `Button` 时不会带入 `Chart`、日期组件、`dayjs`、`recharts` 或 15 套样式包代码。
- 组件子路径入口都带 `"use client"`，RSC 里可以直接导入；根入口不带指令，`cn` 等工具函数仍可在服务端调用。
- 根入口还导出 `isSafeHref`，用于过滤来自 CMS 或用户配置的 `href`（拒绝 `javascript:`、`data:`）。
- `recharts`（约 8.5 MB）与 `motion`（约 1 MB）是安装依赖：不用 `Chart` 或动效组件时打包器会摇掉，但 `npm install` 仍会装下来。
- 样式包也可按需引入：`import { plainStylePack } from "@heikeson/starui/style-packs/plain";`
- 完整入口与组件作者边界见 [公开契约](docs/contracts.md)。

## 组件

| 组件 | 说明 | 关键 props |
|---|---|---|
| `Button` | 5 语义类型 × 5 尺寸，`danger` / `block` / `icon` / `loading` 独立，圆角与宽高可编程 | `type` `size` `width` `height` `danger` `block` `icon` `htmlType` `loading` `radius` |
| `Input` | 3 尺寸、4 状态、前后缀 / 附加区 / 字数 / 清除，宽高可编程 | `size` `width` `height` `status` `prefix` `suffix` `addonBefore` `addonAfter` `showCount` `clearable` |
| `Badge` | 7 语义徽标 + 数字上限 / 圆点 / 四角附件，轻微入场 | `variant` `count` `max` `dot` `position` `animated` |
| `Tag` | 4 外观 × 3 尺寸 × 13 色板，胶囊 / 矩形与状态点，宽高可编程 | `size` `width` `height` `variant` `shape` `dot` `color` `closable` `disabled` |
| `Image` | 加载淡入、失败槽位、尺寸预设 / 像素宽高、灯箱缩放拖拽、多图预览 | `src` `alt` `size` `width` `height` `variant` `ratio` `fallback` `zoom` `preview` `previewImages` `previewIndex` |
| `ImageLightbox` | 独立灯箱：滚轮 / 按钮缩放、拖拽平移、双击切换、左右切图、焦点恢复 | `open` `onOpenChange` `src` `alt` `caption` `images` `index` `onIndexChange` |
| `Title` | 三段排版 + 对齐 / 字重 / 截断 / 右侧槽位 | `title` `eyebrow` `description` `align` `weight` `truncate` `extra` |
| `Card` | 5 外观（含 muted / dashed）× 3 内边距 × 6 语气，`flush` 去内边距，圆角与表面皮肤可编程 | `variant` `size` `tone` `flush` `overflow` `header` `extra` `footer` `loading` `radius` `surface` |
| `Switch` | `role="switch"`，3 尺寸、加载、轨道文案 | `checked` `onCheckedChange` `size` `loading` `checkedChildren` `unCheckedChildren` |
| `Tabs` | line / segmented / card / plain × 3 尺寸 × 横纵方向；plain 无外壳（导航列表），窄容器降级可关闭 | `value` `defaultValue` `variant` `size` `orientation` `animated` `responsive` |
| `Dialog` | 原生 `<dialog>` + `showModal`；4 尺寸、语气、居中开关 | `open` `title` `size` `tone` `centered` `footer` |
| `Toast` | Provider + `useToast()`，另提供命令式 `toast()`（任意模块可调，未挂载时排队）；portal 渲染，4 语气语义图标 | `position` `max` `closable` `duration` `variant` |
| `Skeleton` | 4 形态、重复数量、宽高覆盖、流光开关 | `variant` `count` `width` `height` `animated` |
| `EmptyState` | default / inline / card 三版式，2 尺寸 | `title` `description` `variant` `size` `action` |
| `Countdown` | 每秒刷新，text / blocks 与格式串 | `to` `format` `variant` `size` `onEnd` |
| `Spinner` | 3 尺寸 × 3 语气，可选可见标签 | `size` `tone` `label` `showLabel` |
| `Separator` | 横 / 纵、实线 / 虚线、2 尺寸、中央标签 | `orientation` `variant` `size` `label` |
| `Avatar` | 预设 32/40/48 或任意像素；状态点 / 自定义徽标 / 组折叠 | `src` `alt` `size` `shape` `status` `badge` `onError` / `maxCount` `gap` |
| `Progress` | line / circle × 3 尺寸 × 5 语气，wave / 读数 / 时长 | `value` `max` `variant` `size` `tone` `wave` `showInfo` `infoFormat` |
| `NotificationBadge` | `99+`、圆点、`showZero`、四角、2 尺寸 / 2 外观 | `count` `max` `dot` `position` `size` `variant` `ring` `animated` |
| `SuccessCheck` | check / cross / warning，3 尺寸、标签槽位 | `variant` `tone` `size` `label` `showLabel` `animated` |
| `Tooltip` | 4 方向、dark / light、箭头 / 最大宽度 / 3 触发方式；触屏按下即显示并在松手后保留 | `content` `side` `variant` `arrow` `maxWidth` `trigger` `touchHold` |
| `Accordion` | 3 外观 × 2 尺寸，图标位置、单开 / 多开 | `type` `variant` `size` `expandIconPosition` `value` |
| `NumberTicker` | rAF 缓出，decimal / percent / compact × 3 尺寸 | `value` `format` `size` `decimals` `duration` |
| `HoldToConfirm` | fill / ring × 3 尺寸 × 2 语气 | `onConfirm` `variant` `tone` `size` `duration` |
| `CopyButton` | 继承 Button 全部档位，三态 + 可调复原时长，支持紧凑模式 | `text` `type` `size` `danger` `duration` `resetAfter` `compact` |
| `LoadingButton` | 加载宽度不跳，支持文案槽位与防闪烁延迟 | `loading` `loadingText` `loadingLabel` `delay` |
| `TiltCard` | 3D 倾斜 + 高光幅度三档 | `maxTilt` `scale` `glare` `glareIntensity` |
| `SpotlightCard` | 指针聚光，色 / 半径 / 强度三档 | `color` `radius` `intensity` `animated` |
| `BlurFade` | 进入视口后模糊淡入，4 方向 | `delay` `offset` `direction` `once` |
| `ShineBorder` | conic / beam 流光边框 | `color` `duration` `borderWidth` `variant` |
| `Magnetic` | 磁吸，weak / medium / strong 或 0 ~ 1 | `strength` `animated` |
| `Marquee` | 首尾相接滚动，speed / variant / 纵向 | `duration` `speed` `variant` `reverse` `vertical` |
| `Stagger` | fade-up / fade-in / scale 错峰入场 | `step` `delay` `offset` `blur` `variant` |
| `ShimmerText` | shine / glow × 左右方向 | `duration` `highlight` `variant` `direction` |
| `Typewriter` | type / delete 与 line / block 光标 | `text` `variant` `cursorStyle` `speed` `loop` |
| `Checkbox` | 原生 input，半选 / 校验态 / 2 尺寸 / 说明槽位 / 44px 命中区 | `indeterminate` `invalid` `size` `hitArea` `description` |
| `RadioGroup` | 原生 radio，2 尺寸、dot / card、组级禁用 | `value` `onValueChange` `size` `variant` `disabled` |
| `Rate` | 半星、自定义字符、可清空、键盘 | `value` `allowHalf` `character` `clearable` `readOnly` |
| `Textarea` | 3 尺寸 × 4 状态 × 3 缩放，字数 / 自动撑高 | `size` `status` `resize` `showCount` `autoResize` |
| `Label` | 2 尺寸、可选标记、3 语气 | `size` `optional` `tone` `htmlFor` |
| `Breadcrumb` | 路径导航，最大项数折叠、2 尺寸 | `maxItems` `size` |
| `Pagination` | 首尾常驻 + 省略号，simple / 对齐 / 单页隐藏 | `total` `pageSize` `simple` `hideOnSinglePage` `align` |
| `Select` | combobox + listbox，多选 / 搜索 / 清空 / 4 状态；内联自动翻转限高，portal 可挂到 Dialog 上下文或自定义容器 | `options` `value` `multiple` `searchable` `clearable` `status` `popup` `placement` `portalContainer` |
| `Upload` | 拖拽 / 点选，数量 / 大小 / beforeUpload / 5 状态 | `accept` `maxCount` `listType` `beforeUpload` `status` |
| `Calendar` | 紧凑 42 格、年视图、大月历；跨天事件条、区间高亮、事件点击与键盘导航；同目录 `CalendarAgenda` 提供窄屏议程 | `mode` `size` `disabledDate` `events` `range` `onEventClick` `maxEventLanes` |
| `Carousel` | slide / fade × 横纵方向，拖拽与自动播放；悬停 / 聚焦暂停 | `effect` `orientation` `draggable` `autoPlay` `loop` |
| `BackTop` | 默认右下角，icon / progress 外观；默认 portal 到 `body`，不会被带 `container-type` 的祖先困住 | `threshold` `position` `variant` `target` `container` |
| `ScrollArea` | 横 / 纵 / 双向细圆角滚动条，2 尺寸、边缘渐隐；高度默认随内容，`height` 固定、`maxHeight` 只封顶；内层无纵向位移时滚轮继续带动外层 | `orientation` `size` `fade` `height` `maxHeight` `contain` |
| `Table` | 3 尺寸、斑马纹 / 边框 / 吸顶 / 表体滚动、选中行铺底、选择 / 排序 / 展开；工具栏与内置搜索、自定义行过滤、服务端分页总数；窄屏横向滚动且不阻断外层滚轮 | `columns` `size` `striped` `bordered` `stickyHeader` `maxHeight` `rowSelection` `sortable` `expandable` `toolbar` `searchable` `filterRow` `pagination` |
| `Popover` | 锚定气泡，click / hover / focus、偏移 / 箭头 / 尺寸、窄屏视口回推；面板外壳可经 `bodyClassName` 换成宿主自有浮层规格（页眉下拉等），触发器 `bare` 外观交给宿主 | `trigger` `offset` `arrow` `size` `side` `align` `collisionPadding` `bodyClassName` `variant` |
| `Drawer` | 四向抽屉，overlay / push，4 尺寸预设 | `side` `mode` `size` `mask` `dragToClose` |
| `ThemeProvider` | 7 套配色、3 档圆角、表面样式包选择、令牌覆盖与多主题并联 | `tokens` `darkTokens` `palette` `design` `darkDesign` `shape` `surface` `stylePacks` `colorScheme` `scopes` `activeScope` |
| `StylePackProvider` | 统一注册 / 注销 / 注入 `StarStylePack`（含包自带的颜色、圆角、字体、阴影、CSS 与图标字形），只加载显式导入并注册的包，并挂载 `OrnamentDefs`；`inject` 可进一步收窄 CSS | `packs` `registry` `inject` |
| `CodeStyleProvider` | 代码样式包注册表与注入器，默认提供 12 套代码样式；可运行时增删并只注入指定包 | `packs` `registry` `inject` |
| `DatePicker` | date / month / year / range，键盘、禁用日、footer 槽位 | `mode` `size` `value` `format` `disabledDate` `footer` |
| `TimePicker` | 时 / 分 / 秒三列，步长、清空与可选无限滚动 | `format` `step` `size` `value` `clearable` `infiniteScroll` |
| `DateTimePicker` | 单面板同时选日期与时间，支持秒、分钟步长、无限滚动、禁用日与清空 | `value` `format` `minuteStep` `size` `disabledDate` `allowClear` `infiniteScroll` |
| `Form` | horizontal / vertical / inline，校验时机与 useForm | `form` `layout` `labelAlign` `labelWidth` `requiredMark` `validateTrigger` |
| `CodeBlock` | 5 语言、默认自动换行，`wrap={false}` 时横向滚动；`light / dark / auto` 主题、12 套代码样式包、行号 / 复制 / 高亮；`maxHeight={false}` 完全自动高度 | `code` `language` `theme` `codeStyle` `wrap` `lineNumbers` `highlight` `maxHeight` |
| `Cursor` | dot / ring / underline / crosshair × 3 尺寸，拖尾 | `variant` `size` `trail` `blendMode` |
| `Icon` | 32 个内置 SVG 字形、自定义图标包与材质字形覆盖；15 套材质各有一整套 32 枚专属字形 | `name` `pack` `size` `strokeWidth` `tone` `spin` `label` |
| `Time` | relative / absolute / calendar，live 刷新 | `value` `format` `live` `interval` `title` |
| `Background` | dot / grid / ray / gradient × 3 密度 × 3 渐隐 | `pattern` `density` `fade` |
| `Footer` | simple / columns / social，链接 / 列 / 社交槽位；`href` 只放行安全协议，`javascript:` 会降级成按钮 | `variant` `divider` `links` `columns` `social` |
| `AppShell` | header / sidebar / content / footer 四槽位应用框架，左右侧栏、吸顶与内容宽度 | `header` `sidebar` `footer` `sidebarPlacement` `sidebarWidth` `headerHeight` `contentWidth` |
| `PageHeader` | 路径 / 眉题 / 标题 / 说明 / 操作区 / 元信息统一排版，可吸顶或居中 | `title` `headingLevel` `breadcrumbs` `description` `actions` `meta` `size` `sticky` |
| `Stack` | 一维 flex 堆叠，方向 / 间距 / 对齐 / 分布 / 换行与语义元素 | `direction` `gap` `align` `justify` `wrap` `as` |
| `Grid` | 固定列数或 auto-fit 最小列宽，支持密集回填与语义容器 | `columns` `minColumnWidth` `gap` `align` `dense` `as` |
| `AspectRatio` | 宽高比、圆角、高度约束与裁切开关 | `ratio` `radius` `maxHeight` `minHeight` `clip` |
| `Toolbar` | 横向滚动 / 换行 / 纵向操作列，3 尺寸 × 3 外观 | `orientation` `size` `variant` `sticky` `wrap` `scrollable` |
| `Stat` | 指标值、前后缀、趋势语义、图标、说明与加载骨架 | `label` `value` `prefix` `suffix` `trend` `trendTone` `tone` `loading` |
| `Chart` | Recharts 图表族：折线 / 面积 / 柱状 / 饼环 / 雷达，共用数据与系列 API | `data` `series` `variant` `xKey` `stacked` `horizontal` `donut` `valueFormatter` |
| `Sortable` | 受控 / 非受控拖动排序，横向布局、容器拖动边界、禁用项、新条目对齐与完整键盘移动 | `items` `value` `defaultValue` `onValueChange` `orientation` `dragBoundary` `disabled` `handle` `renderItem` |
| `SortableBoard` | 跨列拖动看板，列内重排、跨列移动、投放高亮、空列投放、响应式列宽、移动限制与键盘操作 | `columns` `value` `defaultValue` `onValueChange` `canMove` `columnWidth` `showCount` `highlightDropTarget` `renderItem` `empty` |
| `SortableTree` | 多层级拖动排序，跨层级投放、层级白名单、抓取点对齐、连续自动滚动与键盘浏览 | `items` `value` `draggableLevels` `canDrag` `maxDepth` `canDrop` `indent` `dragThreshold` `autoScroll` `previewWidth` `onDrop` `renderDragPreview` |
| `SplitPane` | 左右 / 上下可调分栏，指针拖动 rAF 合并、方向键、Shift 加速、可配分隔条与双击复位；同目录 `SplitPaneMobile` 提供窄屏标签切换 | `value` `defaultValue` `onResizeStart` `onValueChange` `onResizeEnd` `orientation` `min` `max` `dividerSize` `showHandle` `keyboardResizable` |
| `ContextMenu` | 右键 / 长按 / 键盘 / 点击触发，另支持 `mode="global"` 监听全文档（`shouldOpen` 决定是否接管），portal 视口夹取、方向键循环、危险项与焦点归还；`renderHeader` 顶栏插槽、`itemClassName` / `separatorClassName` 可覆盖配色与分隔线样式 | `items` `mode` `trigger` `open` `onOpenChange` `onSelect` `closeOnSelect` `closeOnEscape` `closeOnOutsideClick` `restoreFocus` `longPress` `longPressDelay` `offset` `boundaryPadding` `renderItem` `renderHeader` `itemClassName` `separatorClassName` `shouldOpen` |
| `ConfirmDialog` | 受控确认弹窗 + Promise 式 `useConfirm`，危险语气、图标、加载态与补充内容槽位 | `open` `onOpenChange` `title` `description` `icon` `confirmText` `cancelText` `tone` `loading` `onConfirm` |
| `FormDialog` | 固定头尾、正文滚动的表单弹窗，默认取消 / 提交脚注、加载态与 ⌘/Ctrl+Enter 提交 | `open` `onOpenChange` `title` `description` `onSubmit` `submitText` `cancelText` `loading` `submitShortcut` `tone` `size` |
| `FormSection` | 长表单的标题 / 说明 / 操作区分段，plain / card 外观与轻量入场动画 | `title` `description` `extra` `variant` `animated` |
| `Command` | 输入过滤、分组、方向键移动与 Enter 选择；`CommandDialog` 覆盖 Ctrl+K 场景 | `items` `query` `onQueryChange` `onSelect` `filter` `shouldFilter` `renderItem` `loading` |
| `Anchor` | 递归目录 + 滚动高亮，点击按 offset 平滑跳转 | `items` `activeId` `onActiveChange` `offset` `indent` `observe` `scrollContainer` `renderItem` |
| `RouteProgress` | 受控细进度条：延迟淡入、生长到 90%、结束补满并淡出；纯指示、不进读屏 | `active` `delay` `height` `position` `tone` `speed` `zIndex` |
| `QRCode` | 二维码四态展示，尺寸固定不塌高；编码与下载留在宿主 | `src` `status` `size` `value` `label` `fallback` `onRetry` `frame` `radius` |
| `SharePoster` / `SharePosterDownload` | 4:5 等比预览 + 三态；下载为整宽深色按钮，非 ready 时禁用但不跳版，也可单独放进面板右栏 | `src` `status` `aspect` `maxHeight` `fileName` `href` `onDownload` `downloadLabel` `showDownload` `renderingText` `retry` `label` |
| `SharePanel` | 无遮罩分享弹层：桌面居中双栏（左海报 / 右内容）、窄屏贴底；链接行点击复制、渠道整宽品牌色按钮 | `open` `onOpenChange` `title` `description` `link` `onCopy` `linkLabel` `copiedLabel` `channels` `channelsLabel` `poster` `extra` `footer` `size` `closeOnEscape` `restoreFocus` |
| `ChatList` / `ChatMessage` | 消息气泡与列表：角色对齐、流式光标、错误重试与条件吸底 | `role` `status` `avatar` `name` `time` `actions` `onRetry` `size` / `autoScroll` `maxHeight` `empty` `loading` `busy` |
| `CommentList` | 扁平楼中楼：子孙按 rootId 平铺回根卡，含待审标记与加载更多 | `items` `renderAuthor` `renderActions` `loading` `empty` `hasMore` `loadingMore` `onLoadMore` `size` |
| `MusicPlayer` | 五种样式（default / compact / vinyl / card / pill）的音乐播放器：悬浮胶囊可展开 / 收起并带三点动效与播放光环，曲目切换与播放列表展开有过渡动效；封面回退、进度与音量滑条支持指针与键盘、循环 / 随机、真实 `<audio>` 或按 `duration` 模拟推进 | `tracks` `variant` `size` `index` `playing` `progress` `volume` `muted` `loop` `shuffle` `playlistOpen` `showPlaylist` `expanded` `animated` |
| `IconButton` | 只放图标的按钮：30 / 38 / 44 三档、方形或正圆，`label` 自动写进 `aria-label` 与默认提示，右上角可挂角标 | `icon` `label` `size` `shape` `tooltip` `tooltipSide` `badge` |
| `Alert` | 行内提示条：5 种语气、左侧色条 + 低饱和小底、动作区、可关闭与通栏模式 | `tone` `title` `description` `icon` `action` `closable` `banner` `showBar` |
| `Segmented` | 分段控件：radiogroup 语义、方向键循环选中、禁用项跳过、选中块滑动与等分模式；`wrap` 多行网格完整展示长标签 | `options` `value` `defaultValue` `onValueChange` `size` `block` `wrap` `animated` |
| `Steps` | 横向 / 纵向步骤条：`aria-current`、完成与出错态、只放行已到达步骤的点击 | `items` `current` `status` `direction` `size` `clickable` `onChange` |
| `DotPattern` | SVG pattern 平铺点阵：间距 / 半径 / 位移 / 色调可调，支持渐隐与呼吸光晕 | `width` `height` `cx` `cy` `cr` `x` `y` `glow` `fade` `tone` |
| `Lens` | 圆形放大镜：指针跟随、键盘方向键移动、固定镜片与倍数 / 尺寸可调 | `zoomFactor` `lensSize` `isStatic` `position` `defaultPosition` `disabled` `onActiveChange` |
| `DescriptionList` | `dl` / `dt` / `dd` 语义键值表：1–3 列、横纵版式、分隔线与跨列 | `items` `columns` `layout` `bordered` `size` `tabular` |
| `Timeline` | 时间轴：时间列可放左右、语气节点、进行中呼吸点与反转排列 | `items` `timePosition` `size` `pending` `reverse` |
| `LoadingOverlay` | 加载遮罩：覆盖父容器 / 全屏 / 内联三种形态，延迟出现与最短可见时长，可调遮罩透明度、背景模糊与阻塞 | `loading` `variant` `label` `description` `spinner` `opacity` `blur` `blocking` `delay` `minDuration` `animated` `role` |
| `PageLoader` | 顶部加载进度条：假进度自动推进或受控 `progress`，完成后补到 100% 再淡出 | `loading` `progress` `height` `tone` `fixed` `finishDuration` `hideDelay` `animated` |
| `PageTransition` | 页面切换过渡：fade / slide / scale / reveal，按 `pageKey` 访问历史推断前进后退方向 | `pageKey` `variant` `direction` `duration` `animated` `onEntered` `onExited` |
| `SwapTransition` | 同位置内容切换过渡：fade / blur / scale / flip / slide，按 `value` 变化触发 | `value` `variant` `duration` `animated` |
| `ThemeToggle` | 亮暗切换按钮：icon / switch / flip / eclipse / reveal / three 六种样式，支持点击处圆形揭幕 | `theme` `defaultTheme` `onThemeChange` `variant` `size` `reveal` `animated` `label` |

## A5 对齐口径

当前共 **101 个组件**。A5 指 **API、状态、行为、槽位、密度** 五维与参考库齐平，不是视觉复刻；颜色、字体、圆角与阴影继续只走 `--star-*` 令牌。

| 维度 | 本轮落地 |
|---|---|
| API | props 名称、类型、默认值与参考源码逐字段对照；开发预览自动从每个组件 TSX 的 `*Props` 提取类型、必填、默认值与说明 |
| 状态 | default / hover / active / focus / disabled / loading / invalid / selected / indeterminate / readOnly 各有独立视觉与 `data-*` |
| 行为 | Enter / Space / 方向键 / Esc、点外关闭、受控 + 非受控、多选 / 搜索、焦点归还、`aria-*` |
| 槽位 | `icon` / `prefix` / `suffix` / `header` / `footer` / `extra` / 自定义 `render` 可替换 |
| 密度 | 3 档尺寸 + 统一间距阶梯；展示型组件按需补 `xl`，不为了凑档位加无语义枚举 |

**不做清单**：不复制参考库的 hex / 字体 / 圆角 / 阴影；不引入 Radix / Base UI / Prism / 图标库 / 日期组件库（日期只加 `dayjs`）；不做虚拟化列表、自由画布与 schema 校验。

## 动效

动效分两层：**弹簧与挂载/卸载动画交给 `motion`**，颜色、阴影、渐变这类便宜的变化仍走 CSS 过渡。`motion` 是包依赖，`npm install` 会自动带上，使用时不需要额外配置。

- 弹簧参数集中在 `src/lib/motion.ts`：交互级 `SPRING_SNAPPY`、容器级 `SPRING_SOFT`、浮层级 `SPRING_POP`，退场只用短曲线（`EASE_IN_FAST`）避免「弹回去」；数值按阻尼比 ζ = `damping / (2·√(stiffness·mass))` 校准——按压档 ζ ≈ 1（不回弹），布局与浮层留一点回弹（ζ ≈ 0.87 / bounce 0.16）；
- **弹层分层**：`<dialog>` 只当全屏容器、**自身不做动画**；动画只落在遮罩与内部面板上，且只有 `translate` / `opacity`——不用整页 `scale`（文字逐帧重采样）、不用 `filter` / `backdrop-filter`（每帧重栅格化）；
- **遮罩只压暗**：不做模糊、不做渐变、不做页面位移，避免任何会逐帧重算的效果；
- **只动合成属性**：面板与遮罩的动画只有 `transform` / `opacity`，`Stagger` 默认不挂 `filter`（`blur=0` 时不写变量），保证 60fps；
- **退场必须明显比进场短**：面板进场约 256ms、气泡 / 提示约 230ms（弹簧），退场只用 **80ms** 短曲线，且不做反向位移（反向位移会让元素「缩回去」，显黏），退场期间同时断开指针事件；`Accordion` 收起、`SpotlightCard` 聚光离场、`Checkbox` 取消勾选、`Tooltip` 消失同样各走更短的 fast / instant 档；
- 减弱动效不是「全部关掉」：弹簧退回 `REDUCED_FADE`（只淡入淡出），按钮按压改用亮度变化，循环动画（`Marquee` / `ShimmerText` / `Skeleton`）直接停；
- `Marquee` 滚出视口自动暂停，回到视口接着走；
- CSS 过渡全部带 `data-star-motion`，`base.css` 聚合的 `base/foundation.css` 在 `prefers-reduced-motion: reduce` 下统一压到 1ms；motion 组件统一走 `useReducedMotion()`，命中时关掉手势与弹簧；组件与样式包的稳定钩子契约见 `docs/hooks.md`；
- JS 动画（`NumberTicker`、`HoldToConfirm`）先调 `prefersReducedMotion()`，要求减弱动效时直接跳到终态；
- `ShineBorder` 的边框环与内层底色可单独定制：`--star-shine-color`、`--star-shine-width`、`--star-shine-radius`、`--star-shine-bg`（内层透明时传 `transparent`，叠在图片或渐变上）；
- 时长分四档：`--star-duration-instant` / `-fast` / `--star-duration` / `-slow`；
- 缓动三档：进场 `--star-ease-out`、退场 `--star-ease-in`、颜色与描边 `--star-ease-standard`；`--star-ease` 保留为进场的别名。过冲一律交给弹簧或关键帧，不再提供 CSS 弹性曲线（`--star-ease-spring` 已移除）。

交互形态参考 Spectrum UI（Animated / Loading / Hold 这类状态化组件），微交互细节参考 bencho.dev（复制反馈、加载占位、长按确认）。拖动排序复用现有 `motion` 的 `Reorder`，图表坐标与 tooltip 交给 `recharts`，均不复制第三方组件源码。

### 动画开关

带动画的组件统一支持 `animated`，默认 `true`；传 `false` 就关掉：

| 组件 | `animated={false}` 的行为 |
|---|---|
| `Dialog` | 面板与遮罩直接出现 / 消失，立即 `close()` |
| `Popover` | 不播入场退场，收起后立刻卸载 |
| `ToastProvider` | 提示不滑入，直接出现 / 移除 |
| `Tabs` | 不渲染滑动指示条，选中项直接换底色 |
| `BlurFade` | 不做过渡，直接显示 |
| `TiltCard` / `Magnetic` | 指针移动不再产生位移或倾斜 |
| `SpotlightCard` | 不渲染聚光层，退化为普通卡片 |
| `ShineBorder` | 光带静止，变成静态渐变边框 |
| `Skeleton` | 不播流光，静态色块 |
| `NumberTicker` | 直接显示目标值，不做插值 |
| `Marquee` | 不滚动，内容静态排开 |
| `Stagger` | 子元素直接显示，不做错峰 |
| `ShimmerText` | 不扫光，退化为普通文字 |
| `Badge` | 不播入场 |
| `NotificationBadge` | 不播弹跳 |
| `SuccessCheck` | 不描边，直接显示完整对勾 |

## 主题与样式自定义

颜色、圆角、字体、阴影与动效都只走 `--star-*` 变量，换样式不需要改组件：

1. **预设**：`ThemeProvider palette="teal | indigo | amber | rose | forest | ocean | graphite"`，每套同时调整主色与中性表面；
2. **全局覆盖**：直接改 `tokens.css` 或在宿主 CSS 里覆盖同名变量；
3. **局部覆盖**：用 `ThemeProvider tokens` / `darkTokens` 在子树根节点覆盖，亮暗各一份。
4. **形状预设**：`shape="default | sharp | soft"` 套用样式包里的圆角梯度；
5. **表面样式包**：`StylePackProvider` 统一管理 `StarStylePack`，内置 `plain / sketch / tech / pixel / brutal / neumorphic / organic / vintage / geometric / comic / cel / clay / notion / liquid-glass / macos` 共 15 套；每个包可自带 `design` / `darkDesign` 令牌、CSS 与 `transition` 替换动画偏好，并用 `tone` 声明 `both / light / dark` 明暗支持（`tech` / `macos` 为暗色专用，`vintage` / `geometric` / `comic` / `cel` / `clay` 为亮色专用）；用 `defineStylePack` 新增、`useStylePacks` 运行时增删，再由 `surface` 选择；`transitionSurface` / `useSurfaceTransition` 负责整页材质替换，具体关键帧由材质包的 `transition.css` 定义，`data-star-surface-*` 钩子供材质包扩展；`Ornament` 提供 15 种可换肤 SVG 装饰，`StylePackProvider` 自动挂载液态玻璃滤镜定义层；
6. **设计令牌**：`design` 覆盖 `radius` / `fonts` / `shadows` / `motion`，`vars` 可写任意 `--star-*` 变量；数字在圆角按 px、动效按 ms 处理。
7. **代码样式包**：`CodeStyleProvider` 管理 `CodeStylePack`，内置 `midnight / paper / terminal / sketch / github-dark / github-light / nord / dracula / solarized-dark / solarized-light / monokai / rose-pine`；用 `defineCodeStylePack` 注册自定义包，再由 `CodeBlock codeStyle="<id>"` 指定。`theme="auto"` 跟随宿主 `.dark` / `data-theme` 与系统偏好。`codeStyle` 也可传映射对象，按材质主题或亮暗自动选包，优先级为 **材质主题 > 当前亮暗 > 主题默认**。代码块默认自动换行，需要横向滚动时传 `wrap={false}`。

自定义材质包的创建、注册、引用与独立发布流程见 [`docs/theming.md` § 自定义材质包](docs/theming.md#自定义材质包)。

```tsx
<CodeBlock
  code={source}
  theme="auto"
  codeStyle={{
    light: "github-light",
    dark: "github-dark",
    surface: { sketch: "sketch", tech: "terminal", pixel: "monokai" },
  }}
/>
```

最近的 `data-star-surface`（或根节点）命中 `surface` 映射时优先使用它；未命中的材质回落到 `light` / `dark`；两者都没有时使用主题默认 `paper` / `midnight`。实际生效来源可通过 `data-code-style-source`（`explicit` / `surface` / `light` / `dark` / `theme`）与 `data-code-surface` 观察。

```tsx
import { StylePackProvider, ThemeProvider } from "@heikeson/starui";

<StylePackProvider>
  <ThemeProvider palette="indigo">
    <App />
  </ThemeProvider>
</StylePackProvider>;

<ThemeProvider
  palette="indigo"
  tokens={{ primary: "#7c3aed", "primary-hover": "#6d28d9", "primary-fg": "#ffffff" }}
  darkTokens={{ primary: "#c4b5fd" }}
  colorScheme="dark"
>
  <App />
</ThemeProvider>;
```

`STAR_COLOR_TOKENS` 导出全部可覆盖的令牌名（`bg` / `surface` / `fg` / `primary` / `danger` / `success` / `warning` / `ring` 等）。因为只写变量不改类名，作用域内的所有 starui 组件都会跟着变色；`colorScheme="dark"` 会在包装节点上加 `.dark`，暗色令牌挂在 `.dark` 作用域上。
`STAR_PALETTES` 导出全部内置配色名；同一作用域里 `tokens` 的同名变量优先于 `palette`，方便先选基线再局部微调。

```tsx
import { sketchStylePack, StylePackProvider, ThemeProvider } from "@heikeson/starui";

<StylePackProvider packs={[sketchStylePack]}>
  <ThemeProvider
    shape="soft"
    surface="sketch"
    design={{ radius: { md: 12 }, fonts: { sans: '"Your Sans", sans-serif' } }}
  >
    <App />
  </ThemeProvider>
</StylePackProvider>;
```

## 在 blog-heikeson2026 中消费

blog 是 Next 16 + React 19 + Tailwind v4，已经在用 `@heikeson/md-engine/styles.css`，接入方式一致：

```bash
npm i @heikeson/starui
# 或 pnpm add / yarn add / bun add @heikeson/starui
```

`app/globals.css` 里紧跟 `@import "tailwindcss"` 之后加两行：

```css
@import "@heikeson/starui/styles.css";
@source "../node_modules/@heikeson/starui/dist";
```

然后按需引入：

```tsx
import { BlurFade, SpotlightCard, TiltCard } from "@heikeson/starui";
```

要点：

- 带状态的组件（`Tabs`、`Dialog`、`Popover`、`TiltCard`、`BlurFade` 等）自带 `"use client"`，App Router 里直接用；
- 令牌是 `--star-*`，与 blog 的 `--blkes-*` 互不覆盖；想统一观感就在 `styles/theme.css` 里做映射；
- 动效统一走 `prefers-reduced-motion`，与 blog 的 `styles/motion.css` 不冲突；
- 使用 `styles.css` 时 `@source` 那行不能省：Tailwind v4 只扫项目文件，不扫 `node_modules`；
  改用 `styles.standalone.css` 的项目则不需要这一行。

## 本地预览

仓库自带组件预览站：左侧是 101 个组件的分组目录，`#overview` 提供使用方式与契约说明，
组件页同时展示组件介绍、功能概览、真实 demo、自动生成的 API 表与源码。

```bash
npm install
npm run dev        # http://localhost:5173
```

需要交付一份不依赖服务端的静态站：

```powershell
npm run preview:build   # 输出到 preview/dist
npm run preview:serve   # 本地检查静态产物
```

静态包使用 hash 路由，API、源码和组件目录都会写进产物，不需要服务端重写。
首次接入可打开预览站的 `#guide`：安装、样式入口二选一、按需引入、主题与样式包都在同一页。
入口、钩子与样式包的稳定边界见 [公开契约](docs/contracts.md) 与 [组件钩子](docs/hooks.md)。

### 给 AI 的技能

预览站根目录直接提供 `/skill.md`。把链接和一句需求一起交给 AI 即可：

```text
帮我用 StarUI 写一个带保存反馈的表单页面。
请先阅读 https://your-preview-host/skill.md，按里面的组件、样式入口和令牌约定实现。
```

把示例地址换成实际部署的预览站域名；仓库内对应文件是 `playground/public/skill.md`。

仓库内还有一份 `.agents/skills/starui-component-dev/SKILL.md`，只用于修改这个仓库本身。

页面能力：

- 左侧按「基础 / 框架 / 容器 / 界面 / 数据 / 交互 / 表单 / 反馈 / 动效 / 布局 / 浮层 / 分享 / 互动 / 导航 / 主题」分组导航，`/` 聚焦搜索框、`Esc` 清空；
- 主区一次只显示一个组件：页面头部 + 点阵预览舞台 + API / 源码检查区 + 前后翻阅，`#button` 这类锚点即当前组件，浏览器前进后退跟着走；
- 顶栏提供 GitHub 仓库入口，并可切换 7 套预设 / 自定义主色、亮暗主题与预览视口（320 / 768 / 1024 / 全宽）；亮暗与配色切换使用径向揭幕，减弱动效时直接更新。
- 顶栏支持中 / EN 切换：界面、101 个组件 Demo 文案、API 字段说明与材质包名称说明随语言切换，选择会持久化到 `localStorage`；组件目录下的 `api.i18n.json` 负责英文 API 说明，不会进入库产物。
- 首页「组件概览」介绍按需入口、令牌、可访问性与组件目录；组件页会从真实 Props 自动归纳功能概览。
- 静态构建保留组件目录、源码、API 与主题切换，不需要服务端路由；API 表在窄屏改为逐项卡片，
  不要求横向拖动。

`playground/**` 只服务于开发预览：组件与样式包由 `scripts/library-entries.ts` 自动生成多入口构建表，`package.json` 的 `files` 不含 `playground`，所以它不会进库产物、也不会进 npm 包。只想监听库构建时用 `npm run dev:lib`。

## 目录结构

```
starui/
├─ src/
│  ├─ components/          # 每个组件一个目录：实现 + 出口 + 测试
│  ├─ hooks/               # 跨组件复用逻辑
│  ├─ lib/                 # cn 等纯函数
│  ├─ styles/              # tokens.css / base.css 聚合入口 / base/*.css
│  └─ index.ts             # 库入口
├─ playground/             # 开发预览页（不进产物）
│  ├─ demos/               # 每个组件一个 demo
│  └─ components/          # 预览页自身的 UI：概览 / 侧栏 / 详情 / 主题 / 视口
├─ scripts/
│  ├─ copy-styles.mjs      # 构建后合并样式产物
│  ├─ library-entries.ts   # 从公开 barrel 生成组件与样式包入口
│  ├─ verify-package.mjs   # 构建后校验子路径、类型与样式产物
│  └─ run-vitest.mjs       # 测试启动封装
├─ docs/                   # 使用与主题文档
├─ .github/workflows/      # CI 与发布
├─ vite.config.ts          # playground 的 dev server
├─ tsup.config.ts
├─ vitest.config.ts
└─ eslint.config.mjs
```

## 脚本

| 命令 | 作用 |
|---|---|
| `npm run dev` | 起 Vite 预览页（`playground/`，5173 端口） |
| `npm run dev:lib` | tsup 监听构建，只看产物时用 |
| `npm run build` | 产物 + 类型声明 + styles.css + styles.standalone.css |
| `npm run preview:build` | 静态构建预览站到 `preview/dist` |
| `npm run preview:serve` | 本地服务静态预览产物（4173 端口） |
| `npm run typecheck` | `tsc --noEmit`（含 playground） |
| `npm run lint` | ESLint 扁平配置 |
| `npm run test` | Vitest（jsdom） |
| `npm run verify` | 类型 + lint + 测试 + 构建，提交前跑这个 |

## 设计约定

1. **不重置宿主**：不写 `body`、不给 `*` 加样式，所有规则限定在 `.star-ui-root` 或组件自身。
2. **颜色只走变量**：组件里不出现字面色值，全部 `var(--star-*)`，换主题只改 `tokens.css`。
3. **动效可关**：所有过渡带 `data-star-motion`，`prefers-reduced-motion: reduce` 下统一压到 1ms。
4. **可访问性优先**：键盘可达、`aria-*` 完整、遮罩与弹层交给原生元素。
5. **运行时克制**：只依赖 `motion`（弹簧、挂载动画与排序手势）、`recharts`（图表坐标与提示）、`dayjs`（日期解析）+ `clsx` / `tailwind-merge` / `cva`，不引 Radix、Base UI 等底座，也不引 GSAP / Three。

## 实现来源与许可

本库代码为原创实现，`LICENSE` 是**纯 MIT**，不含 Commons Clause 等附加限制：可商用、可修改、可再分发。

**建议优先使用原项目**：本包是自用实现，组件数量、文档与维护强度都远不及下列项目。需要完整能力时请直接用原仓库：

| 原项目 | 许可 | 仓库 / 站点 |
|---|---|---|
| Spectrum UI | Apache-2.0 | [arihantcodes/spectrum-ui](https://github.com/arihantcodes/spectrum-ui) · [ui.spectrumhq.in](https://ui.spectrumhq.in) |
| Magic UI | MIT | [magicuidesign/magicui](https://github.com/magicuidesign/magicui) · [magicui.design](https://magicui.design) |
| Animate UI | MIT + Commons Clause | [animate-ui/animate-ui](https://github.com/animate-ui/animate-ui) · [animate-ui.com](https://animate-ui.com) |
| React Bits | MIT + Commons Clause | [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits) · [reactbits.dev](https://www.reactbits.dev) |
| shadcn/ui | MIT | [shadcn-ui/ui](https://github.com/shadcn-ui/ui) · [ui.shadcn.com](https://ui.shadcn.com) |

- **未移植第三方源码**：`src/` 内没有 vendored 的组件文件，也没有从其他组件库拷来的代码；运行时只显式依赖 `motion` / `dayjs` 等基础库，不引 `gsap` / `three` / `ogl` / `@radix-ui` / `@base-ui`。
- **只参考交互形态**：组件形态参考 Spectrum UI（Animated / Loading / Hold 这类状态化组件）与 bencho.dev（复制反馈、加载占位、长按确认）；Magic UI 与 animate-ui 是下游消费方已在用的库，本库只按效果自行用 CSS 变量、指针事件、`requestAnimationFrame` 与 `motion` 弹簧实现，未复制其源码。
- **明确不取的两类**：React Bits 与 Animate UI 采用 MIT + Commons Clause，条款禁止把组件移植进另一个对外发布的库，因此既不安装它的包，也不搬它的源码；需要同类效果时按形态重写。
- **运行时依赖许可**：`motion`（MIT）、`recharts`（MIT）、`dayjs`（MIT）、`clsx`（MIT）、`tailwind-merge`（MIT）、`class-variance-authority`（Apache-2.0）；构建与测试工具只在 devDependencies，不进 npm 产物。

## 移动端

- **容器自适应**：`Timeline` / `Steps` / `Tabs` / `PageHeader` / `AppShell` 用容器查询按组件自身宽度重排，预览画布的 320px 与真实手机共用同一套版式；时间轴把时间移到内容上方，横向步骤转纵向，纵向 Tabs 折回顶部标签栏，页头操作区落到标题下方，AppShell 侧栏可折成横向导航条；
- **命中区**：`Switch` 用伪元素把可点区域上下各扩 8px（外观尺寸不变）；`Dialog` 关闭按钮与 `Tabs` 选项在窄屏放大到 40px；
- **触摸替代右键 / 悬停**：`ContextMenu` 默认支持长按打开（位移超过 10px 自动取消并让位给滚动），`longPress={false}` 可关闭；`Tooltip` 在 `trigger="hover"` 下按下即显示，松手后保留 `touchHold` 再淡出。
- **iOS 输入缩放**：`Input` / `Textarea` 在窄屏用 16px 字号，避免聚焦时整页被放大；
- **安全区**：`Toast` 与 `Dialog` 抽屉的底部内边距带 `env(safe-area-inset-bottom)`，全面屏的 home indicator 不会盖住内容；
- **标签栏**：窄屏占满宽度并横向滚动，隐藏滚动条、滚动惯性不外溢；
- **弹层**：`Dialog` 窄屏贴底成抽屉并从下方滑入，同样可以下拉收起；`Drawer` 四向滑入，底部抽屉让开安全区，上下用手柄、左右用内侧 12px 拖拽带（拖过 96px 或甩动即关闭，未过阈值回弹）；`Popover` 宽度取 `min(18rem, 100vw − 1.5rem)`，并会按 `collisionPadding` 自动回推到视口内；
- **不越界**：`Image` 的显式宽高在窄容器里以 `max-width: 100%` 收住；`Switch` 命中区只向上/下扩展，不再把窄容器撑出 8px 横向滚动；
- **同目录替代组件**：常规组件直接按容器宽度重排；确实塞不进 320px 的复杂组件在原目录提供替代实现——大月历用 `CalendarAgenda` 按日期纵向列事件，分栏用 `SplitPaneMobile` 以顶部标签切换完整宽度面板。替代组件与主组件同目录、同包导出，并在同一预览页按容器宽度切换展示，不另起一套 `MobileXxx` 包；后续出现新的不可适配组件时沿用这一约定。
- **点击反馈**：库内可交互元素关闭 Android 的蓝色点击高亮，统一走自己的按压反馈。

## 已知限制

- `Accordion` 关闭后内容仍保留在 DOM（为了高度过渡），里面不要放必填表单控件。
- `HoldToConfirm` 在触屏上手指移出按钮即取消，需要文案配合说明。
- `Tooltip` 由 CSS 驱动；触屏按下会短暂显示并在松手后保留 `touchHold`，但它仍不能替代可访问名称。
- `Dialog` 依赖原生 `<dialog>`，不支持 IE 与旧版 Safari。
- 粒子、复杂物理场景尚未覆盖；现有动效只使用 `motion` 与 CSS，不引入额外动画库。
- 预览页的 API 表由源码自动生成，但仍是只读检查器，不提供实时 props 编辑。
- 组件特有的叠色、半透明遮罩与自定义样式包组合仍需按实际页面单独验收对比度。

## 文档

- [包内文档索引](docs/README.md)
- [快速开始](docs/getting-started.md)
- [公开契约](docs/contracts.md)
- [主题与令牌](docs/theming.md)
- [组件钩子契约](docs/hooks.md)
- [组件文档示例：Button](docs/components/button.md)
- [消费者技能：预览站 /skill.md](playground/public/skill.md)
- [仓库 Skill](.agents/skills/starui-component-dev/SKILL.md)
- [贡献指南](CONTRIBUTING.md)
- [变更记录](CHANGELOG.md)
- [GitHub 仓库](https://github.com/heikeson/starui) · [问题反馈](https://github.com/heikeson/starui/issues)

npm 包会包含 `README.md`、`README.en.md`、`CHANGELOG.md`、`LICENSE` 与 `docs/` 下的使用、契约、钩子、主题与弃用文档；预览站、测试与需求草稿不随包发布。

### 只在本地发

```bash
npm run verify
npm publish --access public   # 本地发布不带 provenance，也不会建 Release
```


## 许可证

MIT，全文见 [LICENSE](LICENSE)。实现来源与第三方依赖许可见[实现来源与许可](#实现来源与许可)。
