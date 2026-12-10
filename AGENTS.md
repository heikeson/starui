# AGENTS.md

本文件是 agent 在本仓库工作时的入口约定。**不是**规范全文：规范以 `CONTRIBUTING.md`
与 `docs/` 为准，本文件只负责“先读什么、必须守什么”。

## 开始前必读

1. `CONTRIBUTING.md`：来源边界、目录约定、实现规范、复用与预览约束、提交与发布。
2. `.agents/skills/starui-component-dev/SKILL.md`：组件开发与预览验收流程。
3. 按任务补读：`docs/contracts.md`（公开边界）、`docs/hooks.md`（滚动与样式钩子）、
   `docs/theming.md`（令牌、配色与材质包）、`playground/public/skill.md`（对外组件索引）。

改 `playground/**` 或需要浏览器验收时，再读
`.agents/skills/starui-component-dev/references/playground-verification.md`。

## 硬约束

- **先找再建**：新增组件、prop 或 hook 前，先查 `src/components`、`src/lib`、`src/hooks`、
  `playground/components` 和现有测试；能扩展、能组合、能抽共享 primitive 的，不新建平行实现。
- **禁止改名复制**：不允许把已有方法或组件换个名字再套一遍。新抽象至少被两个真实调用点复用，
  或本身就是公开契约。
- **demo 必须由组件库实现**：`playground/demos/**` 只能用公开导出的 StarUI 组件搭建页面、
  控件、卡片、表格、浮层与状态；原生控件仅限“被演示对象本身”，语义容器
  （`<pre>` / `<code>` / `<svg>` / `<canvas>`）和示例文案除外。
- **样式只走令牌**：颜色、圆角、阴影一律 `var(--star-*)`，不写字面色值。
- **公开入口唯一**：组件必须从 `src/components/index.ts` 导出；构建入口与预览 API 都从这份
  barrel 自动生成，不要手写子路径清单。
- **不改无关代码**：不修与本任务无关的 bug，不重置或覆盖他人未提交的改动，不新增依赖。
- **不主动提交**：未明确要求时，不 commit、不 tag、不改版本号。

## 验证

提交前必须跑：

```bash
npm run verify   # typecheck + lint + test + build
```

迭代时先跑聚焦用例：

```bash
npm test -- src/components/<name>
```

涉及包入口或产物时，额外确认 `npm run build` 里的 `scripts/verify-package.mjs` 通过。
预览站用 `npm run dev`；静态产物用 `npm run preview:build` 与 `npm run preview:serve`。

浏览器验收至少覆盖：亮 / 暗主题、320 / 768 / 1024 / 1440 宽度、横向溢出、
浮层方向与键盘焦点、控制台错误。

## 常见位置

- 组件：`src/components/<name>/`，固定 `<name>.tsx` + `<name>.test.tsx` + `index.ts`。
- 共享逻辑：`src/lib`、`src/hooks`；样式令牌与基础层：`src/styles`。
- 预览：`playground/registry.ts`、`playground/demos/<group>/`、`playground/components/`。
- 材质包：`src/components/theme-provider/style-packs/`，注册表在 `style-packs/index.ts`。
