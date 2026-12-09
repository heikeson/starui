# 贡献指南

starui 是**自用包**：只服务作者自有项目（`blog-heikeson2026` 等），不承诺公开支持，也不追求替代任何通用组件库。

## 参考项目与来源边界

下列项目是本库的形态来源。需要完整组件清单、官方文档与长期维护，请直接用原项目：

| 原项目 | 许可 | 本库的用法 | 仓库 / 站点 |
|---|---|---|---|
| Spectrum UI | Apache-2.0 | 组件清单与状态化交互形态 | [arihantcodes/spectrum-ui](https://github.com/arihantcodes/spectrum-ui) · [ui.spectrumhq.in](https://ui.spectrumhq.in) |
| Magic UI | MIT | 动效组件形态（blur-fade / shine-border 等） | [magicuidesign/magicui](https://github.com/magicuidesign/magicui) · [magicui.design](https://magicui.design) |
| Animate UI | MIT + Commons Clause | 只看效果，不复制源码 | [animate-ui/animate-ui](https://github.com/animate-ui/animate-ui) · [animate-ui.com](https://animate-ui.com) |
| React Bits | MIT + Commons Clause | 只看效果，不复制源码 | [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits) · [reactbits.dev](https://www.reactbits.dev) |
| shadcn/ui | MIT | registry 格式、`cn()` 等约定 | [shadcn-ui/ui](https://github.com/shadcn-ui/ui) · [ui.shadcn.com](https://ui.shadcn.com) |
| bencho.dev | — | 微交互细节参考 | [bencho.dev](https://bencho.dev) |

提交组件时必须守住四条：

1. **独立实现**：按形态自行实现，可用仓库已有的 `motion` / `recharts` / `dayjs` 与原生事件；不新增 GSAP / Three / Radix / Base UI。
2. **不 vendored**：不把第三方组件文件贴进 `src/`，也不改写其源码后混入；需要同类效果就按形态重写。
3. **不碰 Commons Clause 的源码**：React Bits 与 Animate UI 禁止把组件移植进另一个对外发布的库，只能读效果。
4. **标注出处**：实现若参考了某项目，在文件头注释里写「形态参考：<项目名>」；没参考就不写。

## 环境

- Node.js ≥ 20.11（仓库按 24.x 验证）
- npm ≥ 10

```bash
npm install
npm run verify    # typecheck + lint + test + build，提交前必跑
```

仓库只维护 `package-lock.json`，日常开发用 npm。仓库自己不用 pnpm / yarn 安装依赖：
换包管理器会生成第二份锁文件，容易让 `verify` 在不同机器上跑出不同结果。

## 目录约定

一个组件 = 一个目录，固定三个文件：

```
src/components/<name>/
├─ <name>.tsx        # 实现，文件头必须有中文注释与说明
├─ <name>.test.tsx   # 至少覆盖默认渲染 / 主要交互
└─ index.ts          # 只做导出，不写逻辑
```

新增组件后，必须在 `src/components/index.ts` 里补导出，否则使用方拿不到。
构建入口与预览 API 都会从这份公开 barrel 自动生成，不需要手工维护 83 条子路径。

涉及包入口时还要跑：

```bash
npm test -- src/components/package-contract.test.ts
npm run build   # 会额外执行 scripts/verify-package.mjs
```

组件子路径只提供 ESM；根入口保留 CJS。不要为了新增子路径复制一份 CJS 公共代码。

样式产物有两个入口：`styles.css` 给 Tailwind v4 宿主，`styles.standalone.css` 由
`scripts/build-standalone-css.mjs` 预编译工具类，供没有 Tailwind 的宿主安装即用。
后者不含 Preflight，只补 `--tw-border-style`、`border: 0 solid` 等组件必需项；
改组件类名后要重新构建，`scripts/verify-package.mjs` 会校验产物。

## 实现规范

1. **样式只走令牌**：颜色、圆角、阴影一律 `var(--star-*)`，不写字面色值。
2. **透明转发**：`...props` 放最后，`className` 用 `cn()` 合并，保证使用方能覆盖。
3. **状态用 `useControllableState`**：受控与非受控只写一套分支，导出 `xxx` + `defaultXxx` + `onXxxChange`。
4. **交互态可关**：带过渡的元素加 `data-star-motion`；`prefers-reduced-motion` 下由 `base/foundation.css` 统一压平。
5. **键盘可达**：不是原生按钮 / 链接的可点击元素，必须补 `role`、`tabIndex`、`onKeyDown`。
6. **不动宿主**：组件源码不写 `body`、`html`、`*` 选择器；不往 `styles.css` 加全局 reset。
   独立入口的最小兼容层只允许出现在 `scripts/build-standalone-css.mjs`。
7. **运行时克制**：现有运行时为 `motion` + `recharts` + `dayjs` + `clsx` / `tailwind-merge` / `cva`；再加依赖需要单独说明理由，能用一个 CSS 变量或一个弹簧预设解决的不加包。

完整公开边界见 `docs/contracts.md`，滚动与样式钩子见 `docs/hooks.md`。

## 测试

- 用 `@testing-library/react` + `user-event`，断言语义（`getByRole`），不查 class。
- jsdom 缺 `dialog.showModal`，已在 `vitest.setup.ts` 补齐，不要在每个测试里重复 mock。
- 新增交互必须至少有一个键盘或受控模式的用例。

## 提交

```
feat(button): 增加 loading 态
fix(tabs): 方向键在禁用项上不再停住
docs(theming): 补充状态色对比度说明
```

类型：`feat` / `fix` / `docs` / `refactor` / `test` / `chore`。

## 版本与发布

1. 更新 `CHANGELOG.md`（倒序，最新在上）。
2. `npm version patch|minor|major`（会同步打 tag）。
3. `git push --follow-tags`，CI 的 release 工作流负责 `npm publish`。

破坏性变更必须走 `major`，并在 CHANGELOG 里写清迁移方式。
