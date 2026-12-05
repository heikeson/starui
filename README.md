# StarUI

React 19 + Tailwind CSS v4 的组件库。令牌驱动、无全局重置、不绑定任意路由或状态库。

- **定位**：**自用**组件包，只服务作者自有项目（如 `blog-heikeson2026`），不追求替代任何通用组件库；要完整清单、官方文档与长期支持，请直接用[原项目](#实现来源与许可)。
- **当前版本**：`0.4.0`（发布到 npm：`@heikeson/starui`）
- **运行要求**：React ≥ 18.2、Tailwind CSS ≥ 4（可选，不装 Tailwind 时组件样式会缺失）
- **产物体积**：`dist` 内只有一份 ESM + 一份 CJS + 类型声明 + 一份 `styles.css`

## 安装

```bash
npm install @heikeson/starui
# 若项目未装 Tailwind v4
npm install -D tailwindcss @tailwindcss/postcss
```

## 接入

在全局 CSS 里引入令牌，并让 Tailwind 扫描库产物（否则打包时会摇掉库内用到的工具类）：

```css
@import "tailwindcss";
@import "@heikeson/starui/styles.css";

/* 路径相对于当前 CSS 文件 */
@source "../node_modules/@heikeson/starui/dist";
```

然后在组件里直接用：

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

## 组件

| 组件 | 说明 | 关键 props |
|---|---|---|
| `Button` | 5 种变体、4 种尺寸、加载态 | `variant` `size` `loading` |
| `Input` | 单行输入：3 档尺寸、前后缀、清除按钮、校验态 | `size` `prefix` `suffix` `clearable` `invalid` |
| `Badge` | 6 种语义徽标 | `variant` |
| `Tag` | 4 外观（solid/outlined/dashed/soft）× 3 尺寸（24/32/40）× 13 色板，1.5px 描边 | `size` `variant` `color` `closable` `onClick` `disabled` |
| `Image` | 加载淡入、失败占位，可选灯箱预览 | `src` `alt` `preview` `fit` |
| `Title` | 小字 + 主标题 + 说明，可选细线 | `title` `eyebrow` `description` `as` |
| `Card` | 容器 + Header/Title/Description/Content/Footer | — |
| `Switch` | `role="switch"`，受控 / 非受控 | `checked` `onCheckedChange` |
| `Tabs` | 方向键切换，选中指示条滑动，面板用 `hidden` 保留状态 | `value` `defaultValue` `animated` |
| `Dialog` | 原生 `<dialog>` + `showModal`；固定标题栏与底部操作区、正文滚动，窄屏贴底成抽屉并可下拉收起 | `open` `title` `footer` `showClose` |
| `Toast` | Provider + `useToast()`，portal 渲染 | `position` |
| `Skeleton` | 三种形态占位，流光扫过 | `shape` `animated` |
| `EmptyState` | 虚线圆 + 居中排版，图标与操作可自定义 | `title` `description` `action` `compact` |
| `Countdown` | 每秒刷新的倒计时，等宽数字 | `to` `showDays` `onEnd` |
| `Spinner` | 转圈，可传无障碍文案 | `size` `label` |
| `Separator` | 横 / 纵分隔线 | `orientation` |
| `Avatar` | 预设 32/40/48 或任意像素（字号按 0.4 比例）；图片 → icon → 图标 children → 文字，文字超宽等比缩小；`Avatar.Group` 用 cloneElement 下发尺寸并折叠 `+N` | `src` `alt` `size` `shape` `icon` `gap` `onError` / `maxCount` `maxStyle` `gap` |
| `Progress` | 带 `aria-valuenow` 的进度条 | `value` `max` |
| `NotificationBadge` | 未读角标：`99+`、圆点、`showZero`、四角附件定位、外描边 | `count` `max` `dot` `showZero` `position` `ring` |
| `SuccessCheck` | 圆圈淡入 + 勾选描边 | `size` `tone` `animated` |
| `Tooltip` | CSS 驱动的轻量提示 | `content` `side` |
| `Accordion` | 高度 0fr → 1fr 过渡，单开 / 多开 | `type` `defaultValue` |
| `NumberTicker` | rAF 缓出的数字滚动 | `value` `decimals` `duration` |
| `HoldToConfirm` | 按住 1.2s 走满环形进度才触发 | `onConfirm` `duration` |
| `CopyButton` | 复制三态切换 + 自动复原 | `text` `resetAfter` |
| `LoadingButton` | 加载时宽度不跳的按钮 | `loading` `loadingLabel` |
| `TiltCard` | 3D 倾斜 + 跟随指针的高光 | `maxTilt` `scale` `glare` |
| `SpotlightCard` | 指针聚光卡片 | `color` `radius` |
| `BlurFade` | 进入视口后模糊淡入 | `delay` `offset` `once` |
| `ShineBorder` | 沿边缘旋转的流光边框，边框常驻底色 | `color` `duration` `borderWidth` `radius` |
| `Magnetic` | 把子元素吸向指针 | `strength` |
| `Marquee` | 首尾相接的滚动条，悬停暂停 | `duration` `reverse` `vertical` |
| `Stagger` | 子元素按序淡入上移，可选模糊 | `step` `delay` `offset` `blur` |
| `ShimmerText` | 渐变按文字裁切的流光 | `duration` `highlight` `animated` |
| `Typewriter` | 逐字打出，多段轮流播放 | `text` `speed` `loop` `cursor` |
| `Checkbox` | 原生 input，支持半选与校验态 | `indeterminate` `invalid` |
| `RadioGroup` | 原生 radio 互斥选择，可横排 | `value` `onValueChange` `orientation` |
| `Rate` | 悬停预览的星级评分 | `value` `max` `readOnly` `size` |
| `Textarea` | 多行输入，可自动撑高 | `autoResize` `invalid` |
| `Label` | 表单标签 | `htmlFor` |
| `Breadcrumb` | 路径导航，当前页带 `aria-current` | — |
| `Pagination` | 首尾常驻 + 两侧留位；可选每页条数选择与跳页输入 | `total` `pageSize` `showPageSize` `showJumper` |
| `Select` | combobox + listbox，键盘可选，点外部收起 | `options` `value` `onValueChange` `size` |
| `Upload` | 拖拽 / 点选文件，按大小上限过滤并列出 | `accept` `multiple` `maxSize` `onFiles` |
| `Calendar` | 周一起始、固定 42 格月历 | `value` `onSelect` `month` |
| `Carousel` | 弹簧换页，悬停暂停 | `autoPlay` `interval` `loop` `showDots` |
| `BackTop` | 滚动超阈值浮出，点击平滑回顶 | `threshold` `target` |
| `ScrollArea` | 细圆角滚动条，惯性留在容器内 | `orientation` `maxHeight` |
| `Table` | 虚线分行 + hover 整行，可选客户端分页 | `columns` `dataSource` `pagination` |
| `Popover` | 锚定气泡，Esc / 外部点击关闭 | `side` `align` `animated` |
| `Drawer` | 四向抽屉，遮罩可关，`overlay` 覆盖或 `push` 挤压布局，四向都能拖拽收起 | `side` `mode` `mask` `size` `dragToClose` |
| `ThemeProvider` | 子树内覆盖 `--star-*` 令牌 | `tokens` `darkTokens` `colorScheme` |

## 动效

动效分两层：**弹簧与挂载/卸载动画交给 `motion`**，颜色、阴影、渐变这类便宜的变化仍走 CSS 过渡。`motion` 是包依赖，`npm install` 会自动带上，使用时不需要额外配置。

- 弹簧参数集中在 `src/lib/motion.ts`：交互级 `SPRING_SNAPPY`、容器级 `SPRING_SOFT`、浮层级 `SPRING_POP`，退场只用短曲线（`EASE_IN_FAST`）避免「弹回去」；数值按阻尼比 ζ = `damping / (2·√(stiffness·mass))` 校准——按压档 ζ ≈ 1（不回弹），布局与浮层留一点回弹（ζ ≈ 0.87 / bounce 0.16）；
- **弹层分层**：`<dialog>` 只当全屏容器、**自身不做动画**；动画只落在遮罩与内部面板上，且只有 `translate` / `opacity`——不用整页 `scale`（文字逐帧重采样）、不用 `filter` / `backdrop-filter`（每帧重栅格化）；
- **遮罩只压暗**：不做模糊、不做渐变、不做页面位移，避免任何会逐帧重算的效果；
- **只动合成属性**：面板与遮罩的动画只有 `transform` / `opacity`，`Stagger` 默认不挂 `filter`（`blur=0` 时不写变量），保证 60fps；
- **退场必须明显比进场短**：面板进场约 256ms、气泡 / 提示约 230ms（弹簧），退场只用 **80ms** 短曲线，且不做反向位移（反向位移会让元素「缩回去」，显黏），退场期间同时断开指针事件；`Accordion` 收起、`SpotlightCard` 聚光离场、`Checkbox` 取消勾选、`Tooltip` 消失同样各走更短的 fast / instant 档；
- 减弱动效不是「全部关掉」：弹簧退回 `REDUCED_FADE`（只淡入淡出），按钮按压改用亮度变化，循环动画（`Marquee` / `ShimmerText` / `Skeleton`）直接停；
- `Marquee` 滚出视口自动暂停，回到视口接着走；
- CSS 过渡全部带 `data-star-motion`，`base.css` 在 `prefers-reduced-motion: reduce` 下统一压到 1ms；motion 组件统一走 `useReducedMotion()`，命中时关掉手势与弹簧；
- JS 动画（`NumberTicker`、`HoldToConfirm`）先调 `prefersReducedMotion()`，要求减弱动效时直接跳到终态；
- `ShineBorder` 的边框环与内层底色可单独定制：`--star-shine-color`、`--star-shine-width`、`--star-shine-radius`、`--star-shine-bg`（内层透明时传 `transparent`，叠在图片或渐变上）；
- 时长分四档：`--star-duration-instant` / `-fast` / `--star-duration` / `-slow`；
- 缓动三档：进场 `--star-ease-out`、退场 `--star-ease-in`、颜色与描边 `--star-ease-standard`；`--star-ease` 保留为进场的别名。过冲一律交给弹簧或关键帧，不再提供 CSS 弹性曲线（`--star-ease-spring` 已移除）。

交互形态参考 Spectrum UI（Animated / Loading / Hold 这类状态化组件），微交互细节参考 bencho.dev（复制反馈、加载占位、长按确认）。拖拽、物理弹性这类需要手势与弹簧动画的组件，等基础层稳定后再评估是否引入动画库。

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
| `NotificationBadge` | 不播弹跳 |
| `SuccessCheck` | 不描边，直接显示完整对勾 |

## 配色自定义

颜色只走 `--star-*` 变量，所以换色有两种方式：

1. **全局**：直接改 `tokens.css` 或在宿主 CSS 里覆盖同名变量；
2. **局部**：用 `ThemeProvider` 在子树根节点覆盖，亮暗各一份。

```tsx
import { ThemeProvider } from "@heikeson/starui";

<ThemeProvider
  tokens={{ primary: "#7c3aed", "primary-hover": "#6d28d9", "primary-fg": "#ffffff" }}
  darkTokens={{ primary: "#c4b5fd" }}
  colorScheme="dark"
>
  <App />
</ThemeProvider>;
```

`STAR_COLOR_TOKENS` 导出全部可覆盖的令牌名（`bg` / `surface` / `fg` / `primary` / `danger` / `success` / `warning` / `ring` 等）。因为只写变量不改类名，作用域内的所有 starui 组件都会跟着变色；`colorScheme="dark"` 会在包装节点上加 `.dark`，暗色令牌挂在 `.dark` 作用域上。

## 在 blog-heikeson2026 中消费

blog 是 Next 16 + React 19 + Tailwind v4，已经在用 `@heikeson/md-engine/styles.css`，接入方式一致：

```bash
npm i @heikeson/starui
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
- `@source` 那行不能省：Tailwind v4 只扫项目文件，不扫 `node_modules`。

## 本地预览

仓库自带一个 Vite 预览页，直接渲染 `src` 源码，改组件或令牌即时热更新，不需要另起项目：

```bash
npm install
npm run dev        # http://localhost:5173
```

页面能力：

- 左侧按「基础 / 表单 / 反馈 / 动效 / 布局 / 浮层 / 主题」分组导航，`/` 聚焦搜索框、`Esc` 清空；
- 主区一次只显示一个组件：标题与说明 + 点阵预览舞台 + 可折叠源码 + 前后翻阅，`#button` 这类锚点即当前组件，浏览器前进后退跟着走；
- 顶栏切换亮暗主题（写 `html.dark`）与预览视口（320 / 768 / 1024 / 全宽），只改 `max-width`，不缩放。

`playground/**` 只服务于开发预览：`tsup` 的入口只有 `src/index.ts`，`package.json` 的 `files` 不含 `playground`，所以它不会进库产物、也不会进 npm 包。只想监听库构建时用 `npm run dev:lib`。

## 目录结构

```
starui/
├─ src/
│  ├─ components/          # 每个组件一个目录：实现 + 出口 + 测试
│  ├─ hooks/               # 跨组件复用逻辑
│  ├─ lib/                 # cn 等纯函数
│  ├─ styles/              # tokens.css / base.css
│  └─ index.ts             # 库入口
├─ playground/             # 开发预览页（不进产物）
│  ├─ demos/               # 每个组件一个 demo
│  └─ components/          # 预览页自身的 UI：侧栏 / 详情 / 主题 / 视口
├─ scripts/
│  ├─ copy-styles.mjs      # 构建后合并样式产物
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
| `npm run build` | 产物 + 类型声明 + styles.css |
| `npm run typecheck` | `tsc --noEmit`（含 playground） |
| `npm run lint` | ESLint 扁平配置 |
| `npm run test` | Vitest（jsdom） |
| `npm run verify` | 类型 + lint + 测试 + 构建，提交前跑这个 |

## 设计约定

1. **不重置宿主**：不写 `body`、不给 `*` 加样式，所有规则限定在 `.star-ui-root` 或组件自身。
2. **颜色只走变量**：组件里不出现字面色值，全部 `var(--star-*)`，换主题只改 `tokens.css`。
3. **动效可关**：所有过渡带 `data-star-motion`，`prefers-reduced-motion: reduce` 下统一压到 1ms。
4. **可访问性优先**：键盘可达、`aria-*` 完整、遮罩与弹层交给原生元素。
5. **运行时克制**：只依赖 `motion`（弹簧与挂载动画）+ `clsx` / `tailwind-merge` / `cva`，不引 Radix、Base UI 等底座，也不引 GSAP / Three。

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

- **未移植第三方源码**：`src/` 内没有 vendored 的组件文件，也没有从其他组件库拷来的代码；仓库内检索不到 `motion` / `framer-motion` / `gsap` / `three` / `ogl` / `@radix-ui` / `@base-ui` 的导入或依赖。
- **只参考交互形态**：组件形态参考 Spectrum UI（Animated / Loading / Hold 这类状态化组件）与 bencho.dev（复制反馈、加载占位、长按确认）；Magic UI 与 animate-ui 是下游消费方已在用的库，本库只按效果自行用 CSS 变量、指针事件与 `requestAnimationFrame` 实现，未复制其源码。
- **明确不取的两类**：React Bits 与 Animate UI 采用 MIT + Commons Clause，条款禁止把组件移植进另一个对外发布的库，因此既不安装它的包，也不搬它的源码；需要同类效果时按形态重写。
- **运行时依赖许可**：`motion`（MIT）、`clsx`（MIT）、`tailwind-merge`（MIT）、`class-variance-authority`（Apache-2.0）；构建与测试工具只在 devDependencies，不进 npm 产物。

## 移动端

- **命中区**：`Switch` 用伪元素把可点区域上下各扩 8px（外观尺寸不变）；`Dialog` 关闭按钮与 `Tabs` 选项在窄屏放大到 40px；
- **iOS 输入缩放**：`Input` / `Textarea` 在窄屏用 16px 字号，避免聚焦时整页被放大；
- **安全区**：`Toast` 与 `Dialog` 抽屉的底部内边距带 `env(safe-area-inset-bottom)`，全面屏的 home indicator 不会盖住内容；
- **标签栏**：窄屏占满宽度并横向滚动，隐藏滚动条、滚动惯性不外溢；
- **弹层**：`Dialog` 窄屏贴底成抽屉并从下方滑入，同样可以下拉收起；`Drawer` 四向滑入，底部抽屉让开安全区，上下用手柄、左右用内侧 12px 拖拽带（拖过 96px 或甩动即关闭，未过阈值回弹）；`Popover` 宽度取 `min(18rem, 100vw − 1.5rem)`，不会顶出视口；
- **点击反馈**：库内可交互元素关闭 Android 的蓝色点击高亮，统一走自己的按压反馈。

## 已知限制

- `Accordion` 关闭后内容仍保留在 DOM（为了高度过渡），里面不要放必填表单控件。
- `HoldToConfirm` 在触屏上手指移出按钮即取消，需要文案配合说明。
- `Tooltip` 由 CSS 驱动，触屏没有 hover，不能替代可访问名称。
- `Dialog` 依赖原生 `<dialog>`，不支持 IE 与旧版 Safari。
- 拖拽、弹性、粒子这类手势/物理动画尚未开始，也未引入动画库。
- 预览页只有 demo 与视口 / 主题切换，没有 props 面板。
- 暗色与状态色对比度未逐一实测。

## 文档

- [快速开始](docs/getting-started.md)
- [主题与令牌](docs/theming.md)
- [组件文档示例：Button](docs/components/button.md)
- [贡献指南](CONTRIBUTING.md)
- [变更记录](CHANGELOG.md)

## 发布

发布由 tag 触发，两件事分成两个 job：`publish` 跑 `npm run verify` + `npm publish --provenance`，`release` 从 `CHANGELOG.md` 切出本版段落建 GitHub Release。两者用 `needs` + `if: always()` 解耦，npm 失败不会挡住 Release，正文开头会带一行状态提示。

### 发一版

1. `package.json` → `version` 与 `CHANGELOG.md` 的版本段写进**同一笔**提交：`chore(release): 版本 x.y.z`
2. `git tag vx.y.z`，再分别推送 `main` 与该 tag（不推无关 tag）
3. 仓库 Secrets 配 `NPM_TOKEN`（npmjs → Access Tokens → Automation，绕过 2FA）
4. `--provenance` 要求源码仓库**公开**；仓库私有就先去掉 publish 步骤里的 `--provenance`

### 只在本地发

```bash
npm run verify
npm publish --access public   # 本地发布不带 provenance，也不会建 Release
```


## 许可证

MIT，全文见 [LICENSE](LICENSE)。实现来源与第三方依赖许可见[实现来源与许可](#实现来源与许可)。
