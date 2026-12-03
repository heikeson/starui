# 变更记录

格式遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [语义化版本](https://semver.org/lang/zh-CN/)。

## [0.2.1] - 2026-12-04

包名从 `@starui/react` 改为无 scope 的 `starui`，并把 npm 发布与 GitHub Release 拆成两个 job。安装与引用要跟着改，组件 API 不变。

### 变更 Changed

- **包名**：`@starui/react` → `starui`，安装为 `npm i starui`；`import … from "starui"`、样式入口 `starui/styles.css`、Tailwind 的 `@source` 路径同步替换，预览页与全部文档示例一并更新。
- **发布流程**：`release.yml` 拆成 `publish`（`npm run verify` + `npm publish`）与 `release`（按 CHANGELOG 建 GitHub Release）两个 job；`release` 用 `needs` + `if: always()`，npm 失败不再挡住 Release，正文会带一行状态提示。
- **发布鉴权**：去掉 `npm publish --provenance`，私有仓库无法生成 provenance；仓库转公开后可加回（同时恢复 `id-token: write`）。
- **包元数据**：`package.json` 补 `repository` / `homepage` / `bugs`，指向 `github.com/heikeson/starui`。

### 升级与使用 Upgrading & Usage

- **数据库**：无。组件库不含数据库与服务端结构。
- **配置**：无新增环境变量。使用方需要改依赖名与引用：`npm i starui`、`import { Button } from "starui"`、`@import "starui/styles.css"`，Tailwind `@source` 指向 `node_modules/starui/dist`。
- **镜像**：无容器镜像。npm 包公开发布（`publishConfig.access: public`），`npm i starui@0.2.1`。
- **回滚**：`0.2.0` 未发布到 npm，没有可锁回的线上版本；需要回退时用 git 回到 `v0.2.0` 并按 `@starui/react` 的包名发布自建版本。
- 需求文档：[组件库与开发预览需求](docs/requirements/组件库与开发预览需求.md)。

### 完整变更 Full Changelog

**Full Changelog**: [v0.2.0...v0.2.1](../../compare/v0.2.0...v0.2.1)

## [0.2.0] - 2026-12-04

新增 5 个动效组件，组件数来到 19 个；动效只用 CSS 与 `requestAnimationFrame`，不引入 Motion 运行时。升级需要重新安装依赖，无需迁移数据。

### 新增 Added

- **动效组件**：
  - `Accordion`：`grid-template-rows: 0fr → 1fr` 过渡，支持单开与多开，触发器与内容区带完整 aria 关联。
  - `NumberTicker`：`requestAnimationFrame` 三次缓出插值，支持前后缀、小数位与地区格式化。
  - `HoldToConfirm`：按住 1.2s 走满环形进度才触发，松手或移出即回弹，指针与键盘都可操作。
  - `CopyButton`：成功、失败三态切换，1.6s 后自动复原，宽度用 `min-w` 固定。
  - `LoadingButton`：加载时原文案透明占位、转圈叠加，按钮宽度不跳。
- **动效令牌**：新增 `--star-duration-fast`（120ms）与 `--star-duration-slow`（320ms），配合既有的 `--star-duration`、`--star-ease` 统一节奏。
- **工具**：新增 `prefersReducedMotion()`；JS 动画据此判断系统偏好，要求减弱动效时直接跳到终态。
- **开发预览**：新增「动效」分组与 5 个 demo，卡片按顺序错峰入场。

### 变更 Changed

- **预览页**：组件计数与空态文案改为按 registry 长度取值，不再写死 14。
- **测试环境**：`vitest.setup.ts` 补 `matchMedia` 与 `requestAnimationFrame` 桩，rAF 驱动的组件在 jsdom 里能完整跑帧。

### 修复 Fixed

- **`DialogClose` 上下错位**：原行为是组件内置 `mt-2` 与 `self-end`，和 `Button` 并排时会错开 8px；现在只负责自身外观，间距与对齐交给使用方。

### 升级与使用 Upgrading & Usage

- **数据库**：无。组件库不含数据库与服务端结构，也没有需要迁移的数据。
- **配置**：无新增环境变量。想调整动效节奏可覆盖 `--star-duration-fast`（默认 120ms）与 `--star-duration-slow`（默认 320ms），不覆盖即用默认值。
- **镜像**：无容器镜像。从 npm 安装 0.2.0 后重启开发服务器即可，仓库内验证跑 `npm run verify`。
- **回滚**：把 `starui` 锁回 `0.1.1`，并删掉 `Accordion`、`NumberTicker`、`HoldToConfirm`、`CopyButton`、`LoadingButton` 的引用；无数据迁移。
- 需求文档：[组件库与开发预览需求](docs/requirements/组件库与开发预览需求.md)（决策 4、批次 B 进度）。

### 完整变更 Full Changelog

**Full Changelog**: [v0.1.1...v0.2.0](../../compare/v0.1.1...v0.2.0)

## [0.1.1] - 2026-12-04

新增 Vite 开发预览页，14 个组件可以边改边看；同时修掉首次安装依赖后暴露的三处错误，`npm run verify` 现在能从零跑通。本版只影响仓库内的开发流程，npm 产物结构与样式入口保持不变。

### 新增 Added

- **开发预览**：新增 `playground/`（Vite + React Fast Refresh），14 个组件各配一份 demo，含分组导航、搜索（`/` 聚焦）、亮暗切换、320 / 768 / 1024 / 全宽视口、源码展示与一键复制、`#button` 式锚点直链。
- **依赖**：新增 devDependencies `vite`、`@vitejs/plugin-react`、`@tailwindcss/vite`、`@types/node`。
- **配置**：新增 `vite.config.ts`（react + Tailwind 插件、`starui → src/index.ts` 别名、5173 端口）；`tsconfig.json` 的 `include` 纳入 `playground`。

### 变更 Changed

- **脚本分工**：`npm run dev` 改为启动 Vite 预览页，库监听另设 `npm run dev:lib`（`tsup --watch`），「看效果」与「看产物」分开。
- **测试启动**：`npm test` / `npm run test:watch` 改由 `scripts/run-vitest.mjs` 拉起，仓库位于 Windows 目录联接（junction）路径下时先切到真实路径，避免 Vitest 把 `setupFiles` 解析成两条路径而加载失败。
- **ESLint**：为 `scripts/**/*.mjs` 声明 Node 全局对象（`console` / `process` / `Buffer`）。

### 修复 Fixed

- **`Tooltip` 类型错误**：原 `TooltipProps` 与原生 `content` 属性冲突，`tsc` 报 TS2430；改为 `Omit<HTMLAttributes<HTMLSpanElement>, "content">`。
- **测试互相污染**：原 `vitest.setup.ts` 没有清理 DOM，同一文件内多个用例能看到对方渲染的节点，8 个用例报「Found multiple elements」；补 `afterEach(cleanup)` 后恢复。
- **`npm run build` 崩溃**：原 `copy-styles.mjs` 写成 `await readFile(...).trim()`，优先级错误导致 `trim is not a function`；加括号后正常生成 `dist/styles.css`。

### 升级与使用 Upgrading & Usage

- **数据库**：无。组件库不含数据库与服务端结构。
- **配置**：无新增环境变量。仓库内开发脚本有变：`npm run dev` 改为起 Vite 预览页，库监听改用 `npm run dev:lib`；拉取后按锁文件 `npm ci` 装依赖。
- **镜像**：无容器镜像。本版不改 npm 产物与样式入口，`starui/styles.css` 的引入方式与 0.1.0 一致。
- **回滚**：把 `dev` 脚本恢复为 `tsup --watch`，删掉 `playground/` 与 `vite.config.ts` 即可；无数据迁移。
- 需求文档：[组件库与开发预览需求](docs/requirements/组件库与开发预览需求.md)。

### 完整变更 Full Changelog

**Full Changelog**: [v0.1.0...v0.1.1](../../compare/v0.1.0...v0.1.1)

## [0.1.0] - 2026-12-03

首个骨架版本：14 个组件、令牌体系、构建链与 CI 就位，尚未发布到 npm。

### 新增 Added

- **构建链**：tsup（ESM + CJS + `.d.ts`）、样式产物合并脚本、ESLint 扁平配置、Vitest + RTL。
- **设计令牌**：`tokens.css` 提供亮暗两套 `--star-*` 变量，附 Tailwind v4 `@theme inline` 映射。
- **基础样式**：`base.css` 只做最小集，不重置宿主。
- **工具**：`cn()`（clsx + tailwind-merge）、`useControllableState()`。
- **组件**：`Button`、`Input`、`Badge`、`Card`、`Switch`、`Tabs`、`Dialog`、`Toast`、`Skeleton`、`Spinner`、`Separator`、`Avatar`、`Progress`、`Tooltip`。
- **文档**：README、快速开始、主题令牌、Button 组件页、贡献指南。
- **CI**：`ci.yml`（typecheck / lint / test / build）、`release.yml`（tag 触发 npm publish + GitHub Release）。

### 升级与使用 Upgrading & Usage

- **数据库**：无。组件库不含数据库与服务端结构。
- **配置**：无新增环境变量。使用方需在全局 CSS 里 `@import "starui/styles.css"`，并让 Tailwind 的 `@source` 扫到库产物。
- **镜像**：无容器镜像。本版未对外发布，产物为 npm 包的 `dist`。
- **回滚**：本版是首个版本，没有可回滚的上一版；移除依赖即可。
- 需求文档：[组件库与开发预览需求](docs/requirements/组件库与开发预览需求.md)（0.1.0 时尚未建档，后续补充）。

### 完整变更 Full Changelog

**Full Changelog**: 首个版本，无上一版本可对比（仓库自 [6bcb64c](../../commit/6bcb64c) 起）。

---
