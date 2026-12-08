# 组件钩子契约

样式包只依赖组件输出的稳定标记，不依赖内部类名、DOM 顺序或 Tailwind 类。
这份文档是组件与样式包之间的契约：组件保证钩子存在且语义稳定，样式包保证只通过
`data-star-*` 与 `--star-*` 工作。

## 一、命名规则

| 形态 | 写法 | 说明 |
|---|---|---|
| 组件根 | `data-star-<component>=""` | 一个组件一个根钩子 |
| 组件部件 | `data-star-<component>-<part>=""` | 只在该部件真实存在时输出 |
| 共享钩子 | `data-star-<role>=""` | 跨组件复用的角色，如 `scroll` / `motion` / `shape` |

规则：

- 钩子只增不改。改名或删除视为破坏性变更。
- 钩子值默认空串；需要携带数据时用独立属性，不把状态塞进钩子名。
- 状态一律走 `data-<state>`（`data-size` / `data-variant` / `data-tone` / `data-open` 等），
  不写 `data-star-button-hover` 这类把状态并进钩子的形式。
- 样式包不得依赖组件内部类名，也不得依赖 Tailwind 工具类。

## 二、共享钩子

| 钩子 | 作用 | 附带属性 |
|---|---|---|
| `data-star-scroll` | 滚动容器，滚动条与槽位由 `base/scrollbars.css` 接管 | `data-orientation`、`data-size`、`data-fade` |
| `data-star-motion` | 可动效元素，`prefers-reduced-motion` 下统一压平 | — |
| `data-star-shape` | 圆角预设作用域（`sharp` / `soft`） | — |
| `data-star-surface` | 表面材质作用域，样式包的入口 | 包 id |
| `data-star-theme` | 主题作用域根节点 | `data-star-scope`、`data-star-palette` |
| `data-star-tabs-list` | 标签栏滚动容器，横向细滚动条 | — |
| `data-time-column` | 时间列，循环滚动时隐藏无意义滚动条 | `data-time-infinite` |
| `data-star-code-style` | 代码样式包作用域；令牌由 `--star-code-*` 提供 | 包 id |
| `data-code-theme` | 代码块明暗基调，兼容旧钩子 | `dark` / `light` |
| `data-code-theme-mode` | 调用方传入的代码主题模式 | `light` / `dark` / `auto` |
| `data-code-style-source` | 代码样式实际命中来源 | `explicit` / `surface` / `light` / `dark` / `theme` |
| `data-code-surface` | 代码块所处的材质包 id | 包 id |

## 三、组件钩子清单

以组件目录名为序；同一组件下的钩子为该组件当前实际输出。

| 组件 | 钩子 |
|---|---|
| `accordion` | `data-star-accordion` |
| `alert` | `data-star-alert`、`data-star-alert-bar` |
| `app-shell` | `data-star-app-shell`、`data-star-app-shell-body`、`data-star-app-shell-footer`、`data-star-app-shell-header`、`data-star-app-shell-sidebar` |
| `aspect-ratio` | `data-star-aspect-ratio` |
| `avatar` | `data-star-avatar`、`data-star-avatar-group`、`data-star-avatar-media`、`data-star-avatar-status` |
| `back-top` | `data-star-back-top`、`data-star-motion` |
| `badge` | `data-star-badge` |
| `background` | `data-star-background` |
| `blur-fade` | `data-star-blur-fade`、`data-star-motion` |
| `breadcrumb` | `data-star-breadcrumb` |
| `button` | `data-star-button` |
| `calendar` | `data-star-calendar` |
| `calendar`（议程） | `data-star-calendar-agenda` |
| `card` | `data-star-card`、`data-star-card-title` |
| `carousel` | `data-star-carousel`、`data-star-carousel-track` |
| `chart` | `data-star-chart`、`data-star-chart-legend` |
| `checkbox` | `data-star-checkbox`、`data-star-motion` |
| `code-block` | `data-star-code-block`、`data-star-code-style`、`data-star-code-toolbar`、`data-star-code-copy`、`data-star-code-scroll`、`data-star-scroll`、`data-code-theme`、`data-code-theme-mode` |
| `context-menu` | `data-star-context-menu`、`data-star-context-menu-trigger`、`data-star-scroll` |
| `copy-button` | `data-star-copy-icon` |
| `copy-button`（按钮） | `data-star-copy-button` |
| `countdown` | `data-star-countdown` |
| `cursor` | `data-star-cursor`、`data-star-cursor-dot` |
| `date-picker` | `data-star-date-picker`、`data-star-picker-panel`、`data-star-scroll` |
| `date-time-picker` | `data-star-date-time-picker`、`data-star-picker-panel`、`data-star-scroll` |
| `description-list` | `data-star-description-list`、`data-star-description-list-frame`、`data-star-description-row`、`data-star-description-label` |
| `dialog` | `data-star-dialog`、`data-star-dialog-panel`、`data-star-dialog-close`、`data-star-dialog-grabber`、`data-star-mask`、`data-star-scroll` |
| `dot-pattern` | `data-star-dot-pattern`、`data-star-dot-halo` |
| `drawer` | `data-star-drawer`、`data-star-drawer-panel`、`data-star-drawer-close`、`data-star-drawer-grabber`、`data-star-drawer-dragband`、`data-star-drawer-push`、`data-star-mask`、`data-star-scroll` |
| `empty-state` | `data-star-empty-state`、`data-star-motion` |
| `footer` | `data-star-footer`、`data-star-footer-row`、`data-star-footer-columns` |
| `form` | `data-star-form`、`data-star-form-item` |
| `grid` | `data-star-grid` |
| `hold-to-confirm` | `data-star-hold-to-confirm` |
| `icon` | `data-star-icon`、`data-star-motion` |
| `icon-button` | `data-star-icon-button` |
| `image` | `data-star-image`、`data-star-lightbox`、`data-star-lightbox-image`、`data-star-skeleton` |
| `input` | `data-star-input` |
| `label` | `data-star-label` |
| `lens` | `data-star-lens`、`data-star-lens-zoom`、`data-star-lens-ring` |
| `loading-button` | `data-star-loading-button` |
| `magnetic` | `data-star-magnetic`、`data-star-motion` |
| `marquee` | `data-star-marquee`、`data-star-marquee-copy` |
| `notification-badge` | `data-star-notification-badge`、`data-star-badge-value` |
| `number-ticker` | `data-star-number-ticker`、`data-star-motion` |
| `page-header` | `data-star-page-header`、`data-star-page-header-row` |
| `pagination` | `data-star-pagination` |
| `popover` | `data-star-popover`、`data-star-popover-arrow`、`data-star-scroll` |
| `progress` | `data-star-progress`、`data-star-motion` |
| `radio-group` | `data-star-radio-group`、`data-star-radio` |
| `rate` | `data-star-rate` |
| `scroll-area` | `data-star-scroll`、`data-star-scroll-area` |
| `segmented` | `data-star-segmented`、`data-star-segmented-indicator` |
| `select` | `data-star-select`、`data-star-scroll` |
| `separator` | `data-star-separator` |
| `shimmer-text` | `data-star-shimmer-text` |
| `shine-border` | `data-star-shine-border`、`data-star-shine-inner`、`data-star-shine-layer` |
| `skeleton` | `data-star-skeleton` |
| `spinner` | `data-star-spinner`、`data-star-motion` |
| `spotlight-card` | `data-star-spotlight-card`、`data-star-motion` |
| `sortable` | `data-star-sortable`、`data-star-sortable-handle`、`data-star-scroll` |
| `sortable-board` | `data-star-sortable-board`、`data-star-sortable-board-column`、`data-star-sortable-board-list`、`data-star-sortable-handle`、`data-star-scroll` |
| `sortable-tree` | `data-star-sortable-tree`、`data-star-sortable-handle`、`data-star-tree-row`、`data-star-tree-ghost`、`data-star-tree-drop-line` |
| `split-pane` | `data-star-split-pane`、`data-star-split-pane-first`、`data-star-split-pane-second`、`data-star-split-pane-divider`、`data-star-split-pane-handle` |
| `split-pane`（移动版） | `data-star-split-panel` |
| `stack` | `data-star-stack` |
| `stagger` | `data-star-stagger` |
| `stat` | `data-star-stat` |
| `steps` | `data-star-steps`、`data-star-steps-row`、`data-star-steps-item`、`data-star-steps-connector` |
| `style-pack-provider` | `data-star-style-packs` |
| `success-check` | `data-star-success-check`、`data-star-check-mark` |
| `switch` | `data-star-switch`、`data-star-motion` |
| `table` | `data-star-table`、`data-star-table-scroll`、`data-star-table-expand-row`、`data-star-sort-icon`、`data-star-scroll` |
| `tabs` | `data-star-tabs`、`data-star-tabs-list`、`data-star-tabs-panel`、`data-star-tabs-indicator`、`data-star-scroll` |
| `tag` | `data-star-tag`、`data-star-tag-dot` |
| `textarea` | `data-star-textarea` |
| `theme-provider` | `data-star-theme`、`data-star-scope`、`data-star-palette`、`data-star-shape`、`data-star-surface` |
| `theme-provider`（组件根） | `data-star-theme-provider` |
| `time-picker`（时间列） | `data-star-scroll`（另带 `data-time-column`） |
| `time-picker` | `data-star-time-picker`、`data-star-picker-panel`、`data-star-scroll` |
| `time` | `data-star-time` |
| `timeline` | `data-star-timeline`、`data-star-timeline-item`、`data-star-timeline-axis`、`data-star-timeline-content`、`data-star-timeline-time`、`data-star-timeline-pending` |
| `title` | `data-star-title` |
| `toast` | `data-star-toast`、`data-star-toast-icon`、`data-star-portal` |
| `toolbar` | `data-star-toolbar`、`data-star-scroll` |
| `tooltip` | `data-star-tooltip`、`data-star-motion` |
| `tilt-card` | `data-star-tilt-card`、`data-star-motion` |
| `typewriter` | `data-star-typewriter`、`data-star-caret` |
| `upload` | `data-star-upload`、`data-star-motion` |

## 四、新增组件检查表

1. 根节点输出 `data-star-<component>`。
2. 每个可被换肤的部位都有 `data-star-<component>-<part>`，不漏内部滚动容器。
3. 状态走 `data-size` / `data-variant` / `data-tone` / `data-open` / `data-disabled`。
4. 颜色、圆角、阴影、字体、动效只写 `var(--star-*)`，不写 hex 与死值。
5. 组件不出现 `surface` / `tone` / `stylePacks` 分支；材质差异全部交给样式包。
6. 内部滚动区用 `ScrollArea` 或至少输出 `data-star-scroll`，让滚动条契约生效。
7. 测试断言关键钩子存在，防止后续重构把契约弄丢。
