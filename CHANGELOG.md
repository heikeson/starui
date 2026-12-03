# 变更记录

格式遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [语义化版本](https://semver.org/lang/zh-CN/)。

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
