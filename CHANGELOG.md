# 变更记录

格式遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [语义化版本](https://semver.org/lang/zh-CN/)。

## [0.2.0] - 2026-12-04

补上动效层：新增 5 个动画优先组件（形态对齐 Spectrum UI，微交互参考 bencho.dev），组件数来到 19 个。动效仍只用 CSS 与 `requestAnimationFrame`，不引入 Motion 运行时。

### 新增

- 组件：
  - `Accordion`：`grid-template-rows: 0fr → 1fr` 过渡，支持单开与多开，触发器/内容区带完整 aria 关联。
  - `NumberTicker`：`requestAnimationFrame` 三次缓出插值，支持前后缀、小数位、地区格式化。
  - `HoldToConfirm`：按住 1.2s 环形进度确认，松手/移出回弹，指针与键盘都能操作。
  - `CopyButton`：复制成功、失败三态切换，1.6s 后自动复原，宽度用 `min-w` 固定。
  - `LoadingButton`：加载时原文案透明占位、转圈叠加，按钮宽度不跳。
- 令牌：`--star-duration-fast`、`--star-duration-slow` 两档时长。
- 工具：`prefersReducedMotion()`，供 JS 动画判断系统偏好。
- 预览：新增「动效」分组与 5 个 demo；卡片入场按顺序错峰淡入。

### 变更

- 预览页的组件计数、空态文案改为按 registry 长度动态取值，不再写死 14。

### 修复

- 测试环境：`vitest.setup.ts` 补 `matchMedia` 与 `requestAnimationFrame` 桩，rAF 驱动的动效组件在 jsdom 里可以完整跑帧，长按确认的用例不再卡在第 0 帧。

### 已知边界

- `Accordion` 关闭后内容仍保留在 DOM（为了过渡），里面不要放必填表单控件。
- `HoldToConfirm` 在触屏上手指移出按钮即取消，需要文案配合说明。
- 拖拽、弹性、粒子这类手势/物理动画尚未开始，也未引入动画库。

## [0.1.1] - 2026-12-04

新增 Vite 开发预览页，14 个组件可以边改边看；同时修掉首次安装依赖后暴露的三处错误，`npm run verify` 现在能从零跑通。

### 新增

- 开发预览：新增 `playground/`（Vite + React Fast Refresh），14 个组件各配一份 demo，含分组导航、搜索（`/` 聚焦）、亮暗切换、320 / 768 / 1024 / 全宽视口、源码展示与一键复制、`#button` 式锚点直链。
- 依赖：新增 devDependencies `vite`、`@vitejs/plugin-react`、`@tailwindcss/vite`、`@types/node`。
- 配置：新增 `vite.config.ts`（react + Tailwind 插件、`@starui/react → src/index.ts` 别名、5173 端口）；`tsconfig.json` 的 `include` 纳入 `playground`。

### 变更

- 脚本：`npm run dev` 改为启动 Vite 预览页，库监听另设 `npm run dev:lib`（`tsup --watch`），「看效果」与「看产物」分开。
- 测试启动：`npm test` / `npm run test:watch` 改由 `scripts/run-vitest.mjs` 拉起，仓库位于 Windows 目录联接（junction）路径下时先切到真实路径，避免 Vitest 把 `setupFiles` 解析到两条路径而加载失败。
- ESLint：为 `scripts/**/*.mjs` 声明 Node 全局对象（`console` / `process` / `Buffer`）。

### 修复

- `Tooltip`：`TooltipProps` 改为 `Omit<HTMLAttributes<HTMLSpanElement>, "content">`，消除 `content` 与原生属性冲突导致的类型错误。
- 测试：`vitest.setup.ts` 补 `afterEach(cleanup)`，此前同一文件内多个用例互相看到对方渲染的节点，8 个用例报「Found multiple elements」。
- 构建：`scripts/copy-styles.mjs` 修正 `await readFile(...).trim()` 的运算优先级，`npm run build` 可正常生成 `dist/styles.css`。

### 已知边界

- `playground` 不参与 `tsup` 构建，也不在 `package.json` 的 `files` 内；`npm pack` 已确认包内不含该目录。
- 预览页只服务开发期，没有生产构建与部署流程。
- shadcn registry 与 MCP server 仍未开始，等 API 定型后再评估。

## [0.1.0] — 2026-12-03

首个骨架版本，未发布到 npm。

### 新增

- 构建链：tsup（ESM + CJS + `.d.ts`）、样式产物合并脚本、ESLint 扁平配置、Vitest + RTL。
- 设计令牌：`tokens.css` 提供亮暗两套 `--star-*` 变量，附 Tailwind v4 `@theme inline` 映射。
- 基础样式：`base.css` 只做最小集，不重置宿主。
- 工具：`cn()`（clsx + tailwind-merge）、`useControllableState()`。
- 组件：`Button`、`Input`、`Badge`、`Card`、`Switch`、`Tabs`、`Dialog`、`Toast`、`Skeleton`、`Spinner`、`Separator`、`Avatar`、`Progress`、`Tooltip`。
- 文档：README、快速开始、主题令牌、Button 组件页、贡献指南。
- CI：`ci.yml`（typecheck / lint / test / build）、`release.yml`（tag 触发 npm publish + GitHub Release）。

### 已知边界

- 未接入 Storybook，组件预览靠测试与文档。
- `Tooltip` 为 CSS 驱动，触屏无 hover，不能替代可访问名称。
- `Dialog` 依赖原生 `<dialog>`，不支持 IE 与旧版 Safari。
- 暗色与状态色对比度未逐一实测。
