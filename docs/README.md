# StarUI 包内文档

> 这个目录随 npm 包一起发布，面向使用方；仓库预览站、测试、需求草稿与内部工作流不会进入发布包。

## 使用

- [快速开始](./getting-started.md)：安装、样式入口、主题、最小示例、按需引入、RSC 与排错。
- [组件示例：Button](./components/button.md)：单个组件的引入、变体、尺寸、属性与注意事项。

## 公开契约

- [公开契约](./contracts.md)：包入口、使用方契约、组件作者契约、样式包契约与版本位。
- [组件钩子](./hooks.md)：`data-star-*` 命名规则、共享钩子与逐组件清单。
- [主题与令牌](./theming.md)：配色、圆角、阴影、材质包与自定义材质包流程。
- [弃用策略](./deprecations.md)：公开 API 的弃用、替代方案与移除节奏。

## 其他

- [根 README](../README.md)：组件总览、安装入口与完整能力说明。
- [English README](../README.en.md)：英文版根 README。
- [变更记录](../CHANGELOG.md)：每个版本的 Added / Changed / Fixed 与升级说明。
- [MIT License](../LICENSE)。

## 发布包结构

```text
@heikeson/starui/
├─ dist/                     # ESM / CJS / 类型 / 样式产物
├─ docs/                     # 使用文档与公开契约
├─ README.md
├─ README.en.md
├─ CHANGELOG.md
├─ LICENSE
└─ package.json
```

组件子路径、样式包与样式入口以 `package.json#exports` 为准；文档中的示例默认使用根入口，按需场景可换成 `@heikeson/starui/<component>`。
