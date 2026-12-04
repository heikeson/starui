# StarUI

React 19 + Tailwind CSS v4 的组件库。令牌驱动、无全局重置、不绑定任意路由或状态库。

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
| `Input` | 单行输入，支持校验态 | `invalid` |
| `Badge` | 6 种语义徽标 | `variant` |
| `Card` | 容器 + Header/Title/Description/Content/Footer | — |
| `Switch` | `role="switch"`，受控 / 非受控 | `checked` `onCheckedChange` |
| `Tabs` | 方向键切换，选中指示条滑动，面板用 `hidden` 保留状态 | `value` `defaultValue` `animated` |
| `Dialog` | 原生 `<dialog>` + `showModal`，Esc 自动关闭 | `open` `title` |
| `Toast` | Provider + `useToast()`，portal 渲染 | `position` |
| `Skeleton` | 三种形态占位，流光扫过 | `shape` `animated` |
| `Spinner` | 转圈，可传无障碍文案 | `size` `label` |
| `Separator` | 横 / 纵分隔线 | `orientation` |
| `Avatar` | 图片失败自动降级首字 | `src` `alt` `size` |
| `Progress` | 带 `aria-valuenow` 的进度条 | `value` `max` |
| `Tooltip` | CSS 驱动的轻量提示 | `content` `side` |
| `Accordion` | 高度 0fr → 1fr 过渡，单开 / 多开 | `type` `defaultValue` |
| `NumberTicker` | rAF 缓出的数字滚动 | `value` `decimals` `duration` |
| `HoldToConfirm` | 按住 1.2s 走满环形进度才触发 | `onConfirm` `duration` |
| `CopyButton` | 复制三态切换 + 自动复原 | `text` `resetAfter` |
| `LoadingButton` | 加载时宽度不跳的按钮 | `loading` `loadingLabel` |
| `TiltCard` | 3D 倾斜 + 跟随指针的高光 | `maxTilt` `scale` `glare` |
| `SpotlightCard` | 指针聚光卡片 | `color` `radius` |
| `BlurFade` | 进入视口后模糊淡入 | `delay` `offset` `once` |
| `ShineBorder` | 沿边缘旋转的流光边框 | `color` `duration` `borderWidth` |
| `Magnetic` | 把子元素吸向指针 | `strength` |
| `Checkbox` | 原生 input，支持半选与校验态 | `indeterminate` `invalid` |
| `Textarea` | 多行输入，可自动撑高 | `autoResize` `invalid` |
| `Label` | 表单标签 | `htmlFor` |
| `Breadcrumb` | 路径导航，当前页带 `aria-current` | — |
| `Popover` | 锚定气泡，Esc / 外部点击关闭 | `side` `align` `animated` |
| `ThemeProvider` | 子树内覆盖 `--star-*` 令牌 | `tokens` `darkTokens` `colorScheme` |

## 动效

动效优先，但不引入 Motion / framer-motion 这类运行时：能 CSS 就 CSS，需要逐帧才用 `requestAnimationFrame`。

- CSS 过渡全部带 `data-star-motion`，`base.css` 在 `prefers-reduced-motion: reduce` 下统一压到 1ms；
- JS 动画（`NumberTicker`、`HoldToConfirm`）先调 `prefersReducedMotion()`，要求减弱动效时直接跳到终态；
- 时长分四档：`--star-duration-instant` / `-fast` / `--star-duration` / `-slow`；
- 缓动分四档：进场 `--star-ease-out`、退场 `--star-ease-in`、回弹 `--star-ease-spring`、颜色与描边 `--star-ease-standard`（`--star-ease` 保留为进场的别名）。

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

- 左侧按「基础 / 表单 / 反馈 / 布局 / 浮层」分组导航，`/` 聚焦搜索框，`#button` 这类锚点可直链；
- 每个组件一张卡片：真实预览 + demo 源码 + 一键复制；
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
│  └─ components/          # 预览页自身的 UI：侧栏 / 卡片 / 主题 / 视口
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
5. **零运行时依赖**：只依赖 `clsx` / `tailwind-merge` / `cva`，不引 Radix、Base UI 等底座。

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

> 包名是 scoped 的 `@heikeson/starui`：无 scope 的 `starui` 会被 npm 以「与 `star-ui` 过于相似」拒绝。`package.json` 的 `repository` 与仓库地址必须一致，否则后续开启 provenance 时校验不过。

## 许可证

MIT
