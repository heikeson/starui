# 快速开始

> 本包为作者**自用**组件库（服务 `blog-heikeson2026` 等自有项目），不是通用方案的替代品。需要完整组件清单与官方支持，请直接用 [README 列出的原项目](../README.md#实现来源与许可)。

## 1. 安装

任选一种包管理器：

```bash
npm install @heikeson/starui
pnpm add @heikeson/starui
yarn add @heikeson/starui
bun add @heikeson/starui
```

`react` / `react-dom` 是 peer 依赖，不会重复安装。样式有两种入口：

- `@heikeson/starui/styles.css`：给已有 Tailwind v4 的项目，工具类由宿主生成。
- `@heikeson/starui/styles.standalone.css`：工具类已预编译，宿主不需要 Tailwind。

`tailwindcss` 因此是 optional peer：只有使用 `styles.css` 时才需要安装。

如果使用 `styles.css`，按项目构建工具补插件；已配置 Tailwind v4 的项目不需要重复安装：

```bash
# Vite
npm i -D tailwindcss @tailwindcss/vite

# Next.js / PostCSS
npm i -D tailwindcss @tailwindcss/postcss
```

换包管理器时前缀随之改变：`pnpm add -D …`、`yarn add -D …`、`bun add -d …`。

```ts
// Vite：vite.config.ts
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({ plugins: [tailwindcss()] });

// Next.js：postcss.config.mjs
export default { plugins: { "@tailwindcss/postcss": {} } };
```

### 用 pnpm 时留意 `@source`

`styles.css` 需要 `@source` 指向 `node_modules`，而 pnpm 的 `node_modules` 由符号链接构成。
Tailwind v4 扫描符号链接目录曾有已知问题（社区多次报告，后续版本陆续修过），
可能出现「类名没生成、但构建不报错」，症状是组件有结构、没有样式。

**先确认是不是真的扫不到**，再决定改不改：

```bash
grep -c '\.items-center' dist/**/*.css   # 大于 0 说明扫到了
```

扫不到时按顺序尝试：

1. 换 `styles.standalone.css`。它不依赖扫描，装完即用，最省事。
2. 在 `.npmrc` 加 `node-linker=hoisted`，让 pnpm 生成扁平实体 `node_modules`。
3. 核对 `@source` 的相对层级（相对于当前 CSS 文件），并重启 dev server。

路径写错不会报错，只会静默失效。`src/app/globals.css` 要上两级才到宿主根：
`@source "../../node_modules/@heikeson/starui/dist"`。

## 2. 引入样式

已有 Tailwind v4 的项目：

```css
/* app/globals.css */
@import "tailwindcss";
@import "@heikeson/starui/styles.css";
@source "../node_modules/@heikeson/starui/dist";
```

没有 Tailwind 的项目：改用独立入口，安装后即可用，不需要插件或 `@source`：

```css
/* app/globals.css */
@import "@heikeson/starui/styles.standalone.css";
```

两种入口不要同时引入。独立入口同样保留 `--star-*` 令牌与样式包，主题覆盖方式不变。

## 3. 主题

亮色是默认值；暗色由 `html.dark` 或任意祖先上的 `data-theme="dark"` 触发：

```tsx
<html className={isDark ? "dark" : undefined}>
```

也可以只覆盖变量，不改库源码：

```css
:root {
  --star-primary: #2f6a8f;
  --star-radius-md: 12px;
}
```

## 4. 最小示例

```tsx
import { Button, Dialog, Switch, ToastProvider, useToast } from "@heikeson/starui";

function Page() {
  const { toast } = useToast();
  return (
    <>
      <Button onClick={() => toast({ title: "已保存", variant: "success" })}>保存</Button>
      <Switch aria-label="自动保存" defaultChecked />
      <Dialog title="确认删除" description="删除后不可恢复。">
        <p>正文</p>
      </Dialog>
    </>
  );
}

export default function App() {
  return (
    <ToastProvider position="bottom-right">
      <Page />
    </ToastProvider>
  );
}
```

## 5. 按需引入

只使用少量组件时优先走组件子路径：

```tsx
import { Button } from "@heikeson/starui/button";
import { Select } from "@heikeson/starui/select";
import { Calendar } from "@heikeson/starui/calendar";
```

根入口继续兼容，且 ESM 产物已按 chunk 拆分：

```tsx
import { Button, Card } from "@heikeson/starui";
```

注意：

- 组件子路径是 ESM；CJS 使用根入口。
- `Chart` 子路径会带 `recharts`，`DatePicker` / `TimePicker` 会带 `dayjs`，只引基础组件时不会。
- `StylePackProvider` 不再自动注册全部内置样式包。使用
  `import { pixelStylePack } from "@heikeson/starui/style-packs/pixel"` 后，将
  `pixelStylePack` 传给 `packs` 或调用 `register()`，该材质包的 CSS、令牌和 32 枚字形才进入应用。

### 重依赖清单

以下是会带入运行时重依赖的组件，选择子路径导入时可据此评估体积：

| 依赖 | 引入它的组件 | 对宿主的影响 |
|---|---|---|
| `recharts` | 仅 `chart`（`AreaChart`/`BarChart`/`Chart`/`LineChart`/`PieChart`/`RadarChart`） | 走 `@heikeson/starui/chart` 子路径 + ESM tree-shaking，不用图表则不进最终 bundle |
| `motion` | 25 个组件：`anchor`、`back-top`、`button`、`calendar`、`card`、`carousel`、`chart`、`command`、`context-menu`、`form-section`、`image`、`lens`、`page-transition`、`popover`、`qr-code`、`select`、`share-poster`、`sortable`、`sortable-board`、`split-pane`、`swap-transition`、`switch`、`tabs`、`theme-toggle`、`toast` | 覆盖面广，几乎无法避开 |
| `dayjs` | `date-picker`、`date-time-picker`、`time`、`time-picker`、`src/lib/date.ts` | 插件与 locale 均为局部注册：`time.tsx` 用 `relativeTime` + `zh-cn`，`time-picker.tsx` 用 `customParseFormat`，入口层无全量注册 |

## 6. 服务端组件（RSC）注意

有交互或需要客户端运行的组件（`Switch`、`Tabs`、`Dialog`、`Toast`、`Avatar`、`Button`、`Card` 等）源码首行有 `"use client"`；发布产物里所有组件子路径入口由构建期统一补齐该指令，RSC 里可以直接作为客户端边界引入。`Badge`、`Skeleton`、`Separator`、`Progress` 等纯展示组件源码不带指令。根入口刻意不带指令，`cn`、`useControllableState` 这类工具仍可在服务端调用。

需要交互时，把使用它们的那一层标 `"use client"`。

## 7. 排错

| 现象 | 原因 |
|---|---|
| 组件有结构没样式 | 没引样式入口；用 `styles.css` 时 Tailwind 未 `@source` 扫描 dist，或应改用 `styles.standalone.css` |
| 暗色不生效 | 没给 `html` 加 `dark` 类或 `data-theme="dark"` |
| 弹层被父级裁切 | 父级有 `overflow: hidden` 或 `transform`，原生 dialog 已置顶，检查是否用了自定义弹层 |
| 动效不播放 | 系统开启了「减弱动态效果」，这是预期行为 |
