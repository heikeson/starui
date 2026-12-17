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
| `data-star-caret` | 闪烁光标，打字机与流式输出共用；减弱动效下直接隐藏 | — |
| `data-star-shape` | 圆角预设作用域（`sharp` / `soft`） | — |
| `data-star-surface` | 表面材质作用域，样式包的入口 | 包 id |
| `data-star-surface-boundary` | 材质作用域终点；嵌套 `ThemeProvider` 用它阻止外层材质规则穿透 | — |
| `data-star-surface-transition` | 材质替换期间挂在根节点上的临时开关 | 固定为 `replace` |
| `data-star-surface-from` / `data-star-surface-to` | 材质替换的旧 / 新材质 id | 包 id |
| `data-star-surface-effect` | 材质包声明的转场 id；`none` 会跳过动画 | 默认 `crossfade`、`none` 或包内自定义 id |
| `data-star-surface-reduced` | 减弱动效下的降级形态 | `fade` |
| `data-star-theme` | 主题作用域根节点 | `data-star-scope`、`data-star-palette` |
| `data-star-tabs-list` | 标签栏滚动容器，横向细滚动条 | — |
| `data-time-column` | 时间列，循环滚动时隐藏无意义滚动条 | `data-time-infinite` |
| `data-star-code-style` | 代码样式包作用域；令牌由 `--star-code-*` 提供 | 包 id |
| `data-star-icon-name` | 当前图标字形名称，样式包可据此单独调整图标 | 图标名 |
| `data-star-icon-pack` | 实际提供当前字形的图标包或材质包 id | 包 id |
| `data-star-icon-style` | 当前材质包选用的图标表现预设 | `StarIconStyle` |
| `data-star-icon-source` | 当前字形的解析来源 | `custom` / `pack` / `surface` / `reference` / `builtin` / `missing` |
| `data-code-theme` | 代码块明暗基调，兼容旧钩子 | `dark` / `light` |
| `data-code-theme-mode` | 调用方传入的代码主题模式 | `light` / `dark` / `auto` |
| `data-code-style-source` | 代码样式实际命中来源 | `explicit` / `surface` / `light` / `dark` / `theme` |
| `data-code-surface` | 代码块所处的材质包 id | 包 id |
| `data-star-ornament` | 材质装饰层；位置、颜色、旋转与显隐由样式包覆盖 | `data-kind`、`data-placement`、`data-size`、`data-animated` |
| `data-star-ornament-svg` | 装饰图形槽位；可替换为自定义 SVG 或文字 | — |
| `data-star-ornament-defs` | 零尺寸 SVG 定义层，由 `StylePackProvider` 自动挂载一次 | — |
| `data-star-portal-anchor` | 作用域 portal 留在原位置的零尺寸锚点，可据此定位触发器 | — |
| `data-star-portal-scope` | portal 宿主；复制最近的 `data-star-theme` / `data-star-surface` 作用域，Dialog 内优先挂到打开的 `<dialog>` | `data-star-theme`、`data-star-surface`、`data-star-palette`、`data-star-shape`、`data-theme` |

## 三、组件钩子清单

以组件目录名为序；同一组件下的钩子为该组件当前实际输出。

| 组件 | 钩子 |
|---|---|
| `accordion` | `data-star-accordion`、`data-star-accordion-item`、`data-star-accordion-trigger`、`data-star-accordion-content`、`data-star-accordion-content-inner` |
| `alert` | `data-star-alert`、`data-star-alert-bar`、`data-star-alert-icon`、`data-star-alert-content`、`data-star-alert-title`、`data-star-alert-description`、`data-star-alert-action` |
| `anchor` | `data-star-anchor`、`data-star-anchor-list`、`data-star-anchor-item`、`data-star-anchor-link`、`data-star-anchor-rail`、`data-star-anchor-indicator` |
| `app-shell` | `data-star-app-shell`、`data-star-app-shell-body`、`data-star-app-shell-footer`、`data-star-app-shell-header`、`data-star-app-shell-sidebar` |
| `aspect-ratio` | `data-star-aspect-ratio` |
| `avatar` | `data-star-avatar`、`data-star-avatar-group`、`data-star-avatar-media`、`data-star-avatar-status` |
| `back-top` | `data-star-back-top`、`data-star-motion` |
| `badge` | `data-star-badge` |
| `background` | `data-star-background`、`data-star-background-layer` |
| `blur-fade` | `data-star-blur-fade`、`data-star-motion` |
| `breadcrumb` | `data-star-breadcrumb`、`data-star-motion` |
| `button` | `data-star-button`（另带 `data-type`、`data-size`、`data-danger`、`data-color`，品牌色另带 `data-color-value`） |
| `calendar` | `data-star-calendar` |
| `calendar`（议程） | `data-star-calendar-agenda`、`data-star-motion` |
| `card` | `data-star-card`、`data-star-card-header`、`data-star-card-header-main`、`data-star-card-title`、`data-star-card-description`、`data-star-card-extra`、`data-star-card-body`、`data-star-card-content`、`data-star-card-footer` |
| `carousel` | `data-star-carousel`、`data-star-carousel-track` |
| `chart` | `data-star-chart`、`data-star-chart-legend` |
| `chat` | `data-star-chat`、`data-star-chat-list`、`data-star-chat-message`、`data-star-chat-message-meta`、`data-star-chat-message-bubble`、`data-star-chat-message-typing`、`data-star-chat-message-actions`、`data-star-caret`、`data-star-motion`、`data-star-scroll` |
| `checkbox` | `data-star-checkbox`、`data-star-motion` |
| `code-block` | `data-star-code-block`、`data-star-code-style`、`data-star-code-toolbar`、`data-star-code-title`、`data-star-code-copy`、`data-star-code-copy-button`、`data-star-code-scroll`、`data-star-code-pre`、`data-star-code-content`、`data-star-code-line`、`data-star-scroll`、`data-star-motion`、`data-code-theme`、`data-code-theme-mode` |
| `command` | `data-star-command`、`data-star-command-input-wrap`、`data-star-command-list`、`data-star-command-item`、`data-star-command-active`、`data-star-command-group`、`data-star-command-empty`、`data-star-command-loading`、`data-star-command-footer`、`data-star-scroll`、`data-star-motion` |
| `comment-list` | `data-star-comment-list`、`data-star-comment-list-item`、`data-star-comment-list-replies`、`data-star-comment-list-reply`、`data-star-comment-list-meta`、`data-star-comment-list-content`、`data-star-comment-list-actions`、`data-star-comment-list-badge`、`data-star-comment-list-time` |
| `confirm-dialog` | `data-star-confirm-dialog`、`data-star-confirm-dialog-lead`、`data-star-confirm-dialog-icon` |
| `context-menu` | `data-star-context-menu`、`data-star-context-menu-trigger`、`data-star-scroll` |
| `copy-button` | `data-star-copy-icon` |
| `copy-button`（按钮） | `data-star-copy-button` |
| `countdown` | `data-star-countdown` |
| `cursor` | `data-star-cursor`、`data-star-cursor-dot` |
| `date-picker` | `data-star-date-picker`、`data-star-picker-panel`、`data-star-scroll` |
| `date-time-picker` | `data-star-date-time-picker`、`data-star-picker-panel`、`data-star-scroll` |
| `description-list` | `data-star-description-list`、`data-star-description-list-frame`、`data-star-description-row`、`data-star-description-label` |
| `dialog` | `data-star-dialog`、`data-star-dialog-panel`、`data-star-dialog-header`、`data-star-dialog-footer`、`data-star-dialog-close`、`data-star-dialog-grabber`、`data-star-mask`、`data-star-scroll` |
| `dot-pattern` | `data-star-dot-pattern`、`data-star-dot-pattern-svg`、`data-star-dot-halo` |
| `drawer` | `data-star-drawer`、`data-star-drawer-panel`、`data-star-drawer-close`、`data-star-drawer-grabber`、`data-star-drawer-dragband`、`data-star-drawer-push`、`data-star-mask`、`data-star-scroll` |
| `empty-state` | `data-star-empty-state`、`data-star-motion` |
| `footer` | `data-star-footer`、`data-star-footer-row`、`data-star-footer-columns`、`data-star-motion` |
| `form` | `data-star-form`、`data-star-form-item` |
| `form-dialog` | `data-star-form-dialog` |
| `form-section` | `data-star-form-section`、`data-star-form-section-header`、`data-star-form-section-body` |
| `grid` | `data-star-grid` |
| `hold-to-confirm` | `data-star-hold-to-confirm`、`data-star-motion` |
| `icon` | `data-star-icon`、`data-star-motion`、`data-star-icon-name`、`data-star-icon-pack`、`data-star-icon-style`、`data-star-icon-source` |
| `ornament` | `data-star-ornament`、`data-star-ornament-svg`、`data-star-ornament-defs` |
| `icon-button` | `data-star-icon-button` |
| `image` | `data-star-image`、`data-star-lightbox`、`data-star-lightbox-image`、`data-star-skeleton` |
| `input` | `data-star-input`、`data-star-motion`（另带 `data-size`） |
| `label` | `data-star-label` |
| `lens` | `data-star-lens`、`data-star-lens-zoom`、`data-star-lens-ring`、`data-star-motion` |
| `loading-button` | `data-star-loading-button` |
| `loading-overlay` | `data-star-loading-overlay`、`data-star-loading-overlay-backdrop`、`data-star-loading-overlay-panel`、`data-star-motion`（另带 `data-variant`、`data-visible`、`data-blocking`、`data-blurred`、`data-clickable`） |
| `magnetic` | `data-star-magnetic`、`data-star-motion` |
| `marquee` | `data-star-marquee`、`data-star-marquee-copy` |
| `music-player` | `data-star-music-player`、`data-star-music-player-cover`、`data-star-music-player-info`、`data-star-music-player-title`、`data-star-music-player-artist`、`data-star-music-player-progress`、`data-star-music-player-volume`、`data-star-music-player-controls`、`data-star-music-player-prev`、`data-star-music-player-play`、`data-star-music-player-next`、`data-star-music-player-shuffle`、`data-star-music-player-loop`、`data-star-music-player-mute`、`data-star-music-player-playlist-toggle`、`data-star-music-player-playlist`、`data-star-music-player-list`、`data-star-music-player-track`、`data-star-music-player-eq`、`data-star-music-player-disc`、`data-star-music-player-tonearm`、`data-star-music-player-pill`、`data-star-music-player-pill-toggle`、`data-star-music-player-pill-title`、`data-star-music-player-pill-controls`、`data-star-music-player-dots`、`data-star-music-player-pulse`、`data-star-music-player-swap`、`data-star-music-player-empty`、`data-star-music-player-audio`、`data-star-motion`（另带 `data-variant`、`data-size`、`data-playing`、`data-animated`；胶囊与列表另带 `data-expanded`、`data-open`） |
| `notification-badge` | `data-star-notification-badge`、`data-star-badge-value` |
| `number-ticker` | `data-star-number-ticker`、`data-star-motion` |
| `page-header` | `data-star-page-header`、`data-star-page-header-row`、`data-star-page-header-breadcrumbs`、`data-star-page-header-main`、`data-star-page-header-eyebrow`、`data-star-page-header-title`、`data-star-page-header-description`、`data-star-page-header-actions`、`data-star-page-header-meta` |
| `page-loader` | `data-star-page-loader`、`data-star-page-loader-bar`、`data-star-motion`（另带 `data-phase`、`data-tone`、`data-fixed`、`data-animated`、`data-controlled`） |
| `page-transition` | `data-star-page-transition`、`data-star-page-transition-current`、`data-star-page-transition-leaving`、`data-star-motion`（另带 `data-variant`、`data-direction`、`data-switching`、`data-animated`、`data-back`） |
| `pagination` | `data-star-pagination`、`data-star-pagination-pill`（当前页高亮块，靠 `transform` 滑动）、`data-star-motion` |
| `popover` | `data-star-popover`、`data-star-popover-body`、`data-star-popover-scroll`、`data-star-popover-arrow`、`data-star-scroll` |
| `progress` | `data-star-progress`、`data-star-motion` |
| `qr-code` | `data-star-qr-code`、`data-star-qr-code-frame`、`data-star-qr-code-label`、`data-star-qr-code-image`、`data-star-qr-code-fallback`、`data-star-motion` |
| `radio-group` | `data-star-radio-group`、`data-star-radio`、`data-star-motion` |
| `rate` | `data-star-rate`、`data-star-rate-item`（单颗星，另带 `data-pop` 落点回弹标记） |
| `route-progress` | `data-star-route-progress`、`data-star-motion`（另带 `data-state`、`data-position`、`data-tone`） |
| `scroll-area` | `data-star-scroll`、`data-star-scroll-area` |
| `segmented` | `data-star-segmented`、`data-star-segmented-indicator`、`data-star-motion` |
| `select` | `data-star-select`、`data-star-select-trigger`、`data-star-select-panel`、`data-star-select-option`、`data-star-scroll` |
| `separator` | `data-star-separator` |
| `share-panel` | `data-star-share-panel`、`data-star-share-panel-body`、`data-star-share-panel-poster`、`data-star-share-panel-link`、`data-star-share-panel-channels`、`data-star-share-panel-channel`、`data-star-share-panel-extra`、`data-star-scroll` |
| `share-poster` | `data-star-share-poster`、`data-star-share-poster-preview`、`data-star-share-poster-image`、`data-star-share-poster-fallback`、`data-star-share-poster-actions`、`data-star-share-poster-download`、`data-star-motion` |
| `shimmer-text` | `data-star-shimmer-text` |
| `shine-border` | `data-star-shine-border`、`data-star-shine-inner`、`data-star-shine-layer` |
| `skeleton` | `data-star-skeleton` |
| `spinner` | `data-star-spinner`、`data-star-spinner-icon`（真正旋转的图标层）、`data-star-motion` |
| `spotlight-card` | `data-star-spotlight-card`、`data-star-motion` |
| `sortable` | `data-star-sortable`、`data-star-sortable-handle`、`data-star-scroll` |
| `sortable-board` | `data-star-sortable-board`、`data-star-sortable-board-column`、`data-star-sortable-board-list`、`data-star-sortable-handle`、`data-star-scroll` |
| `sortable-tree` | `data-star-sortable-tree`、`data-star-sortable-handle`、`data-star-tree-row`、`data-star-tree-ghost`、`data-star-tree-drop-line`、`data-star-motion` |
| `split-pane` | `data-star-split-pane`、`data-star-split-pane-first`、`data-star-split-pane-second`、`data-star-split-pane-divider`、`data-star-split-pane-handle`、`data-star-motion` |
| `split-pane`（移动版） | `data-star-split-panel` |
| `stack` | `data-star-stack` |
| `stagger` | `data-star-stagger` |
| `stat` | `data-star-stat`、`data-star-stat-head`、`data-star-stat-label`、`data-star-stat-icon`、`data-star-stat-value-row`、`data-star-stat-value`、`data-star-stat-trend`、`data-star-stat-description` |
| `steps` | `data-star-steps`、`data-star-steps-row`、`data-star-steps-item`、`data-star-steps-connector` |
| `style-pack-provider` | `data-star-style-packs` |
| `success-check` | `data-star-success-check`、`data-star-check-mark` |
| `switch` | `data-star-switch`、`data-star-switch-thumb`、`data-star-motion` |
| `swap-transition` | `data-star-swap-transition`、`data-star-swap-transition-current`、`data-star-swap-transition-leaving`、`data-star-motion`（另带 `data-variant`、`data-switching`、`data-locked-height`、`data-animated`） |
| `table` | `data-star-table`、`data-star-table-toolbar`、`data-star-table-result-count`、`data-star-table-scroll`、`data-star-table-element`、`data-star-table-head`、`data-star-table-body`、`data-star-table-row`、`data-star-table-th`、`data-star-table-td`、`data-star-table-check`、`data-star-table-expand`、`data-star-table-expand-row`、`data-star-sort-icon`、`data-star-scroll` |
| `tabs` | `data-star-tabs`、`data-star-tabs-list`、`data-star-tabs-trigger`、`data-star-tabs-panel`、`data-star-tabs-content`、`data-star-tabs-indicator`、`data-star-scroll` |
| `tag` | `data-star-tag`、`data-star-tag-dot`（另带 `data-variant` / `data-size` / `data-color`） |
| `textarea` | `data-star-textarea`、`data-star-motion` |
| `theme-provider` | `data-star-theme`、`data-star-theme-provider`、`data-star-scope`、`data-star-palette`、`data-star-shape`、`data-star-surface`、`data-star-surface-boundary` |
| `theme-provider`（组件根） | `data-star-theme-provider` |
| `theme-toggle` | `data-star-theme-toggle`、`data-star-theme-toggle-thumb`、`data-star-motion`（另带 `data-variant`、`data-theme`、`data-dark`、`data-size`、`data-reveal`） |
| `time-picker`（时间列） | `data-star-scroll`、`data-star-motion`（另带 `data-time-column`） |
| `time-picker` | `data-star-time-picker`、`data-star-picker-panel`、`data-star-scroll` |
| `time` | `data-star-time` |
| `timeline` | `data-star-timeline`、`data-star-timeline-item`、`data-star-timeline-axis`、`data-star-timeline-content`、`data-star-timeline-time`、`data-star-timeline-pending`、`data-star-timeline-dot`（待办呼吸点） |
| `title` | `data-star-title` |
| `toast` | `data-star-toast`、`data-star-toast-icon`、`data-star-toast-content`、`data-star-toast-title`、`data-star-toast-description`、`data-star-portal` |
| `toolbar` | `data-star-toolbar`、`data-star-toolbar-inner`、`data-star-scroll` |
| `tooltip` | `data-star-tooltip`、`data-star-motion` |
| `tilt-card` | `data-star-tilt-card`、`data-star-motion` |
| `typewriter` | `data-star-typewriter`、`data-star-caret` |
| `upload` | `data-star-upload`、`data-star-upload-drop`（拖拽区，另带 `data-dragging`）、`data-star-motion` |

## 四、共享 JS 钩子

除了 `data-star-*` 属性，`src/hooks` 里还有几个会被多个组件复用的行为钩子。
它们从包根导出，调用方也可以直接用。

| 钩子 | 作用 | 为什么必须共用 |
|---|---|---|
| `useBodyScrollLock(active)` | 锁 `body` 滚动，卸载或 `active` 转假时释放 | 直接写 `body.style.overflow` 在多个浮层叠加时会把页面永久锁死：后开的浮层记下的「原值」是前一个写入的 `hidden`。这里用引用计数，第一个持有者记原值，最后一个释放者才还原 |
| `acquireBodyScrollLock()` | 上锁并返回释放函数，用于不能在组件里调 hook 的场景 | 同上，与 `useBodyScrollLock` 共用同一份计数 |
| `useVisualViewportFit(ref, active)` | 软键盘适配：把可视视口高度与上偏移写成元素上的 `--star-vvh` / `--star-vvt`，卸载或键盘收起即清理 | `dvh` 只响应地址栏伸缩，键盘弹出时布局视口不变，固定定位的浮层容器仍按整屏布局，底部面板与固定 footer 被压在键盘下面。浮层容器用 `height: var(--star-vvh, 100dvh)` + `margin-top: var(--star-vvt, 0)` 消费：变量缺失时回退值生效，桌面 / jsdom 无 `visualViewport`，行为与不挂钩子一致。`Dialog` / `Drawer`（overlay）已内置 |
| `useDragDismiss({ side, enabled, threshold, onDismiss })` | 抽屉 / 弹层拖拽收起：收拢「按下 → 移动 → 松手」与阈值 / 速度判断，返回位移、拖拽态、指针事件处理器与 `consumeSkipExit` | 拖拽实现分散在抽屉与弹层时，容易出现方向 / 阈值不一致、松手回弹假动作与卸载后仍回调；共用一个 hook 让关闭方向、阈值与跳过退场标志保持一致 |
| `useControllableState` | 受控 / 非受控双模式状态 | 避免每个组件各写一套 `value` + `defaultValue` + `onChange` 分支 |
| `useInView` | 元素进入视口 | 入场动画统一入口，自带 `once` 与清理 |
| `useTypewriter({ text, texts, intervalMs, stepChars, enabled, replayKey, onComplete, loop, pauseMs, deleteIntervalMs })` | 受控打字机播放状态：返回 `visibleText` / `done`，支持步进、重播键、循环播放与多句队列（`texts` 播完自动删空切下一句并循环） | `Typewriter` 组件是封闭渲染（自带光标与 a11y 结构、节奏固定），宿主要自定义文本渲染（如 sr-only 全文）、超时步进提速或完成回调时只能自己再写一套定时器——SSR 首帧全文、绘制前归零、减弱动效降级这些细节必然有人漏掉。逐字播放完成才触发 `onComplete`，跳过播放（禁用 / 减弱动效 / 空文本）不触发；`loop` 只在本轮真正走过逐字定时器后循环，减弱动效下保持全文不删除；传 `texts` 时无需 `loop`，多句自动轮播 |
| `revealTheme({ apply, origin })` | 以圆形揭幕的方式跑一次主题 / 配色切换 | 揭幕要「在浏览器新旧快照之间同步写 DOM」，还要管 `--star-theme-*` 变量与 `data-star-theme-reveal` 开关属性的收尾。各写一份必然有人漏掉收尾，表现为宿主自己的 View Transition 被残留属性顶掉 |
| `revealOriginOf(event)` | 把点击 / 键盘事件换算成揭幕原点 | 键盘触发的 `click` 坐标是 0，不换算圆会从视口左上角长出来 |
| `transitionSurface({ apply, from, to, transition })` | 在整页新旧快照之间执行一次材质替换 | 材质状态、根节点属性和 React 更新必须进同一次同步提交；材质包需要据此拿到临时钩子做像素、扫描或擦除效果 |
| `useSurfaceTransition({ surface, packs })` | 从目标材质包读取 `transition` 声明并调用 `transitionSurface`，同时返回 `isTransitioning` | 调用方无需重复查包、拼属性或自己写 `startViewTransition` |

相关导出类型（均从包根导出）：

- `UseControllableStateOptions`、`UseInViewOptions`
- `UseDragDismissOptions`、`DragDismissState`
- `UseSurfaceTransitionOptions`、`UseSurfaceTransitionChange`
- `UseTypewriterOptions`、`TypewriterState`
- `RevealOrigin`、`RevealThemeOptions`
- `TransitionSurfaceOptions`

`useBodyScrollLock` / `acquireBodyScrollLock` 与 `useVisualViewportFit` 没有额外的公开类型。

揭幕在库里**只有一份实现**：`src/lib/reveal.ts` + `base/effects.css` 里
`html[data-star-theme-reveal]::view-transition-*` 那组规则。`ThemeToggle` 的 `reveal`
样式与调用方自己的主题 / 配色切换都调 `revealTheme`，不要另写 `startViewTransition`，
也不要在应用样式里无条件写 `::view-transition-*`——那是全局伪元素，
会和宿主抢同一个动画，表现为圆心跑偏或动画突然消失。

材质替换沿用同一个仲裁器。新增材质动画时调用 `transitionSurface` 或
`useSurfaceTransition`，不要另起一份 `startViewTransition`；二者会互相接管，
并在结束后统一清理根节点上的临时属性与 CSS 变量。

全屏遮罩、图片灯箱、抽屉这类「打开后不该滚页面」的浮层**一律走 `useBodyScrollLock`**，
不要各自写 `body.style.overflow`。

## 五、新增组件检查表

1. 根节点输出 `data-star-<component>`。
2. 每个可被换肤的部位都有 `data-star-<component>-<part>`，不漏内部滚动容器。
3. 状态走 `data-size` / `data-variant` / `data-tone` / `data-open` / `data-disabled`。
4. 颜色、圆角、阴影、字体、动效只写 `var(--star-*)`，不写 hex 与死值。
   阴影按语义选档，不要用 Tailwind 的 `shadow-sm/md/lg`：
   - `--star-shadow-raise`：贴着表面的小凸起（开关滑块、标签指示块、气泡）
   - `--star-shadow-card`：卡片
   - `--star-shadow-pop` / `float`：浮层 / 浮起面板

   `card` / `pop` 带负扩散，小元素上会算成空值；这类元素用 `raise`。
5. 组件不出现 `surface` / `tone` / `stylePacks` 分支；材质差异全部交给样式包。
6. 内部滚动区用 `ScrollArea` 或至少输出 `data-star-scroll`，让滚动条契约生效。
7. 测试断言关键钩子存在，防止后续重构把契约弄丢。
8. 锁页面滚动用 `useBodyScrollLock`，不要直接写 `body.style.overflow`。
9. 不写全局滚动位置（`window.scrollTo`）。路由与滚动恢复属于调用方。
10. 软的动效语言（弹性过冲、连续描线、浮入）要在硬质语言包里显式关掉：
    `pixel` / `brutal` / `comic` 用 `animation: none !important`，
    关描线时同时补 `stroke-dashoffset: 0`，否则勾会停在未描绘状态、直接看不见。
