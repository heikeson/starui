# 贡献指南

## 环境

- Node.js ≥ 20.11（仓库按 24.x 验证）
- npm ≥ 10

```bash
npm install
npm run verify    # typecheck + lint + test + build，提交前必跑
```

## 目录约定

一个组件 = 一个目录，固定三个文件：

```
src/components/<name>/
├─ <name>.tsx        # 实现，文件头必须有中文注释与说明
├─ <name>.test.tsx   # 至少覆盖默认渲染 / 主要交互
└─ index.ts          # 只做导出，不写逻辑
```

新增组件后，必须在 `src/components/index.ts` 里补导出，否则使用方拿不到。

## 实现规范

1. **样式只走令牌**：颜色、圆角、阴影一律 `var(--star-*)`，不写字面色值。
2. **透明转发**：`...props` 放最后，`className` 用 `cn()` 合并，保证使用方能覆盖。
3. **状态用 `useControllableState`**：受控与非受控只写一套分支，导出 `xxx` + `defaultXxx` + `onXxxChange`。
4. **交互态可关**：带过渡的元素加 `data-star-motion`；`prefers-reduced-motion` 下由 `base.css` 统一压平。
5. **键盘可达**：不是原生按钮 / 链接的可点击元素，必须补 `role`、`tabIndex`、`onKeyDown`。
6. **不动宿主**：不写 `body`、`html`、`*` 选择器；不引全局 reset。
7. **零新依赖**：新增运行时依赖需要在 PR 里说明理由，优先自己实现。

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
