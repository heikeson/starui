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

一个组件 = 一个目录，包含三个代码文件与一份 API 语言包：

```
src/components/<name>/
├─ <name>.tsx        # 实现，文件头必须有中文注释与说明
├─ <name>.test.tsx   # 至少覆盖默认渲染 / 主要交互
├─ api.i18n.json     # 预览站 API 英文说明，不导出、不进库产物
└─ index.ts          # 只做导出，不写逻辑
```

`api.i18n.json` 按 `en -> Props 接口名 -> 字段名` 维护英文说明，由 `scripts/starui-api-plugin.ts` 合并进预览站 API 清单；不要从 `index.ts` 或 `src/components/index.ts` 导出它，也不要让组件代码 import 它。新增、改名或删除公开 Props 字段时同步更新该文件，`api-metadata.test.ts` 会校验中英文说明完整且英文不含中文。

新增组件后，必须在 `src/components/index.ts` 里补导出，否则使用方拿不到。
构建入口与预览 API 都会从这份公开 barrel 自动生成，不需要手工维护每个组件的子路径。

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

## 复用与预览约束

### 先找再建

1. **先检索再动手**：新增组件或功能前，先查 `src/components`、`src/lib`、`src/hooks`、`playground/components` 以及现有测试，确认没有可复用或可扩展的实现。
2. **禁止改名复制**：不允许把已有方法 / 组件换个名字再套一遍。能从现有 API 扩展的走扩展，能组合现有组件的走组合，能抽共享 primitive 的抽 primitive。
3. **抽象有门槛**：新抽象至少被两个真实调用点复用，或本身就是对外公开契约；只为「看起来整齐」的包装不算。

### Demo 必须由组件库实现

1. **页面即组件**：`playground/demos/**` 只能用 StarUI 公开导出的组件（`Button`、`Input`、`Card`、`Stack`、`Grid`、`Tag` 等）搭建布局、控件、卡片、表格、浮层和状态展示。
2. **禁止手写 UI**：demo 内不得用原生 `<button>` / `<input>` / `<select>` / `<textarea>` 或自制 div 结构重新画一套按钮、输入框、卡片等视觉组件。
3. **原生元素例外**：只有「被演示对象本身」或组件库不拥有的语义容器（如 `<pre>` / `<code>` / `<svg>` / `<canvas>`）可以直接写原生标签，其余一律走组件库入口。
4. **文案与包裹可以写**：示例文案、外层布局包裹、`className` 微调允许，但不得借此重做一套页面 UI。

## 测试

- 用 `@testing-library/react` + `user-event`，断言语义（`getByRole`），不查 class。
- jsdom 缺 `dialog.showModal`，已在 `vitest.setup.ts` 补齐，不要在每个测试里重复 mock。
- 新增交互必须至少有一个键盘或受控模式的用例。
- 可访问性冒烟用 `axe-core`（仅 devDependency）在 `src/components/a11y-smoke.test.tsx` 跑结构与 ARIA 检查；jsdom 无布局与 canvas，颜色对比类规则在该文件里关闭，不要把它当作视觉验收替代品。
- 颜色字面值由 `src/styles/tokens-color-literals.test.ts` 守住：组件与 `src/lib` 源码不写 hex / rgb() 字面色值，新增颜色走 `tokens.css` 的 `--star-*`。

## 提交

```
feat(button): 增加 loading 态
fix(tabs): 方向键在禁用项上不再停住
docs(theming): 补充状态色对比度说明
```

类型：`feat` / `fix` / `docs` / `refactor` / `test` / `chore`。

## 版本与发布

只在 `main` 上发版，一次发版是一笔 `chore(release)` 提交加一个 tag。

1. 质量门禁：`npm run verify`（typecheck + lint + test + build）全绿。
2. 对齐版本号：`package.json` 的 `version`（不带 `v`）、`package-lock.json` 顶层与 `packages[""].version`、`README.md` 的「当前版本」、git tag（带 `v`）四处一致。
3. 写 `CHANGELOG.md` 本版段（只在发版时写，倒序，最新在上）：六类变更 + `### 升级与使用 Upgrading & Usage` + `### 完整变更 Full Changelog`。
   「升级与使用」按组件库写四项，每项回答「使用方要不要动手」，没有影响的写「无」：**安装**（`npm i @heikeson/starui@x.y.z`、peer 依赖有无变动）、**样式**（CSS 入口是否需重新引入、令牌有无新增或改名）、**破坏性**（无则写「无」，有则按下方约定给「改前 → 改后」迁移示例）、**回滚**（锁回上一版本）。数据库、配置、镜像与本仓库无关，不写。
4. `git commit -m "chore(release): 版本 x.y.z"`。
5. 打签名附注 tag：`git tag -a vx.y.z -m "版本 x.y.z"`。
6. 推送按维护者指令分开执行：`git push origin main`、`git push origin vx.y.z`；不加 `--tags`，不改写已发布的 tag。推送 tag 后 release 工作流先跑 `npm run verify` 再 `npm publish --provenance`，随后从 CHANGELOG 抽版本段建 GitHub Release。

破坏性变更按 `docs/contracts.md` 第六节定版本位：`0.x` 阶段走 `minor`，`1.0.0` 起走 `major`；CHANGELOG 必须给出「改前 / 改后」迁移示例，计划移除的 API 先按 `docs/deprecations.md` 登记弃用。

破坏性版本发布后，对仍停留在旧范围的项目补一次 `npm deprecate`，把警告送到安装现场：

```bash
npm deprecate "@heikeson/starui@<0.9.0" "0.9.0 起 StylePackProvider 不再默认注册内置材质，升级方式见 CHANGELOG 的升级与使用"
```

- 断言范围只报旧版本，不用 `*` 或滚动范围，避免新版本也被盖警告。
- 文案一行写清「替代方案 + 升级目标 + 去哪看迁移方式」，不超过 120 字。
- 需要 npm 登录与出网；由维护者执行，范围与文案以当版 CHANGELOG 为准。
