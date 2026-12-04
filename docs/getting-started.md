# 快速开始

> 本包为作者**自用**组件库（服务 `blog-heikeson2026` 等自有项目），不是通用方案的替代品。需要完整组件清单与官方支持，请直接用 [README 列出的原项目](../README.md#实现来源与许可)。

## 1. 安装

```bash
npm install @heikeson/starui
```

`react` / `react-dom` 是 peer 依赖，不会重复安装；`tailwindcss` 是可选 peer，不装则组件只有结构、没有样式。

## 2. 引入样式

Tailwind v4 项目（推荐）：

```css
/* app/globals.css */
@import "tailwindcss";
@import "@heikeson/starui/styles.css";
@source "../node_modules/@heikeson/starui/dist";
```

非 Tailwind 项目：只引 `starui/styles.css`，但组件上的工具类不会生成，需要自己按类名补样式——不建议。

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

## 5. 服务端组件（RSC）注意

带状态的组件（`Switch`、`Tabs`、`Dialog`、`Toast`、`Avatar`）文件首行有 `"use client"`，可以直接在 RSC 里作为客户端边界引入；纯展示组件（`Button`、`Card`、`Badge`、`Skeleton`、`Separator`、`Progress`）不带指令，可在服务端渲染。

需要交互时，把使用它们的那一层标 `"use client"`。

## 6. 排错

| 现象 | 原因 |
|---|---|
| 组件有结构没样式 | 没引 `styles.css`，或 Tailwind 未 `@source` 扫描 dist |
| 暗色不生效 | 没给 `html` 加 `dark` 类或 `data-theme="dark"` |
| 弹层被父级裁切 | 父级有 `overflow: hidden` 或 `transform`，原生 dialog 已置顶，检查是否用了自定义弹层 |
| 动效不播放 | 系统开启了「减弱动态效果」，这是预期行为 |
