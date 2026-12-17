# 公开契约

> 这份文档定义使用方、组件作者与样式包作者之间的稳定边界。字段可以增加，
> 已有的导出路径、`data-star-*` 钩子和 Props 名称不能静默删除或改名。

## 一、包入口

| 入口 | 运行时 | 用途 |
|---|---|---|
| `@heikeson/starui` | ESM + CJS | 完整兼容入口；ESM 产物按 chunk 拆分，消费端仍可 tree-shake |
| `@heikeson/starui/<component>` | ESM | 单组件入口，例如 `@heikeson/starui/button` |
| `@heikeson/starui/styles.css` | CSS | 令牌与基础样式；工具类由宿主 Tailwind 生成 |
| `@heikeson/starui/styles.standalone.css` | CSS | 预编译工具类与最小兼容 reset；不需要 Tailwind |
| `@heikeson/starui/style-pack` | ESM | `defineStylePack`、注册表与 CSS 序列化 |
| `@heikeson/starui/style-packs` | ESM | 全部内置样式包聚合 |
| `@heikeson/starui/style-packs/<name>` | ESM | 单个内置样式包，例如 `plain` |

规则：

- `src/components/index.ts` 是公开组件清单的唯一来源。
- `scripts/library-entries.ts` 从该文件生成构建表，不靠手工维护 101 条入口。
- 组件子路径只提供 ESM。需要 `require()` 时使用根入口，避免每个组件复制一份 CJS 公共代码。
- `package.json#exports`、构建表与 `scripts/verify-package.mjs` 必须同时通过；
  `src/components/package-contract.test.ts` 防止三者漂移。
- 根入口保持向后兼容，不要求使用方一次性迁移到子路径。

```tsx
// 推荐：只要一个组件时使用子路径
import { Button } from "@heikeson/starui/button";

// 兼容：根入口现在也会按需摇掉未使用的组件与依赖
import { Button, Card } from "@heikeson/starui";
```

## 二、使用方契约

使用方只需要守住下面几条，组件的受控状态、键盘与弹层行为就不会被宿主破坏：

1. **样式入口只引一次**：Tailwind 项目先 `@import "tailwindcss"`，再 `@import "@heikeson/starui/styles.css"`，
   并让 Tailwind 通过 `@source` 扫描 `dist`；非 Tailwind 项目只引 `styles.standalone.css`。
   两者不要同时引入。`styles.css` 不带全局 reset；`styles.standalone.css` 会带一份
   组件必需的最小兼容 reset（`box-sizing`、`body` 外边距、表单字体继承等），但同样不做
   `prefers-color-scheme`、字体族覆盖之外的宿主主题接管。
2. **受控状态成对使用**：`value` / `defaultValue` / `onValueChange`、`open` / `defaultOpen` /
   `onOpenChange`、`checked` / `defaultChecked` / `onCheckedChange` 不要混用两套来源。
3. **交互组件放在客户端边界**：发布产物里 101 个组件子路径入口都带 `"use client"`（构建期补齐，
   源码里带状态的组件同样声明了该指令），RSC 里可以直接导入；根入口刻意不带指令，
   `cn`、`useControllableState` 这类工具仍能在服务端调用。
4. **不要给弹层祖先加 `transform` / `filter` / `backdrop-filter`**：这些属性会改变
   `position: fixed` 的包含块。库内弹层已 portal 到 `body`，宿主弹层也应遵循同一规则。
5. **嵌套滚动只拦截能滚的轴**：横向容器用 `overflow-y: clip`，不要把纵向滚轮锁在内部；
   需要自定义滚动条时使用 `data-star-scroll`，不要复制组件内部类名。
6. **主题只走公开入口**：优先 `ThemeProvider` / `StylePackProvider` 与 `--star-*` 令牌；
   不要依赖具体样式包 id 或组件内部类名做分支。
7. **外部链接来自数据时先过滤**：`Footer` 这类吃配置的组件只接受 `http(s)` / `mailto` / `tel` /
   绝对路径 / 锚点 / 相对路径，`javascript:`、`data:` 会被降级成按钮；自定义链接组件请复用
   根入口导出的 `isSafeHref`。
8. **`IconButton` 角标的 DOM 层级**：带 `badge` 时角标由按钮外层的 `relative inline-flex`
   容器承载，按钮本体（含材质包的 `overflow`）零改动；宿主把该容器当成一个整体布局，
   不要假设角标是按钮的直接子节点，也不要用 `z-index` 从外面压它。
9. **`ContextMenu` `mode="global"`**：库监听整篇文档的右键与长按并在指针处打开；
   `shouldOpen` 返回 `false` 时不 `preventDefault`（浏览器原生菜单保留），长按打开后
   700ms 内同手势残留的 `contextmenu` 会被吞掉。打开时焦点落在面板容器上、**不预设首项高亮**，
   首次方向键才进入条目序列；选择与顶栏动作由宿主在回调里自行关闭（受控 `open` + `onOpenChange`）。
10. **弹层内的 portal 挂载**：`ScopedPortal` 默认优先进入最近的 Dialog 上下文或打开的 `<dialog>`，
    找不到时回落到 `document.body`；`Select popup="portal"` 可用 `portalContainer` 显式指定挂载点。
    Dialog 内的面板因此留在 top layer 中，不会被遮罩或 dialog 本身挡住。

完整主题、样式包与令牌说明见 [`theming.md`](./theming.md)；组件根节点与部件钩子见
[`hooks.md`](./hooks.md)。

## 三、组件作者契约

一个公开组件目录固定包含：

```text
src/components/<name>/
├─ <name>.tsx
├─ <name>.test.tsx
├─ api.i18n.json
└─ index.ts
```

`api.i18n.json` 是预览站使用的 API 英文语言包，结构为 `en -> Props 接口名 -> 字段名 -> 说明`；它不是公开入口，不导出，也不会进入 `dist` 或 npm 包。

新增或修改组件时必须同时处理：

1. 在 `src/components/index.ts` 增加公开导出；否则不会进入包入口与预览 API。
2. 每个公开 Props 字段写中文 JSDoc，并在 `api.i18n.json` 的 `en` 下同步英文说明；`api-metadata.test.ts` 会检查中英文说明完整性，且英文说明不得残留中文。
3. 根节点输出 `data-star-<component>`，可换肤部位输出稳定部件钩子。
   `hooks-contract.test.ts` 会逐个扫描公开组件目录，防止根钩子回退。
4. 内部滚动区使用 `data-star-scroll` 或 `ScrollArea`；弹层处理点外、Esc、焦点归还。
   浮层（BackTop、Toast、Dialog 等）默认 portal 到 `body`，Dialog 内的 `ScopedPortal` 会挂到
   当前打开的 `<dialog>`；不要放进带 `container-type` / `transform` 的预览画布，否则
   `position: fixed` 会以画布为包含块。
5. 受控 / 非受控使用 `value` + `defaultValue` + `onValueChange` 同组命名。
6. 状态、空态、禁用、加载、窄屏与 reduced-motion 属于实现，不是 demo 装饰。
7. 补 demo 与 `playground/registry.ts`；预览页是运行时验收面，不是可选附件。
8. 尺寸属性分层：`size` 表示高度与字号/内边距档位；`width` / `height` 是独立覆盖层，
   数字按 px、字符串按 CSS 长度；`height` 优先于 `size`，且 `height="auto"` 只在宽度
   显式非 auto 时生效，不允许宽高同时 auto。新增控件沿用同一语义。

稳定钩子的逐组件清单见 [`hooks.md`](./hooks.md)。

## 四、样式包契约

- 组件只使用 `var(--star-*)`，不写颜色、阴影、圆角的字面值。
- 组件不得根据 `surface`、`tone` 或具体样式包 id 分支。
- 样式包只通过 `data-star-*` 钩子、`data-size` / `data-variant` / `data-tone`
  等状态属性与 `--star-*` 变量接管外观。
- 按钮配色槽位走 `--star-btn-bg` / `--star-btn-hover` / `--star-btn-fg` /
  `--star-btn-ring`；样式包自绘按钮填充时用 `var(--star-btn-bg, 默认值)` 与
  `var(--star-btn-fg, 默认值)`，即可自动跟随 `<Button color>` 的五个槽位。
- 材质包给 `[data-star-button]` 等控件加 `position: relative` / `translate` / `transform`
  时必须为宿主显式定位让位：定位类规则追加 `:not(.absolute):not(.fixed):not(.sticky)`，
  位移（像素硬阴影等）只允许服务于包内视觉，不得覆盖宿主用于居中的 `translate`，
  也不得对宿主属性用 `!important`。内置 liquid-glass / cel / pixel / sketch / tech
  已按此约定落规则，新材质包照抄。
- 自定义包使用 `defineStylePack()`；可通过 `StylePackRegistry` 注册、替换、注销。
- 样式包元信息包含 `id / label / description`，以及可选的英文文案 `labelEn / descriptionEn`；预览站按当前语言选择，英文缺失时回落中文。
- 材质包只在被显式导入并注册后生效；`ThemeProvider` 不从根入口隐式注册全部内置包。
- 每个 `ThemeProvider` 都是材质作用域边界；外层材质的后代规则不得穿过嵌套
  `ThemeProvider`。实现由自动注入的 `@scope` 完成，样式包仍按
  `[data-star-surface="<id>"] ...` 编写选择器。
- 材质包引用扩展图标包时使用 `{ pack, name }`，不得把目标图标包内容直接内嵌到材质模块；
  目标包未注册时引用不可解析。
- `StarStylePack.transition` 声明 `effect` / `duration` / `easing` /
  `reducedMotion` / `css`。`effect` 是包自定义的安全 id；`css` 在全局注入，
  动画关键帧与 `::view-transition-*` 规则由材质包提供，必须用 effect id 限定。
  动画执行仍交给 `transitionSurface` / `useSurfaceTransition`，包内不保存任意函数。
- 材质替换期间根节点临时输出 `data-star-surface-transition="replace"`、
  `data-star-surface-from`、`data-star-surface-to`、`data-star-surface-effect`
  以及 `--star-surface-transition-duration` / `--star-surface-transition-easing`；
  这些是新增稳定钩子，材质包可据此覆盖 `::view-transition-*`。
- 图标包本身必须提供可直接绘制的字形，`{ pack, name }` 引用只允许出现在材质包字形中。
- 包默认同时支持亮暗；只有单侧令牌时用 `tone` 明确标注 `light` 或 `dark`。
- `inject` 只控制运行时注入的 CSS 范围，不改变注册表内容。
- 代码块使用独立的 `CodeStylePack`：`defineCodeStylePack()` + `CodeStylePackRegistry`，
  通过 `CodeStyleProvider` 注入，再由 `CodeBlock codeStyle="<id>"` 选择。
- 代码样式包只使用 `--star-code-*` 令牌与 `data-star-code-*` 钩子，不读取页面材质包 id。
- `CodeBlock theme="auto"` 的解析顺序固定为：显式 `codeStyle` > 宿主根节点
  `.dark` / `data-theme` > 系统 `prefers-color-scheme` > 亮色兜底；SSR 首次输出亮色，
  客户端挂载后再同步宿主。
- `codeStyle` 支持 `string | { light?, dark?, surface? }`。字符串视为显式固定；
  对象先按最近 `[data-star-surface]` 命中 `surface`，再按当前亮暗命中 `light` / `dark`，
  最后回落主题默认 `paper` / `midnight`。组件只读取材质包 id，不读取材质包令牌。
- `data-code-style-source` 暴露实际命中来源（`explicit` / `surface` / `light` / `dark` / `theme`），
  `data-code-surface` 暴露当前材质包 id，用于调试与样式钩子。
- `ScrollArea` 默认自动高度：不传 `height` 时容器随内容收缩，`maxHeight` 只做上限；
  传 `height` 才固定高度。`CodeBlock maxHeight={false}` 等价于取消封顶。

完整令牌与内置包说明见 [`theming.md`](./theming.md)。

## 五、预览与静态输出契约

- API 表只从组件 TSX 的导出 Props 提取，不手写生成数据。
- dev 模式通过 `/__starui/api?id=<component>` 获取实时清单；静态构建使用构建期清单。
- 静态预览使用 hash 路由，构建命令：

```powershell
npm run preview:build   # preview/dist
npm run preview:serve   # 本地检查静态产物
```

- 静态包不依赖服务端重写；API、源码与组件目录都会写入产物。
- 预览页只消费公开入口，不直接引用组件内部文件，避免“预览对了、包是错的”。

## 六、破坏性变更

以下改动属于破坏性变更，必须提升版本号，并在 `CHANGELOG.md` 给出迁移示例：

- 删除或改名公开组件、Props、导出类型与子路径。
- 删除或改名 `data-star-*` 钩子。
- 改变受控 / 非受控配对语义或键盘行为。
- 删除 `styles.css` 中已有的令牌名，或改变既有令牌的语义。
- 收回隐式默认：例如不再自动注册内置材质、不再自动加载某套样式，原来不传参数就能生效的能力改为必须显式传入。

新增组件、可选 Props、子路径、样式包、钩子与字形属于 additive change，可走 minor。

### 6.1 版本位

| 阶段 | 破坏性变更 | 新功能 | 修复 |
|---|---|---|---|
| `0.x` | `minor`（`0.9.0` → `0.10.0`） | `minor` | `patch` |
| `1.0.0` 起 | `major` | `minor` | `patch` |

`0.x` 期间公开 API 视为不稳定，破坏性变更由 `minor` 承载，**不得压进 `patch`**，否则使用 `^0.9.0` 的项目会在一次补丁更新里被静默破坏。版本摘要的第一句必须写出破坏性与需要动手的部分。

### 6.2 迁移示例

破坏性变更要在 `### 变更 Changed` 里说明改了什么，在 `### 升级与使用 Upgrading & Usage` 里给出可复制的「改前 / 改后」代码，两段代码各带 `tsx` 语言标注；同时写清不迁移的后果——哪个能力失效、哪类校验或类型会报错。只写结论文字、不给代码，视为没写迁移方式。

### 6.3 弃用先于移除

- 计划移除的公开 API 先标记弃用，并在 `docs/deprecations.md` 登记：项、替代方案、计划移除版本。
- 声明处加 JSDoc `@deprecated`，写明替代方案与计划移除版本。
- 弃用与移除之间至少隔一个 `minor`；同版弃用、同版移除不算过渡。
- 弃用当版在 CHANGELOG 记 `### 弃用 Deprecated`，移除当版记 `### 移除 Removed` 并附迁移示例。
- 需要更强的现场提示时，对旧版本范围执行 `npm deprecate`，要求见 `CONTRIBUTING.md` 的「版本与发布」。

## 七、组件稳定度

稳定度只是文档标注，不改变 `src/components/index.ts` 的公开导出、`package.json#exports` 子路径与既有入口行为；所有组件继续按现行契约可用。

| 稳定度 | 组件 |
|---|---|
| stable | 除下表 experimental 外的其余公开组件 |
| experimental | `chat`、`comment-list`、`share-poster`、`hold-to-confirm`、`magnetic`、`sortable-board`、`lens` |

- experimental 表示交互形态与细节可能随版本调整，升级前阅读 `CHANGELOG.md` 的「升级与使用」；它不表示弃用，也不改变导入路径或默认行为。
- experimental 仍在 SemVer 公共 API 承诺内：公开导出、Props、子路径与 `data-star-*` 钩子的删除、改名或语义破坏仍按第六节走版本位；实验标注只提示交互形态与视觉细节可能调整。
- 稳定度调整只更新本文档表格，不移动、不删除任何公开组件或入口。
