# 变更记录

> 本文件只在发布版本（`chore(release)` 提交）时更新，非发版一律禁止修改；不设 `## [Unreleased]` 区块。版本号按语义化版本编号，格式遵循 Keep a Changelog 1.1.0。

## [0.20.0] - 2026-12-18

内置图标从 32 枚扩充到 64 枚，并把 Tag 扩展色与遮罩字面值收敛到令牌；九个超大组件文件完成内部拆分，公开导出、Props 与 `data-star-*` 钩子保持不变。新增可访问性冒烟与字面色值守卫测试。

### 新增 Added

- **内置图标 64 枚**：`ICON_NAMES` 新增 32 个名字——bookmark、code、download、edit、eye、eye-off、file、filter、folder、globe、image、layers、link、lock、mail、map-pin、pause、phone、play、refresh、save、send、share、shield、terminal、thumbs-down、thumbs-up、unlock、upload、volume、volume-x、zap；15 套内置材质经由 `deriveIconFamily` 自动覆盖全部 64 枚字形。
- **标签扩展色令牌**：`--star-tag-violet` / `--star-tag-pink` / `--star-tag-teal` / `--star-tag-orange` / `--star-tag-lime` / `--star-tag-amber` / `--star-tag-slate` 的默认值进入 `tokens.css`；`Tag` 只引用令牌，仍可用同名令牌覆写。
- **测试守卫**：新增 `tokens-color-literals.test.ts` 守卫组件与 `src/lib` 不写字面色值；新增 `a11y-smoke.test.tsx` 用 `axe-core` 做结构与 ARIA 冒烟（`axe-core` 仅作为仓库 devDependency）。

### 变更 Changed

- **九个组件内部拆分**：music-player、sortable-tree、calendar、image、table、chart、context-menu、popover、date-picker 拆为同目录子模块；公开入口、Props 与 `data-star-*` 钩子不变。
- **遮罩颜色走令牌**：`DotPattern` 渐隐遮罩与材质揭幕遮罩改用 `--star-shade-rgb`，不再写 `#000`。

### 升级与使用 Upgrading & Usage

- **安装**：`npm i @heikeson/starui@0.20.0`；peer 依赖未变（React ≥ 18.2，Tailwind CSS ≥ 4 仍只在使用 `styles.css` 时需要）。`axe-core` 只是仓库开发依赖，不会安装到使用方。
- **样式**：`styles.css` / `styles.standalone.css` 用法不变，既有令牌未改名或改语义；`tokens.css` 新增 7 个 `--star-tag-*` 默认值。
- **破坏性**：无；图标只增不减，公开组件、Props、子路径与 `data-star-*` 钩子保持兼容。
- **回滚**：锁回 `0.19.0`。

### 完整变更 Full Changelog

**Full Changelog**: [v0.19.0...v0.20.0](../../compare/v0.19.0...v0.20.0)

---

## [0.19.0] - 2026-12-18

修复表单控件宽度与 `className` / `style` 落点，并为 Select 增加 Dialog 内 portal 挂载、自定义 `portalContainer` 与按可视区自动翻转限高。公开 API 只增不减，`portalContainer` 为可选新增；取决于旧固有宽度的布局需要显式设置宽度。

### 新增 Added

- **Select Dialog 内 portal 挂载**：新增可选 `portalContainer`；不传时 `ScopedPortal` 优先进入最近 Dialog 上下文或打开的 `<dialog>`，找不到时回落 `document.body`。`popup="portal"` 在 Dialog 内改用 `fixed` 挂到当前 dialog，留在 top layer 中，不再被遮罩、footer 或 dialog 自身遮挡。
- **Select 自动翻转与限高**：inline 面板按最近滚动 / 裁切祖先的可视空间自动上下翻转并限制高度；Dialog 内 portal 面板按对话框内部裁切区翻转限高，滚动时继续跟随触发器。

### 修复 Fixed

- **Select 在 Dialog 底部被裁切**：inline 面板不再被滚动容器裁掉，portal 面板不再落到 `body` 后被顶层 `<dialog>` 遮住；选择、Esc、点击外部关闭与焦点归还保持一致。Esc 只收起 Select，不连带触发原生 dialog 关闭。
- **选择器宽度模型**：`Select` / `DatePicker` / `TimePicker` / `DateTimePicker` 默认撑满容器并移除固定 `min-w-*`，文本槽位按可用宽度省略，多选 chip 不再撑宽触发器。
- **`className` / `style` 落点**：`Input` / `Textarea` / `Checkbox` 的 `className` 与 `style` 只作用于组件根节点，不再复制到原生输入元素；`Input` 带前后缀或附加区时 `width` 作用于外层整体，高度仍由输入框本体承担。
- **Pagination 每页条数宽度**：每页条数选择器恢复固定宽度，长标签不再挤压或撑破布局。

### 变更 Changed

- **预览与文档**：Dialog 演示底部新增 portal 与 inline 两种 Select 复现场景；同步 `README.md` / `README.en.md`、`docs/contracts.md`、`docs/hooks.md`、`playground/public/skill.md` 与 Select API 英文说明。

### 升级与使用 Upgrading & Usage

- **安装**：`npm i @heikeson/starui@0.19.0`；peer 依赖未变（React ≥ 18.2，Tailwind CSS ≥ 4 仍只在使用 `styles.css` 时需要）。
- **样式**：`styles.css` / `styles.standalone.css` 用法不变，未新增或改名令牌；`Select` 与日期时间选择器默认 `w-full` 并移除固定最小宽度，依赖旧固有宽度的位置请用 `className="w-48"` 等显式限宽。
- **破坏性**：无；`portalContainer` 为可选新增，原有公开导出、Props 与 `popup` 用法保持兼容。
- **回滚**：锁回 `0.18.0`。

### 完整变更 Full Changelog

**Full Changelog**: [v0.18.0...v0.19.0](../../compare/v0.18.0...v0.19.0)

---

## [0.18.0] - 2026-12-17

新增五种样式音乐播放器组件，并完成一轮组件动画细节打磨（拖拽跟手、退场不重播、减弱动效与 `data-star-motion` 钩子补齐）。全部为新增能力与动效修正，已发布 API 无删除或改名；升级后旧代码保持原样即可。

### 新增 Added

- **MusicPlayer 音乐播放器**：新增 `MusicPlayer`，提供 `default` 标准、`compact` 紧凑、`vinyl` 黑胶、`card` 歌单卡片、`pill` 悬浮胶囊五种样式；`index` / `playing` / `progress` / `volume` / `muted` / `loop` / `shuffle` / `playlistOpen` / `expanded` 均支持受控与非受控；传入 `src` 走真实 `<audio>`，不传按 `duration` 模拟推进；进度与音量滑条支持指针拖拽与键盘（方向键 / PageUp / PageDown / Home / End）；曲目为空渲染空态，封面缺失或加载失败回退令牌配色音符。
- **播放器动效**：黑胶唱片随播放旋转、唱臂落下，均衡器与胶囊三点播放时跳动，曲目切换上浮淡入，播放列表以 `grid-template-rows` 展开，播放时胶囊外圈显示呼吸光环；`animated={false}` 或 `prefers-reduced-motion` 下全部静止。
- **胶囊交互**：`pill` 样式点击胶囊本体在收起 / 展开间切换，不附加额外悬浮按钮；收起时控制区 `inert` + `aria-hidden`，焦点自动退回胶囊切换按钮；窄至 320px 不溢出。

### 修复 Fixed

- **Carousel 拖拽跟手**：拖拽时按指针位移实时移动轨道，非循环首尾加 0.3 阻尼；松手后按阈值切页。
- **Dialog / Drawer 拖拽松手重播入场**：拖拽过后面板保持内联 `transform`，松手回弹不再重新触发入场动画。
- **LoadingOverlay 退场拦截点击**：淡出期间仅在 `visible` 时拦截指针事件，退场过程中不再挡住下层操作。
- **PageLoader 减弱动效空等**：关闭动画或 `prefers-reduced-motion` 时直接收起并归零，不再空等两段定时器。
- **Typewriter 多段末段行为**：多段文本无 `loop` 时播完最后一段即停；文本替换后光标立即回到第一段，不再停在旧段索引。
- **HoldToConfirm / ShimmerText 减弱动效**：填充条改用 `scaleX` 推进避免逐帧改宽度；减弱动效下流光文字停止扫光并还原为普通文字；按压缩放改为 `motion-safe`。
- **Popover 入场原点**：按出现方向与对齐方式设置 `transform-origin`，面板从贴近触发器的一侧展开而不是从中心胀开。

### 变更 Changed

- **Segmented 滑块**：选中块改用共享 `layoutId` 的 `motion` 弹簧滑块，减少手写测量与 ResizeObserver；`wrap` 多行或关闭动效时回退静态高亮。
- **动效令牌统一**：多个 `motion` 过渡改用 `DURATION` / `timed()` 与 `SPRING_SOFT`，并补齐 `data-star-motion` 钩子与 `docs/hooks.md` 登记。
- **文档与预览**：`README.md` / `README.en.md`、`docs/contracts.md`、`docs/hooks.md`、`playground/public/skill.md` 与预览站同步收录 MusicPlayer，组件数更新为 101。

### 升级与使用 Upgrading & Usage

- **安装**：`npm i @heikeson/starui@0.18.0`；peer 依赖未变（React ≥ 18.2，Tailwind CSS ≥ 4 仍只在用 `styles.css` 时需要）。
- **样式**：`styles.css` / `styles.standalone.css` 用法不变；新增 MusicPlayer 专用动效样式（唱片旋转、均衡器、曲目切换、三点、光环），未新增或改名令牌。
- **破坏性**：无；新增组件与动效修正均不影响现有调用。
- **回滚**：锁回 `0.17.1`。

### 完整变更 Full Changelog

**Full Changelog**: [v0.17.1...v0.18.0](../../compare/v0.17.1...v0.18.0)

---

## [0.17.1] - 2026-12-15

修复 0.17.0 发布前校验发现的问题；0.17.0 未成功发布到 npm，直接安装 0.17.1 即可获得完整的 0.17.0 能力。

### 修复 Fixed

- **Progress 行内时长丢失**：`duration` 写回 `--star-progress-duration`，恢复传值生效。
- **Input 原生形态宽度/高度失效**：无前后缀、无计数时不经过外层容器的 `<input>` 分支现在同样应用 `width` / `height`。
- **宽高同时 auto 约束**：`width="auto"` 时 `height="auto"` 不再被写进行内样式，正确回落 `size` 档位。
- **Windows 下 `npm test` 无法启动**：启动脚本统一盘符大小写，避免 Vitest 小写盘符路径加载出两份运行时实例。

### 升级与使用 Upgrading & Usage

- **安装**：`npm install @heikeson/starui@0.17.1`。
- **视觉与兼容**：默认配色、代码块配色、Pagination 默认几何与 `Input` 宽高语义同 0.17.0；升级前请按 0.17.0 说明检查默认主题、分页与 `Input` 的 `width` / `height` 用法。
- **回滚**：锁回 `0.16.0`。

### 完整变更 Full Changelog

**Full Changelog**: [v0.17.0...v0.17.1](../../compare/v0.17.0...v0.17.1)

---

## [0.17.0] - 2026-12-15

默认配色与分页几何更新，同时为常用控件补齐可编程宽高和数字尺寸。升级前请检查默认视觉；新增的 `width` / `height` 不传时仍按原 `size` 档位渲染。

### 新增 Added

- **宽高自定义**：`Button` / `Tag` / `Input` 新增 `width` / `height`，支持 px 数字、任意 CSS 长度与 `auto`；`height` 优先于 `size`，宽度为 auto 时忽略 `height="auto"`，不允许宽高同时 auto；同步导出 `ControlExtent`、`controlExtentStyle` 与 `isAutoExtent`。
- **数字尺寸扩展**：`Pagination` 新增 `size`；`Badge` / `NotificationBadge` / `Icon` / `Checkbox` / `RadioGroup` / `Switch` / `Progress` / `Steps` / `ThemeToggle` / `Toolbar` / `Title` / `Countdown` / `NumberTicker` / `Accordion` / `Breadcrumb` / `Label` / `Timeline` 支持数字尺寸；`Dialog` / `Command` / `FormDialog` 支持数字面板宽度。
- **Pagination 方形页码**：页码、箭头、省略号统一为当前尺寸的方形，新增 `size` 与 `--star-pagination-size`。

### 变更 Changed

- **默认配色**：默认与 `teal` 令牌改为更鲜艳的青绿主色、冷调中性色和高饱和状态色，暗色改为近黑底；`CodeBlock` 的默认 `midnight` / `paper` 语法色同步。
- **Pagination 默认几何**：默认页码按钮从“内容宽 × 36px”改为 36×36；每页条数选择器宽度修正为 64px。
- **Input 宽高语义**：`Input` 的 `width` / `height` 现在是布局属性，原生同名属性不再透传给内层 `<input>`；需要原生尺寸时请改用 `style` 或自定义属性。
- **尺寸类型扩展**：多个组件的 `size` 类型新增 `number`；普通调用无影响，对 `size` 做穷尽类型判断的消费方需要补 `number` 分支。

### 修复 Fixed

- **Pagination 挤压与撑宽**：页码按钮不再被文字压成窄条，箭头、省略号与页码共享同一方形尺寸；每页条数选择器的宽度覆盖重新指向真实触发器。
- **控件内容挤压**：常用控件统一按档位/数字尺寸渲染，长内容只影响可配置宽度，不再隐式改变档位高度。

### 升级与使用 Upgrading & Usage

- **安装**：`npm install @heikeson/starui@0.17.0`。
- **视觉检查**：默认色板、状态色、代码块配色与 Pagination 默认几何均有变化，升级后请检查使用默认主题与分页的页面。
- **Input 宽高**：如果此前依赖原生 `width` / `height` 属性，请改用 `style={{ width, height }}` 或在业务层包一层容器。
- **TypeScript**：若对组件 `size` 做穷尽判断，需要新增 `number` 分支；只使用预设档位的代码无需改动。
- **回滚**：锁回 `0.16.0`；`width` / `height` / 新增数字尺寸在旧版不存在，回滚时同步移除这些用法。

### 完整变更 Full Changelog

**Full Changelog**: [v0.16.0...v0.17.0](../../compare/v0.16.0...v0.17.0)

---

## [0.16.0] - 2026-12-15

新增预览站中英双语、组件 API 英文语言包与样式包英文字段，全部为可选的仓库内或新增元信息，现有组件调用与默认行为不变；升级无需改动现有代码。

### 新增 Added

- **预览站双语**：顶栏新增中 / EN 切换，覆盖导航、概览、安装指南、组件页外壳、配色面板与无障碍标签，以及 100 个组件 Demo 的示例文案；语言选择持久化到 `localStorage` 并同步页面标题与 `html lang`。
- **API 英文语言包**：每个组件目录新增 `api.i18n.json`，API 插件自动合并为英文说明；预览站英文模式下 API 卡片、表格与筛选均显示或匹配英文，未收录字段回落中文。当前覆盖 100 个组件、125 个接口、1155 个字段；该文件只服务预览站，不导出也不进入 npm 包。
- **样式包英文字段**：`StarStylePack` 新增可选 `labelEn` / `descriptionEn`；15 套内置样式包与预览站蓝图示例补齐英文名称和说明，配色面板与图标实验室按当前语言展示。
- **英文 README**：新增 `README.en.md`，中文 README 顶部提供语言切换入口，发布包同步包含英文 README。

### 变更 Changed

- **文档与校验补齐**：补全主题令牌、组件钩子与公开契约文档中的中英文字段和目录约定；组件交互与状态测试扩充；构建产物增加外部依赖与体积门禁校验。

### 升级与使用 Upgrading & Usage

- **组件**：无需改动，新增的 `StarStylePack.labelEn / descriptionEn` 均为可选。升级命令 `npm install @heikeson/starui@0.16.0`。
- **配置与依赖**：无新增运行时依赖、环境变量或样式令牌。
- **发布包**：npm 包新增 `README.en.md`；`api.i18n.json`、预览站与测试不随包发布。
- **回滚**：锁回 `0.15.0`。

### 完整变更 Full Changelog

**Full Changelog**: [v0.15.0...v0.16.0](../../compare/v0.15.0...v0.16.0)

---

## [0.15.0] - 2026-12-13

四个组件新增能力、一处材质包定位修复与三条契约补充，全部为可选能力，默认行为不变；升级无需改动现有调用。

### 新增 Added

- **Tabs 无外壳变体**：`TabsList` 新增 `variant="plain"`，去掉灰底外壳只留条目样式，适配个人中心侧栏这类「卡片里再套导航」的场景；触发器内容支持折行，长标签不再溢出。
- **IconButton 角标**：新增 `badge`，数字 / 短文本渲染在按钮右上角外沿；角标由按钮外层的相对容器承载，材质包的 `overflow: hidden`（玻璃层）不再裁切角标。
- **Toast 命令式调用**：根入口新增 `toast()`，任何客户端模块（store、工具函数）可直接弹提示，无需组件上下文；`ToastProvider` 未挂载时最多排队 10 条，挂载后按序补发。
- **useTypewriter 多句队列**：新增 `texts`，播完一句、停顿、逐字删除后自动切下一句并循环（无需 `loop`），每轮播完各触发一次 `onComplete`。
- **ContextMenu 全文档模式**：新增 `mode="global"`，监听整篇文档的右键与长按并在指针处打开，适配全站右键菜单；配套 `shouldOpen`（返回 false 保留浏览器原生菜单）、`renderHeader`（顶栏插槽，其后自动补分隔线）、`itemClassName` / `separatorClassName`（高亮配色与分隔线样式可覆盖）；长按打开后 700ms 内同手势残留的 `contextmenu` 自动吞掉。

### 修复 Fixed

- **材质包下按钮偏移**：liquid-glass / cel / pixel / sketch / tech 五包给按钮的定位与位移规则（`position: relative`、`translate: 4px 4px` 等）会覆盖宿主用于居中的 `translate: -50%`，导致悬浮按钮、Hero 向下按钮在材质下跑偏。现在这些规则统一追加 `:not(.absolute):not(.fixed):not(.sticky)` 为宿主显式定位让位，并去掉对宿主属性的 `!important`。
- **ContextMenu 打开即高亮首项**：打开时焦点改为落在面板容器上，不预设首项高亮，首次按方向键才进入条目序列；Esc / 外侧点击 / 滚动关闭行为不变。

### 变更 Changed

- **契约文档补齐**：`docs/contracts.md` 新增三条——`IconButton` 角标的 DOM 层级约定、`ContextMenu` `mode="global"` 的接管与放行契约、材质包按钮位移 / 定位必须为宿主显式定位让位的约定（新材质包照抄内置五包写法）。

### 升级与使用 Upgrading & Usage

- **组件**：无需改动，新增能力全部可选。升级命令 `npm install @heikeson/starui@0.15.0`。
- **样式**：无新增令牌；自绘材质包请对照 `docs/contracts.md` 的位移让位约定检查按钮规则。

### 完整变更 Full Changelog

**Full Changelog**: [v0.14.1...v0.15.0](../../compare/v0.14.1...v0.15.0)

---

## [0.14.1] - 2026-12-12

五个组件的用法局限修复：Tabs 纯导航在窄容器被强制横排、Segmented 多选项压缩截断、Card 固定裁切、Checkbox 命中区过小、Popover 触发器外观不可去掉。新增能力全部可选，默认行为不变。

### 新增 Added

- **Tabs 降级开关**：`Tabs` 新增可选 `responsive`。不传为自动——只有带 `TabsContent` 面板的纵向 Tabs 在 ≤26rem 容器里折回顶部横向标签栏，纯导航（只渲染 `TabsList`）保持纵向列表；`true` 强制降级，`false` 强制不降级。
- **Segmented 换行**：新增 `wrap`，选项超出单行容量时排成多行网格、标签完整折行，滑块动画自动关闭（绝对定位滑块只描述单行位置）。
- **Card 溢出控制**：新增 `overflow="hidden" | "visible"`，卡内浮层或滚动列表可溢出显示，不再被固定的圆角裁切。
- **Checkbox 命中区**：新增 `hitArea`，视觉仍是 16px 方块，`::after` 把触控命中区扩到 ≥44×44。
- **Popover 触发器外观**：新增触发器 `variant="default" | "bare"`，`bare` 去掉边框 / 圆角 / 底色 / 字重，外观交给宿主（如页眉导航项）。

### 修复 Fixed

- **窄侧栏纵向导航被强制横排**：原降级规则只判断 `data-orientation="vertical"`，纯导航 Tabs 在 190px 级侧栏里被折成一行横向标签并裁切（如个人中心左侧导航只剩前两项）。现在降级条件由 `:has([data-star-tabs-panel])` 决定，无面板的纵向导航不再受影响。

### 升级与使用 Upgrading & Usage

- **组件**：无需改动，全部为可选能力，需要时传对应 prop。升级命令 `npm install @heikeson/starui@0.14.1`。
- **样式**：沿用 `styles.css` / `styles.standalone.css`，无新增令牌；`data-responsive` 与 `::after` 命中区随组件类生效。

### 完整变更 Full Changelog

**Full Changelog**: [v0.14.0...v0.14.1](../../compare/v0.14.0...v0.14.1)

---

## [0.14.0] - 2026-12-12

新增圆角槽位、分页链接形态、字体图标、打字机与软键盘适配钩子、浮层外壳定制，全部是可选能力，旧调用无需改动；唯一视觉变化是窄屏分页按钮放大到 44px。

### 新增 Added

- **控件圆角槽位**：`Input` / `Textarea` 新增 `radius`（`sm / md / lg / full` 或任意 CSS 长度），与 `Button` 的 `radius` 共用同一套槽位与令牌映射，材质包改 `design.radius` 后三者一起跟随，无需逐包适配。
- **分页链接形态**：`Pagination` 新增 `hrefBuilder`，提供后页码与上一页 / 下一页渲染为 `<a href>`（无 JS 可跳转、可被抓取），不再触发 `onPageChange`；同时新增 `totalPages`，可直接指定总页数并优先于 `total` / `pageSize` 的换算。
- **字体图标**：`Icon` 新增 `font`，传入字体类名（如自托管 FontAwesome 的 `fa-solid fa-house`）即按 `<i>` 渲染字形并跳过内置 SVG 解析，尺寸与色调沿用原有属性。
- **打字机钩子**：新增 `useTypewriter`，只输出播放状态（`visibleText` / `done`），文本与无障碍结构由宿主组装；首帧输出全文保证 SSR 可读，客户端绘制前归零，减弱动效与禁用时直接显示全文且不触发 `onComplete`。
- **打字机循环播放**：`useTypewriter` 支持 `loop` / `pauseMs` / `deleteIntervalMs`，每轮播完停顿后逐字删除再重打，`onComplete` 每轮触发一次。
- **软键盘适配钩子**：新增 `useVisualViewportFit(ref, active)`，浮层展开时把可视视口高度与上偏移写成元素上的 `--star-vvh` / `--star-vvt`，收起或键盘隐藏即清理；无 `visualViewport` 的环境保持回退值。`Dialog` 与 `Drawer`（overlay）已内置，键盘弹出时居中面板上移、贴底面板抬到键盘上方。
- **浮层外壳定制**：`PopoverContent` 新增 `bodyClassName`，可覆盖面板本体的圆角 / 边框 / 底色 / 内边距 / 阴影以还原宿主自有浮层规格；`className` 仍只作用于定位层。

### 变更 Changed

- **分页移动端触控尺寸**：窄屏（`max-sm`）下页码与上一页 / 下一页按钮由 36px 放大到 44px 见方，桌面尺寸不变。

### 升级与使用 Upgrading & Usage

- **安装**：`npm i @heikeson/starui@0.14.0`；peer 依赖未变（React ≥ 18.2，Tailwind CSS ≥ 4 仍只在用 `styles.css` 时需要）。
- **样式**：`styles.css` / `styles.standalone.css` 用法不变，本次未新增或改名令牌；`useVisualViewportFit` 只往浮层元素写 `--star-vvh` / `--star-vvt` 供内置样式消费，宿主无需配置。
- **破坏性**：无；新增属性与钩子均可选，窄屏分页按钮由 36px 加到 44px 属视觉变化。
- **回滚**：锁回 `0.13.1`。

### 完整变更 Full Changelog

**Full Changelog**: [v0.13.1...v0.14.0](../../compare/v0.13.1...v0.14.0)

---

## [0.13.1] - 2026-12-12

恢复确认弹窗的点遮罩与下拉关闭默认行为，并开放为可配置属性。默认交互回到 0.12.0 的习惯，升级后无需改动。

### 变更 Changed

- **确认弹窗关闭行为**：0.13.0 将点遮罩与下拉关闭设为一律禁用，限制过度；现恢复默认开启，并新增 `closeOnBackdrop` / `dragToClose` 属性（`ConfirmDialog` 与 `confirm()` 均可配置）。提交中（loading）仍不响应任何关闭路径。

### 升级与使用 Upgrading & Usage

- **安装**：`npm i @heikeson/starui@0.13.1`；依赖未变，新增的 `closeOnBackdrop` / `dragToClose` 都在需要时再传。
- **回滚**：锁回 `0.13.0`。

### 完整变更 Full Changelog

**Full Changelog**: [v0.13.0...v0.13.1](../../compare/v0.13.0...v0.13.1)

---

## [0.13.0] - 2026-12-12

确认弹窗重新设计：内容合为单一分组、去掉头区与分隔线、危险操作以 `alertdialog` 强提醒且只允许按钮关闭；卡片悬浮补齐到全部 15 套材质包；动效令牌新增状态层并给表格行提供进场动画。`Dialog` 只新增可选属性，旧调用不受影响。

### 新增 Added

- **确认弹窗重构**：图标与标题 / 描述 / 补充内容合为单一分组，无头区、无分隔线、尺寸收窄至 sm；危险语气改用 `role="alertdialog"`，点遮罩与下拉关闭一律禁用（仅按钮与 Esc 关闭），打开时焦点先落在取消。
- **弹层无头模式**：`Dialog` 的 `title` 改为可选，新增 `ariaLabel` / `role` 属性；`title` 不传时头区不渲染，body 为空时不再输出空内容区。
- **卡片悬浮全覆盖**：`tech`（描边泛蓝光 + 四角括号点亮）与 `plain`（仅描边加深、零投影）补齐悬浮样式，15 套材质包全部具备卡片悬浮反馈。
- **动效令牌**：新增 M3 状态层 `--star-state-hover (8%)` / `--star-state-press (10%)`；`Table` 新增 `rowMotion` 行进场动画（淡入并上浮 4px，默认关）；`docs/theming.md` 增补动效令牌语义表。

### 修复 Fixed

- **确认弹窗关闭闪空壳**：`ConfirmProvider` 在退场动画期间提前清空内容，面板带着空壳播完动画；现冻结上一份请求内容直到退场结束，连续调用不受影响。
- **评论徽标字号**：`待审核 / 未通过` 徽标的字号令牌在 Tailwind v4 中被解析为颜色，实际渲染 16px、比昵称还大；改用 `text-(length:)` 显式类型提示恢复设计值 10px。

### 升级与使用 Upgrading & Usage

- **安装**：`npm i @heikeson/starui@0.13.0`；依赖未变；新增两档状态层令牌（`--star-state-hover` / `--star-state-press`），15 套材质包内置，宿主不用配。
- **回滚**：锁回 `0.12.0`；唯一行为变更是确认弹窗不再响应点遮罩与下拉关闭，如有依赖请改用取消按钮或 Esc。

### 完整变更 Full Changelog

**Full Changelog**: [v0.12.0...v0.13.0](../../compare/v0.12.0...v0.13.0)

---

## [0.12.0] - 2026-12-12

新增六个面向博客场景的组件（分享面板、分享海报、二维码、评论列表、对话、路由进度条），按钮开放配色槽位并给 15 套材质包补齐状态色。全部为新增能力，已发布 API 无删除或改名；升级后旧代码保持原样即可。

### 新增 Added

- **分享组件**：`SharePanel` 无遮罩双栏分享弹层（渠道按钮复用 `Button`，支持 `onClose` / `url` / `posterEnabled` / `onShared`）、`SharePoster` 海报预览与下载、`QRCode` 四态二维码（支持 `state` / `dataUrl` / `onBack`）。
- **互动组件**：`CommentList` 扁平化评论列表（根卡片 + 虚线平铺回复 + 统一缩进 + 待审核徽标）、`ChatList` / `ChatMessage` 对话列表。
- **导航组件**：`RouteProgress` 视口边缘路由进度条，不传 `active` 时自动监听同源导航。
- **按钮配色槽位**：`Button` 新增 `color`，支持 `primary / success / warning / danger / info` 五槽位与任意品牌色；槽位色经 `--star-btn-bg / hover / fg / ring` 交给材质包，不传时渲染不变。
- **材质包状态色**：15 套材质包补齐 success / warning / info 的 `hover / fg / ring` 子令牌；geometric / comic / cel / macos / liquid-glass / clay 的按钮填充接入槽位变量，`plain` 走全局默认。

### 修复 Fixed

- **macOS 危险按钮**：原被通用半透明底规则盖成与主色一致；现按系统红实心显示（`#FF453A`），仅调整选择器优先级，颜色令牌未变。
- **液态玻璃危险按钮**：同因退回玻璃底色；现恢复红色玻璃染色并保留折射与高光。

### 升级与使用 Upgrading & Usage

- **安装**：`npm i @heikeson/starui@0.12.0`；依赖未变；六个新组件走子路径按需引入（如 `@heikeson/starui/share-panel`），`Button` 不传 `color` 时沿用旧外观。
- **回滚**：锁回 `0.11.1`；新增组件不引入即无影响，`Button` 未传 `color` 时渲染与旧版逐像素一致。

### 完整变更 Full Changelog

**Full Changelog**: [v0.11.1...v0.12.0](../../compare/v0.11.1...v0.12.0)

---

## [0.11.1] - 2026-12-11

npm 包不再只含产物：使用文档、公开契约与变更记录随包安装，离线也能查到引入方式、钩子清单与升级说明。没有公开 API 变更，升级后旧代码不需要改。

### 新增 Added

- **包内文档索引**：新增 `docs/README.md`，按「使用 / 公开契约 / 其他」列出随包文档、根 README 入口与发布包结构。

### 变更 Changed

- **发布包内容**：`package.json#files` 从只含 `dist` 扩到 `README.md`、`CHANGELOG.md`、`LICENSE` 与 `docs/` 下的快速开始、契约、钩子、主题、弃用与组件示例；预览站、测试与需求草稿仍不随包发布。
- **快速开始**：删掉只对仓库预览站有效的「本地预览与静态输出」一节，排错编号顺延；README 补一句哪些文件随包发布。
- **发布校验**：`verify-package` 与 `package-contract` 测试同时检查随包文档存在且在 `files` 白名单内，避免文档漏进或漏出包。

### 升级与使用 Upgrading & Usage

- **安装**：`npm i @heikeson/starui@0.11.1`；依赖未变；`docs/`、`README.md`、`CHANGELOG.md` 现在随包装入，离线也能查引入方式与钩子清单。
- **回滚**：锁回 `0.11.0`；包内容变化不影响运行时。

### 完整变更 Full Changelog

**Full Changelog**: [v0.11.0...v0.11.1](../../compare/v0.11.0...v0.11.1)

---

## [0.11.0] - 2026-12-11

博客与后台缺口的第一批落地：新增 5 个可组合组件，`Table` 补工具栏、搜索与服务端分页，同时把新增组件的键盘、焦点、加载态与动效补齐。全部为新增能力，没有删除或改名公开 API；升级后旧代码保持原样即可。

### 新增 Added

- **确认弹窗**：`ConfirmDialog` + `ConfirmProvider` + `useConfirm()`，支持 Promise 式 `if (await confirm(...))`；提供 `tone`、`icon`、`loading`、补充内容与提交中禁止关闭。
- **表单弹窗与分段**：`FormDialog` 固定头尾、正文滚动、默认取消 / 提交脚注与 `⌘/Ctrl+Enter`；`FormSection` 提供 plain / card 两种外观与可关闭的轻量入场。
- **命令面板**：`Command` / `CommandDialog`，输入过滤、分组、方向键移动、Enter 选择、命中词高亮、滑动选中块与结果 live region；`shouldFilter={false}` 支持外部异步搜索。
- **锚点目录**：`Anchor` 递归条目、滚动高亮、按 offset 平滑跳转、滑动指示块与目录导轨，支持受控 / 非受控与自定义渲染。
- **`Table` 增强**：新增 `toolbar`、`searchable` / `searchValue` / `onSearchChange`、`filterRow`，以及服务端分页 `pagination.total` / `pagination.manual`；搜索结果为空时显示专用空态，结果数通过 live region 播报。
- **公开入口**：组件数 89 → 94；新增 5 个组件子路径，构建与预览 API 自动生成。
- **预览与文档**：新增 5 个 demo、任务入口、注册表分组、`skill.md` 索引与 `docs/hooks.md` 钩子清单。

### 变更 Changed

- **`Table` 搜索体验**：使用 `useDeferredValue` 让大表键入保持即时，检索期间显示「检索中…」，结果数随过滤结果更新；服务端分页下不在本地二次过滤。
- **弹窗提交体验**：`ConfirmDialog` / `FormDialog` 的提交按钮改用 `LoadingButton`，加载时保持宽度并禁用重复提交；提交中不接受遮罩 / Esc 关闭。
- **新增组件动效**：`Command` / `Anchor` 的选中块使用共享布局动画，减弱动效下退化为静态高亮；`FormSection` 入场动画可通过 `animated={false}` 关闭。
- **文档计数**：README、契约、需求文档与测试中的组件数同步到 94。

### 修复 Fixed

- **确认弹窗 Promise 收尾**：提交中关闭弹窗不再把 Promise 留在未决状态；取消、Esc、遮罩与确认都会收尾。
- **命令面板可访问名称**：命中词高亮后仍保留完整条目名称，读屏与键盘选择不受影响。
- **搜索结果空态**：过滤后无结果时显示「没有匹配的结果」，不再误用通用空数据文案。

### 升级与使用 Upgrading & Usage

- **安装**：`npm i @heikeson/starui@0.11.0`，无新增依赖，无删除 / 改名公开 API；旧代码不需要迁移。
- **新组件按需引入**：

```tsx
import { ConfirmProvider, useConfirm } from "@heikeson/starui/confirm-dialog";
import { Command, CommandDialog } from "@heikeson/starui/command";
import { Anchor } from "@heikeson/starui/anchor";
```

- **`Table` 可选增强**：不传 `toolbar` / `searchable` / `pagination.total` 时行为与 0.10.0 一致；服务端分页传 `pagination={{ page, pageSize, total, manual: true, onPageChange }}`，`dataSource` 只放当前页。
- **回滚**：锁回 `0.10.0`；无数据、配置与样式入口变更。

### 完整变更 Full Changelog

**Full Changelog**: [v0.10.0...v0.11.0](../../compare/v0.10.0...v0.11.0)

---

## [0.10.0] - 2026-12-11

材质切换从「瞬间换一套皮肤」升级为可编排的整页过渡：材质包可以声明替换偏好与自己的 `::view-transition-*` 动画，15 套内置材质各自给出硬切、淡化、揭幕、扫描或液团表现。新增能力全部可选，不接入仍与 0.9.0 一致；有一处行为变了——嵌套 `ThemeProvider` 之间不再互相穿透，先看「升级与使用」。

### 新增 Added

- **材质替换声明**：`StarStylePack` 新增可选 `transition`——`effect`（包内自定义安全 id，`none` 表示直接替换）、`duration`（0–1000ms）、`easing`、`reducedMotion`（`fade` / `none`）与 `css`（包私有转场 CSS，全局注入）。`defineStylePack()` 校验后补默认 `crossfade` / `260ms` / `var(--star-ease-standard)` / `fade`；自定义包不写这一项仍是整页交叉淡化。
- **执行入口**：`transitionSurface({ apply, from, to, transition })` 在浏览器新旧快照之间执行一次替换，把状态写入与 React 更新放进同一次同步提交；`useSurfaceTransition({ surface, packs })` 从目标材质包读声明后转调它，另返回 `isTransitioning`。两者都从主入口导出。
- **稳定钩子**：替换期间根节点临时带 `data-star-surface-transition="replace"`、`data-star-surface-from` / `data-star-surface-to`、`data-star-surface-effect`，减弱动效时另带 `data-star-surface-reduced`，并写入 `--star-surface-transition-duration` / `--star-surface-transition-easing`；结束后统一清理。材质包只认这些标记，不依赖核心枚举。
- **材质作用域边界**：每个 `ThemeProvider` 输出 `data-star-surface-boundary`，包作者 CSS 注入时自动包进 `@scope ([data-star-surface="<id>"]) to ([data-star-surface], [data-star-surface-boundary])`。作者仍按 `[data-star-surface="<id>"] ...` 写选择器，序列化时改写为 `:where(:scope)`，优先级不变，也不用自己写 `@scope`。
- **`Card` 跟随自身材质**：`surface` 不是 `default` 时，卡片用 `IconSurfaceProvider` 包住内容，卡内 `Icon` 直接使用该材质的字形与 `iconStyle`，不必外层再补一层图标包。
- **`Badge` 计数钩子**：传 `count` 时输出 `data-star-badge-counter`，材质包不必再从 `data-dot` 反推是否为计数徽标。
- **新增导出**：`StarStylePackTransition`、`StarStylePackTransitionEffect`、`TransitionSurfaceOptions`、`UseSurfaceTransitionOptions`、`UseSurfaceTransitionChange`。
- **文档**：新增 `docs/deprecations.md`；`docs/contracts.md` 写明 `0.x` 阶段破坏性变更走 `minor` 并要求「改前 / 改后」迁移示例；`docs/theming.md` 与 `docs/hooks.md` 补材质替换动画、作用域边界与新钩子。

### 变更 Changed

- **过渡收口到一份仲裁器**：`revealTheme()` 改为走 `src/lib/view-transition.ts`，与 `transitionSurface()` 共用「后一次接管、只清自己」的收尾逻辑；公开签名、揭幕原点换算与观感不变。
- **`tech` 与 `liquid-glass` 重做**：`tech` 切换改为全屏横向切片、故障位移与扫描带；`liquid-glass` 从暖纸舞台 + 实色正文卡改为水色光场 + 半透明折射面板，卡片、控件与浮层统一折射，切换时多股液团生长、漂移并合并覆盖新 UI。令牌名未改，外观与部分对比度变了。
- **内置材质的替换偏好**：`clay` / `organic` / `sketch` / `vintage` 用 `reveal`，`tech` 用 `tech`，`liquid-glass` 用 `liquid`，`plain` / `notion` / `neumorphic` / `macos` 用不同时长的 crossfade，`pixel` / `brutal` / `comic` / `geometric` / `cel` 硬切。仅在调用方接入 `transitionSurface` 后生效，`ThemeProvider` 自身仍不自动播放。

### 修复 Fixed

- **嵌套材质互相穿透**：外层材质的后代规则此前会画到内层 `ThemeProvider` 的元素上，内层选了自己的材质也被外层覆盖；现在按作用域边界止步。该边界依赖原生 CSS Scope（Chrome 118+、Safari 17.4+、Firefox 146+），不支持的浏览器退回旧表现。
- **预览站滚动条变粗**：`html` 同时写 `scrollbar-width` 会让 WebKit 弃用 `::-webkit-scrollbar` 细样式，改为只在 `@supports not selector(::-webkit-scrollbar)` 下生效。仅影响预览站，npm 产物无变化。

### 升级与使用 Upgrading & Usage

- **安装**：`npm i @heikeson/starui@0.10.0`，无新增依赖与环境变量，没有删除或改名任何公开组件、Props、导出与 `data-star-*` 钩子。
- **可选接入**：要材质切换带动画，在应用里用 Hook，把根节点属性与 `setState` 一起放进 `apply`：

```tsx
const { transitionSurface } = useSurfaceTransition({ surface, packs });

transitionSurface({
  next: "blueprint",
  apply: () => {
    document.documentElement.dataset.starSurface = "blueprint";
    setSurface("blueprint");
  },
});
```

  不接入就直接改 `data-star-surface` 与状态，行为与 0.9.0 相同（瞬间替换）；需要单次硬切时传 `transition: { effect: "none" }`。
- **需要检查的一处**：嵌套 `ThemeProvider` 的外层材质不再穿透。若此前依赖外层材质给内层元素上色，给内层显式声明 `surface`，或把样式写到内层元素上。
- **回滚**：把版本锁回 `0.9.0`。无数据、配置与样式入口变更，回滚只失去材质替换动画与新钩子。

### 完整变更 Full Changelog

**Full Changelog**: [v0.9.0...v0.10.0](../../compare/v0.9.0...v0.10.0)

---

## [0.9.0] - 2026-12-10

图标从「自己往 `Icon` 里塞 SVG」升级成一套图标系统：32 个内置 SVG 字形、可注册的应用图标包，15 套材质各有完整的 32 枚专属字形。同时收回一处隐式默认——`StylePackProvider` 不再自动注册全部内置材质，原先靠默认值工作的应用升级后必须显式传 `packs`，先看「升级与使用」。

### 新增 Added

- **32 个内置字形**：`Icon` 新增 `name` 属性，并导出 `ICON_NAMES` / `IconName`，覆盖 activity / alert / arrow-* / calendar / check / check-circle / chevron-* / clock / close / copy / external-link / heart / home / info / menu / minus / moon / plus / search / settings / sparkles / star / sun / trash / user / warning。尺寸、线宽、语气、`spin`、`label` 与传入 `children` 的旧用法全部保留。
- **应用图标包**：`defineIconPack()` 定义、`IconPackProvider` 注册自有字形；`Icon` 新增 `pack` 属性，名称也可写成 `pack:name`。包 id 与图标名限小写字母、数字、连字符，`builtin` 为保留字；图标包必须提供具体 SVG 字形，嵌套引用其他包会在 `defineIconPack()` 直接报错，重复 id 在 Provider 里报错。
- **材质字形**：`StarStylePack` 新增 `icons`（按名称稀疏覆盖）与 `iconStyle`（line / sketch / tech / pixel / brutal / neumorphic / organic / vintage / geometric / comic / cel / clay / notion / liquid-glass / macos 共 15 种表现），并导出 `stylePackIconCss()`。15 套内置材质各带完整的 32 枚结构化字形，路径支持 `transform` / `opacity`，用于错位、叠加高光与描边加粗。
- **跨包引用**：材质字形可写成 `{ pack, name }` 引用已注册的图标包，材质模块不导入目标包内容；目标包未注册时引用不可解析，同名内置名称回退到内置字形，否则输出 `missing`。扩展图标包不会被主包代持或打包。
- **稳定钩子**：`data-star-icon-name` / `data-star-icon-pack` / `data-star-icon-style` / `data-star-icon-source`（`custom` / `pack` / `surface` / `reference` / `builtin` / `missing`），材质包与测试只认这些标记。
- **构建与预览**：包入口清单收口到 `scripts/library-manifest.mjs`，tsup 入口、产物校验与预览 API 元数据读同一份；图标 demo 重做为图标实验室（32 枚网格、图标包与材质切换、解析来源与代码输出），预览站补 favicon。

### 变更 Changed

- **材质注册（破坏性）**：`StylePackProvider` 与独立使用的 `ThemeProvider` 默认注册空集合，只加载显式传入或运行时注册的包；`BUILTIN_STYLE_PACKS` 保留为显式全量聚合。先前不传 `packs` 就会拿到 15 套内置材质并自动注入 CSS，与「按需子路径」的构建口径不一致。
- **图标解析顺序**：`children` → 显式 `pack` / `pack:name` → 当前材质字形 → 内置字形。同一份字形对象在多次渲染间复用已生成的 path 节点，不再逐次重建。
- **预览重渲染**：材质切换由根节点 `data-star-surface` 驱动 CSS，组件页 `memo` 后不再整页重渲染；图标上下文只跟随父级图标包集合更新，固定材质的子树不会因外层切换而重建；材质面板收起时不订阅包列表。
- **注册表**：`pack-registry` 的 `replace()` 遇到逐项相同的新列表直接返回，不触发订阅回调。

### 升级与使用 Upgrading & Usage

- **安装**：`npm i @heikeson/starui@0.9.0`，无新增依赖与环境变量。
- **必需改动（破坏性）**：用到 `surface` 的应用，升级后必须让材质包真正注册：`<StylePackProvider packs={[pixelStylePack]}>`，包从 `@heikeson/starui/style-packs/<name>` 按需导入；要保留旧的全量行为，传 `BUILTIN_STYLE_PACKS`。独立使用 `ThemeProvider` 时同样只认 `stylePacks`，不传则 `surface` 不生效。自定义图标需要 `<IconPackProvider packs={[defineIconPack(...)]}>` 包住使用方。
- **可选项**：内置字形名称、尺寸、线宽、语气与 `children` 用法不变；材质字形按名称稀疏覆盖，现有 15 套内置材质无需额外配置即可替换内置图标的外观。
- **回滚**：把版本锁回 `0.8.0`。无数据与配置变更，回滚后失去图标系统与材质字形，`StylePackProvider` 恢复默认注册 15 套内置包。

### 完整变更 Full Changelog

**Full Changelog**: [v0.8.0...v0.9.0](../../compare/v0.8.0...v0.9.0)

---

## [0.8.0] - 2026-12-10

动效从「每个组件各自手搓」收回到一套令牌上：新增一档小元素阴影和两个循环周期令牌，12 个组件的动效改为走变量与合成器动画，15 套材质包按各自语言决定要不要开软动效，并修掉几处「看起来像设置对了、其实没生效」的问题。公开 Props 只增不减，但有几处默认观感变了，升级前先看「升级与使用」。

### 新增 Added

- **阴影令牌**：`--star-shadow-raise`，给贴着表面的小凸起用（开关滑块、标签指示块、提示气泡）。`card` / `pop` 带 `-14px` / `-18px` 负扩散，`20px` 的滑块上算出来是负数、等于没有阴影——这就是小元素此前只能退回 Tailwind `shadow-sm` 的原因。亮暗各一份，暗色下靠更宽更软而不是更黑。
- **周期令牌**：`--star-spin-duration`（900ms）、`--star-breathe-duration`（4500ms）。转圈和呼吸是循环速度，不是过渡时长，不该挤进 `--star-duration` 阶梯。`STAR_MOTION_KEYS` 收录两者，`design.motion` 的单位判断从「键名以 duration 开头」改为按时长白名单，否则这两个键会被当成无单位。
- **可配置项**：`Spinner.animated`、`Timeline.animated`、`EmptyState.animated`（默认 `true`）；`Rate.animated`、`Upload.animated`（默认 `false`，开启后才有新反馈）；`NumberTicker.easing`（`"smooth" | "bounce"`，默认 `"smooth"`）。
- **关键帧**：`star-spin`、`star-rate-pop`（1.28 过冲）、`star-empty-in`（淡入上浮 4px）。勾选描线改为 `SuccessCheck` / `Checkbox` 共用同一条 `star-check-draw`，两条路径都带 `pathLength=1`，`dasharray` / `dashoffset` 用 `1` 就够，不必量真实长度。
- **稳定钩子**：`data-star-spinner-icon`、`data-star-timeline-dot`、`data-star-pagination-pill`、`data-star-rate-item`、`data-star-upload-drop`，材质包与测试只认这些标记，不写内部类名。
- **文档**：`docs/hooks.md` 补上述 5 个钩子与「硬质语言必须显式关软动效」的检查项；`docs/theming.md` 补两个周期令牌并说明 `design.motion` 按时长补 `ms`；`Rate` / `Upload` / `NumberTicker` 三个 demo 加上新配置项的开关。

### 变更 Changed

- **阴影**：`Switch` / `Tabs` / `Tooltip` / `Tag` / `ThemeToggle` 共 6 处引用改为 `raise`，材质包现在管得住它们的阴影；15 套内置包各自补 `raise` 一档（硬边包用小号硬边、极简包用 `none`）。
- **转圈与呼吸**：`Spinner` 从 Tailwind 默认的 `1s linear` 改为 `star-spin`，并且只转图标那一层——`showLabel` 时根节点包着文字，整块转会带着文字一起打圈；`Timeline` 从 `animate-pulse` 改为复用 `star-dot-breathe`，与骨架、点阵共用同一条曲线。
- **进度条**：填充从 `transition-[width]` 改为 `clip-path: inset()`，过渡期间不再每帧触发布局。
- **按下反馈**：`Button` 的 `whileTap` 从 `scale 0.95` 改为 `scale 0.99` 加下沉 `1px`，改用位移表达压入，内容不再明显缩水。
- **分页**：新增绝对定位的高亮块，用 `transform` 滑到当前页，`resize` 时重测，不再靠文字背景色突变。
- **勾选框**：选中从缩放弹出改为描线；取消勾选时没有 `forwards`，会直接回到未描状态，看的是淡出而不是把线倒着擦掉。
- **空状态**：进场补一次淡入上浮，`animated` 默认开，不再是生硬出现。
- **硬质材质**：`pixel` / `brutal` / `comic` 关掉描线与评分弹跳——在阶跃与硬边的语言里，连续描线像用笔慢慢画出来；`geometric` 只关弹跳、保留描线，一笔画出与它的线条一致。

### 修复 Fixed

- **`ThemeToggle` 滑块一直没有阴影**：此前引用的是不存在的 `--star-shadow-sm`，改为 `raise`。
- **`Progress` 的 `aria-valuenow` 没有夹取**：`value={120}` 时输出 `aria-valuenow="120"` 而 `aria-valuemax="100"`，读屏会念「120 / 100」，现在按范围夹到 `[min, max]`。
- **减弱动效下的定格**：`foundation.css` 把所有动画压到 `1ms` 且只播一次，对无限循环动画等于定格在某一帧——转圈停在半程、呼吸点停在最暗处、骨架停在渐变末位。这几类改为显式 `animation: none`，骨架同时去掉渐变带回到纯色块，呼吸点停在中间亮度。
- **硬质材质关描线后勾不见了**：`pixel` / `brutal` / `comic` 补回 `stroke-dashoffset: 0`，否则勾停在未描绘状态直接看不见。

### 升级与使用 Upgrading & Usage

- **安装**：`npm i @heikeson/starui@0.8.0`，无新增依赖与环境变量，没有删改任何公开 Props。
- **观感变化（无开关）**：`Button` 按下位移、`Pagination` 高亮块滑动、`Checkbox` 描线、`EmptyState` 进场、`Progress` 内部实现。要用回旧样子只能自己覆盖对应的 `data-star-*` 选择器。
- **可以关**：`Rate` / `Upload` 的新动效本就默认关着；`Spinner` / `Timeline` / `EmptyState` 传 `animated={false}` 即静止；`NumberTicker` 不传 `easing` 就还是原来的平滑缓动。
- **回滚**：把版本锁回 `0.7.0`。本版无破坏性 API 变更，回滚只失去新令牌与新动效。

### 完整变更 Full Changelog

**Full Changelog**: [v0.7.0...v0.8.0](../../compare/v0.7.0...v0.8.0)

---

## [0.7.0] - 2026-12-10

补齐「等待与切换」这一层：新增加载遮罩、顶部进度条、页面 / 组件过渡与亮暗切换共 5 个组件（84 → 89），并把圆形揭幕与 body 滚动锁抽成库内共用能力；同时修掉无障碍、主题注入与构建产物的若干问题。本版无破坏性 API 变更，升级后重新安装即可。

### 新增 Added

- **5 个组件**：
  - `LoadingOverlay`：覆盖父容器 / 覆盖视口 / 内联三种形态，`delay` 与 `minDuration` 避免短任务闪一下遮罩，可选背景模糊与指针拦截，关闭时先播退场再卸载。
  - `PageLoader`：路由级顶部进度条，不传 `progress` 时按时间曲线推进到 90% 停住，`loading` 转 false 再补满并淡出。
  - `PageTransition`：页面切换过渡，`fade` / `slide` / `scale` / `reveal` 四种形态，按 `pageKey` 访问历史自动判断前进或后退。
  - `SwapTransition`：组件内内容切换，`fade` / `blur` / `scale` / `flip` / `slide`，先退场再进场，整段时长恒定。
  - `ThemeToggle`：亮暗切换按钮，`icon` / `switch` / `flip` / `eclipse` / `reveal` / `three` 六种样式，`reveal` 走圆形揭幕；组件只交出选择与点击原点，写主题仍由调用方决定。
- **共用能力**：`revealTheme` / `revealOriginOf` 成为库内唯一揭幕实现并从根入口导出；新增 `useBodyScrollLock` / `acquireBodyScrollLock`（引用计数，多个浮层叠加不再把 body 永久锁死）；`isSafeHref` 也可直接从包根引入。
- **令牌**：字号补 `--star-text-3xs|2xs|xs|base|2xl`（9 / 10 / 11 / 13 / 26px）并映射为 `text-star-*` 工具类；新增中性高光 / 投影 `--star-sheen-rgb` / `--star-shade-rgb`；新增八级层叠 `--star-z-*`（`sticky` 20 → `cursor` 100）。
- **预览站**：新增 loading / page-transition / swap-transition / theme-toggle 四个 demo 与对应任务入口，顶栏切换器改用库内 `ThemeToggle`，揭幕动画不再由预览站单独维护。

### 变更 Changed

- **Tag 色板**：语义色改为引用 `--star-*`，额外 7 色保留基色并新增 `--star-tag-<name>` 覆写口；浅底与文字改由 `color-mix` 从基色推导，暗色主题下不再出现浅底压浅字。
- **浮层层级**：16 处写死的 `z-index` 收口到八级令牌，`Toast` 抬到右键菜单与拖拽影子之上，提示不再被盖住。
- **字号**：组件里写死的任意字号（`text-[10px]` 这类）全部改为字号令牌类名；`cn()` 登记了自定义字号键，与颜色类合并时不再丢字号。
- **日期时间弹层**：四个弹层共用同一份锚定定位与外部点击收起，resize 合并到每帧一次；`DateTimePicker` 的可用高度补算间隙。
- **发布产物**：不再生成 JS sourcemap 与声明映射，npm 包只发布 `dist`，安装后体积更小。

### 修复 Fixed

- **无障碍**：`Select` 补 `aria-activedescendant`，多选 chip 可键盘删除；`FormItem` 的 label 始终关联控件；`Carousel` 非活动页补 `inert`；`Tooltip` 收起时 `aria-hidden`；`Popover` / `Drawer` 缺名称时给出兜底；四个清除按钮补焦点环。
- **`Popover`**：`trigger="focus"` 聚焦打开后不再自己关掉，焦点真正移出内容才收起。
- **日期时间控件**：触发器改为 `div[role="combobox"]`，清除按钮不再嵌在原生 `button` 内；打开时把焦点移入面板，键盘可达日历格与时间列。
- **主题注入**：`ThemeProvider` 的作用域样式统一转义，令牌键值里的 `;`、`}`、`</style>` 不再跳出声明或提前闭合标签。
- **动效与状态**：`Dialog` / `Drawer` 的退场定时器留一帧余量；`Drawer` 退场 90ms 对齐到 80ms；受控转非受控保留最后一次受控值；`Countdown` 首帧全零避免水合告警且 `onEnd` 只触发一次；`CodeBlock` 分词按内容缓存、复制定时器可回收；`Footer` 拒绝 `javascript:` / `data:` 链接。
- **构建**：组件子路径入口补回 `"use client"`，RSC 里可直接引入；`dayjs` 子路径补扩展名，根入口 ESM 在原生 Node 下可加载。

### 升级与使用 Upgrading & Usage

- **安装**：`npm i @heikeson/starui@0.7.0`，无新增依赖与环境变量。
- **回滚**：把版本锁回 `0.6.0`；本版无破坏性 API 变更，回滚后仅失去新增组件与令牌。

### 完整变更 Full Changelog

**Full Changelog**: [v0.6.0...v0.7.0](../../compare/v0.6.0...v0.7.0)

---

## [0.6.0] - 2026-12-09

组件从 69 个扩到 84 个：补图表、拖动排序、层级树、分栏与博客原子层；样式系统升级为可插拔材质包（15 套），新增控件尺寸令牌与 12 套代码样式包；构建改为按需子路径，未装 Tailwind 也能直接接入。新增运行时依赖 `recharts`，升级需重新安装依赖。

### 新增 Added

- **15 个组件**：
  - **图表**：`Chart` 统一 `data` / `series` API，覆盖折线、面积、柱状、饼环与雷达，图例、tooltip、空态、加载态与数值格式化共用一套实现（`recharts` 走外部依赖，不进产物）。
  - **拖动排序**：`Sortable`（受控顺序、横纵布局、禁用项、拖动句柄与键盘移动）、`SortableBoard`（列内重排与跨列投放）、`SortableTree`（跨层级投放、`draggableLevels`、`maxDepth`、自动滚动）。
  - **交互容器**：`SplitPane`（横纵分栏、指针 / 键盘调整、双击复位）、`ContextMenu`（右键 / 键盘 / 点击触发，默认长按打开）。
  - **博客原子层**：`IconButton`、`Alert`、`Segmented`、`Steps`、`DotPattern`、`Lens`、`DescriptionList`、`Timeline`。
  - **装饰**：`Ornament`（15 种形态、9 个落点、3 档尺寸）。
- **材质包系统**：新增 `StarStylePack` 契约、`StylePackRegistry` 与 `StylePackProvider`，支持运行期 `register` / `unregister` / `replace`；内置包从 7 套扩到 15 套（新增 `cel`、`clay`、`comic`、`geometric`、`liquid-glass`、`macos`、`notion`、`vintage`），`tone` 标注明暗支持范围，`inject` 可按 surface 只注入指定包的 CSS。
- **控件尺寸**：`SizeProvider` 与 `--star-control-h-sm|md|lg|xl` 令牌，`Button` / `Input` / `Select` / `Textarea` / `Tag` / `Spinner` / `Tabs` / `Rate` / `Segmented` / `DatePicker` / `TimePicker` / `DateTimePicker` / `HoldToConfirm` / `IconButton` / `SuccessCheck` 统一按变量取高，数字按 px 写入。
- **代码样式包**：新增 `CodeStyleProvider` / `defineCodeStylePack` 与注册表，内置代码样式从 4 套扩到 12 套；`CodeBlock` 支持 `theme="auto"`、`codeStyle` 映射、`wrap` 与 `maxHeight={false}`。
- **按需子路径**：84 个组件与 15 套材质包各有 ESM 子路径（如 `@heikeson/starui/button`），根入口与子路径都可 tree-shake；`exports` 与构建表由同一份入口清单生成。
- **免 Tailwind 入口**：新增 `styles.standalone.css`，构建时预编译工具类，宿主未装 Tailwind 也可直接接入。
- **稳定钩子**：全部公开组件根节点输出 `data-star-<component>`，`ThemeProvider` 输出 `data-star-theme-provider`，材质包只依赖稳定标记而不写内部类名。
- **预览站**：新增组件概览页、安装 / 使用指南与任务入口，API 清单改为实时读取源码 Props，提供 `/skill.md` 消费者技能，demo 按分组归档，并支持静态构建。

### 变更 Changed

- **基础样式**：`base.css` 拆为 foundation / scrollbars / layout / effects / overlays / animations 六个模块，`base.css` 只保留聚合顺序。
- **滚动与浮层**：`ScrollArea` 新增 `height`，不传时保持自动高度、`maxHeight` 只封顶；`BackTop` 默认挂到 `body` 并新增 `container`，不再被带 `container-type` 的祖先困住。
- **Card**：新增 `surface` 单卡覆盖、`muted` / `dashed` 外观与 `flush` 去内边距；`CardContent` 在存在 `CardHeader` 时不再重复顶部内边距。
- **圆角**：散落的 4px / 6px / 8px 统一到 `--star-radius-xs` / `sm`，`shape` 与材质包可整体换肤。
- **窄屏**：`Timeline` / `Steps` / `Tabs` / `PageHeader` / `AppShell` 改用容器查询按自身宽度重排；大月历与分栏在窄屏提供 `CalendarAgenda`、`SplitPaneMobile` 同目录替代组件。
- **demo 目录**：83 个 demo 从平铺改为 `demos/<group>/<component>.demo.tsx`，目录与分组一一对应。

### 修复 Fixed

- `Cursor` 定位偏移，绘制合并到每帧一次，减少不必要的重绘。
- `Popover` 气泡对齐与回推修正，`Drawer` 补齐进出场动画。
- `Sortable` 指针拖动被 `drag={undefined}` 覆盖、拖动越界与看板细节。
- 预览站虚拟模块缓存导致新增组件不显示 API，改为实时读取；非法 hash 不再白屏。
- 旧 `variant` 的材质语义与紧凑复制按钮尺寸。

### 升级与使用 Upgrading & Usage

- **安装**：`npm i @heikeson/starui@0.6.0`；新增运行时依赖 `recharts`（`^3.11.3`），升级需重新安装。
- **回滚**：把版本锁回 `0.5.0`；`ScrollArea` / `BackTop` / `CardContent` 的默认行为在本版有调整，回滚后恢复旧行为。

### 完整变更 Full Changelog

**Full Changelog**: [v0.5.0...v0.6.0](../../compare/v0.5.0...v0.6.0)

---

## [0.5.0] - 2026-12-07

组件库从 30 个扩到 69 个：补齐表单、数据展示、浮层导航与框架容器，新增 7 套内置配色，预览页重做为单组件详情工作台。动效运行时改由 `motion` 承担，并引入 `dayjs` 处理日期；升级需重新安装依赖。

### 新增 Added

- **39 个组件**：
  - **框架与容器**：`AppShell`、`PageHeader`、`Stack`、`Grid`、`AspectRatio`、`Toolbar`、`Stat`。
  - **表单**：`Select`（combobox + listbox，`popup=inline/portal`、`placement=auto`）、`DatePicker`（date/month/year/range）、`TimePicker`、`DateTimePicker`、`Form` + `useForm`、`Upload`、`RadioGroup`、`Rate`。
  - **数据展示**：`Table`（虚线分行 + hover 铺底、内置客户端分页）、`Calendar`（周一起始、大月历、跨天事件）、`Carousel`、`Image` / `ImageLightbox`（多图切换、缩放拖拽）、`Tag`、`Title`、`CodeBlock`、`Time`、`Countdown`、`Typewriter`、`ShimmerText`、`EmptyState`。
  - **浮层与导航**：`Drawer`（四向、overlay / push、拖拽收起）、`Pagination`、`BackTop`、`ScrollArea`、`Icon`、`Footer`、`Background`、`Cursor`。
  - **动效**：`Marquee`、`Stagger`、`NotificationBadge`、`SuccessCheck`。
- **配色体系**：`ThemeProvider` 增加 `palette`（`teal` / `indigo` / `amber` / `rose` / `forest` / `ocean` / `graphite`）与 `STAR_PALETTES`；令牌补语义 `info` / `overlay` / `selection` 与滚动条变量，间距统一到 8pt。
- **预览工作台**：单组件详情（点阵舞台、API 与源码检查区、前后翻阅、`pushState` 锚点路由），12 列栅格，顶栏切换预设 / 自定义主色与亮暗，移动端配色改底部抽屉。
- **工具函数**：`buildMonthGrid`、`buildPaginationItems`、`splitRemaining` 对外导出。

### 变更 Changed

- **动效运行时**：`motion` 接管按压、Tabs 指示条（`layoutId`）与浮层进退场（`AnimatePresence`），`Drawer` / `BackTop` 改用运行时动画；减弱动效下只保留淡入淡出。
- **Dialog**：改为固定头部 + 可滚动正文 + 固定底部三段结构，窄屏（≤640px）贴底成抽屉并从下方滑入。
- **遮罩与滚动**：浮层遮罩只做纯色压暗；库内滚动条统一为细圆角样式（Chromium 与 Firefox），横向容器不再吞掉纵向滚轮。
- **移动端**：输入框窄屏 16px 防 iOS 聚焦放大，按钮与选项命中区扩到 40px，浮层补安全区。
- **既有组件对齐**：`Tag` / `Avatar` / `Input` / `Pagination` / `NotificationBadge` 按参考库重做尺寸、语义外观与槽位，`Tag` 支持 13 色板。

### 修复 Fixed

- `Popover` 关闭后把焦点交还触发器，`aria-controls` 仅在打开时挂载。
- `Image` 补齐缓存图片加载态与灯箱滚动锁；`Table` 修复窄屏列宽、控件列对齐与滚动链。
- `Toast` 定时器回收、纵向 `Tabs` 滚动与 `Select` portal 定位修正。
- 预览页非法 hash 兜底，搜索过滤后锚点落到首条结果。

### 升级与使用 Upgrading & Usage

- **安装**：`npm i @heikeson/starui@0.5.0`；新增运行时依赖 `motion` 与 `dayjs`（已写入 `dependencies`，安装即带入）。
- **回滚**：把版本锁回 `0.4.0`；本版无破坏性 API 变更，回滚后仅失去新增组件。
- 需求文档：`docs/requirements/组件库与开发预览需求.md`。

### 完整变更 Full Changelog

**Full Changelog**: [v0.4.0...v0.5.0](../../compare/v0.4.0...v0.5.0)

---

## [0.4.0] - 2026-12-04

细节打磨：弹出层补上完整的入场与退场动画，10 个组件统一 `animated` 开关，新增按作用域覆盖令牌的配色接口，并把缓动拆成进场、退场、弹簧、标准四档落到每个组件。本版新增属性全部可选，动画默认开启。

### 新增 Added

- **弹出动画**：`Dialog` 面板与 `::backdrop` 分别淡入淡出，关闭时先播退场再 `close()`；`Popover` 收起后等退场结束再卸载；`Toast` 入场滑入、退场淡出后才移出队列。
- **动画开关**：`Dialog`、`Popover`、`ToastProvider`、`BlurFade`、`TiltCard`、`Magnetic`、`SpotlightCard`、`ShineBorder`、`Skeleton`、`NumberTicker` 支持 `animated`，默认 `true`，传 `false` 关闭。
- **配色接口**：`ThemeProvider` 与 `STAR_COLOR_TOKENS`，在子树根节点按作用域覆盖 `--star-*` 令牌，亮色与暗色各一份。
- **卡片外观**：`Card` 新增 `variant`（`default` / `outline` / `ghost`）与 `interactive`（悬停上浮、键盘焦点环）；内边距统一走 `--star-card-pad`，可局部覆盖。
- **缓动令牌**：新增 `--star-duration-instant`（80ms）与 `--star-ease-out` / `--star-ease-in` / `--star-ease-spring` / `--star-ease-standard`，进场、退场、弹簧各有独立曲线。
- **标签页指示条**：`Tabs` 新增 `animated`（默认 `true`），选中指示条按选中项的位置与宽度滑动；传 `false` 时不渲染指示条，选中项直接换底色。
- **骨架流光**：`Skeleton` 由呼吸闪烁改为高光带扫过，新增 `--star-shimmer` 令牌，亮暗各一档。
- **提示动效**：`Tooltip` 拆成定位层与动画层，出现时从触发器一侧滑入并带 80ms 延迟，移开即退。
- **头像淡入**：`Avatar` 图片加载完成后淡入，换地址自动重播。

### 变更 Changed

- `Dialog` 内容区加 `max-h-[85vh]` 与纵向滚动，长内容不再溢出视口；遮罩加 2px 背景模糊。
- `base.css` 新增弹层、气泡、提示的入场退场关键帧，统一由 `[data-state]` 驱动，并补 `[data-animated="false"]` 的关闭规则。
- **缓动分级落地**：进场用 `--star-ease-out`、退场用 `--star-ease-in`、回弹用 `--star-ease-spring`（`Switch` 滑块、`Checkbox` 勾选、`Accordion` 箭头、`TiltCard` 回正），颜色与描边统一 `--star-ease-standard`。
- **按压反馈**：`Button` 按下由位移改为 `scale(0.98)`，`Card interactive` 增加按压回弹；`Progress` 改用慢速减速曲线。

### 升级与使用 Upgrading & Usage

- **安装**：`npm i @heikeson/starui@0.4.0`，无新增依赖。
- **配置**：配色用 `ThemeProvider` 或直接覆盖 `--star-*`；想调动画节奏可覆盖 `--star-duration-*` 与 `--star-ease-*`，不覆盖即用默认值。
- **回滚**：把版本锁回 `0.3.0` 即可；本版新增属性全部可选、动画默认开启，与旧行为一致，无数据迁移。

### 完整变更 Full Changelog

**Full Changelog**: [v0.3.0...v0.4.0](../../compare/v0.3.0...v0.4.0)

## [0.3.0] - 2026-12-04

组件补齐：新增 5 个动效/3D 组件与 5 个基础组件，组件数来到 29 个。全部 0 依赖，动画只用 CSS 变量、指针事件与 `requestAnimationFrame`。

### 新增 Added

- **3D 与动效**：
  - `TiltCard`：指针偏移驱动 rotateX / rotateY，叠一层跟随指针的高光，移出回正。
  - `SpotlightCard`：指针聚光卡片，只写两个 CSS 变量，不触发重排。
  - `BlurFade`：进入视口后模糊淡入，可按 `delay` 错峰。
  - `ShineBorder`：锥形渐变旋转的流光边框（`@property` 驱动角度）。
  - `Magnetic`：把子元素吸向指针，移出归位。
- **基础组件**：`Checkbox`（原生 input，支持半选与校验态）、`Textarea`（可选自动撑高）、`Label`、`Breadcrumb`（当前页带 `aria-current`）、`Popover`（绝对定位锚定，Esc 与外部点击关闭）。
- **钩子**：`useInView()`，IntersectionObserver 封装，环境不支持时直接视为可见。
- **样式**：`base.css` 注册 `--star-shine-angle` 变量，新增 `star-shine-rotate` 与 `star-pop-in` 两个关键帧。

### 升级与使用 Upgrading & Usage

- **安装**：`npm i @heikeson/starui@0.3.0`，无新增依赖。
- **配置**：需在全局 CSS 里 `@import "@heikeson/starui/styles.css"` 并加一行 `@source` 指向 `dist`，否则组件里的 Tailwind 工具类会被摇掉。
- **回滚**：无线上版本可回滚（0.3.0 之前均未发布成功）；本版全是新增出口，没有破坏性变更。

### 完整变更 Full Changelog

**Full Changelog**: [v0.2.2...v0.3.0](../../compare/v0.2.2...v0.3.0)

## [0.2.2] - 2026-12-04

首个上线 npm 的版本，包名 `@heikeson/starui`——无 scope 的 `starui` 被 npm 以「与 `star-ui` 过于相似」拒绝。组件与 0.2.0 相同，改动只在命名与发布链路。

### 变更 Changed

- **包名**：`@heikeson/starui`（scoped，public）。安装 `npm install @heikeson/starui`；引用 `import { Button } from "@heikeson/starui"`，样式入口 `@heikeson/starui/styles.css`，Tailwind `@source` 指向 `node_modules/@heikeson/starui/dist`。
- **发布链路**：`release.yml` 拆成 `publish`（`npm run verify` + `npm publish`）与 `release`（按 CHANGELOG 建 GitHub Release）两个 job，`release` 用 `needs` + `if: always()`；去掉 `--provenance`（私有仓库无法生成，转公开后可加回）。
- **包元数据**：`package.json` 补 `repository` / `homepage` / `bugs`，指向 `github.com/heikeson/starui`。

### 升级与使用 Upgrading & Usage

- **安装**：`npm i @heikeson/starui@0.2.2`，包名由 `starui` 改为 `@heikeson/starui`。
- **回滚**：没有更早的线上版本可回滚；需要回退时用 git 回到对应 tag 自行构建。

### 完整变更 Full Changelog

**Full Changelog**: [v0.2.1...v0.2.2](../../compare/v0.2.1...v0.2.2)

## [0.2.1] - 2026-12-04

> 本版未上线：`starui` 被 npm 以「与 `star-ui` 过于相似」拒绝，名称最终定为 `@heikeson/starui`，实际发布见 0.2.2。

这版做的是改名与发布链路拆分：把包名从 `@starui/react` 换成无 scope 的 `starui`，并把 npm 发布与 GitHub Release 拆成两个 job。

### 变更 Changed

- **包名（未生效）**：`@starui/react` → `starui`，被 npm 拒绝后改为 scoped 的 `@heikeson/starui`；全部 import、样式路径与文档示例已按最终名替换。
- **发布流程**：`release.yml` 拆成 `publish`（`npm run verify` + `npm publish`）与 `release`（按 CHANGELOG 建 GitHub Release）两个 job；`release` 用 `needs` + `if: always()`，npm 失败不再挡住 Release，正文会带一行状态提示。
- **发布鉴权**：去掉 `npm publish --provenance`，私有仓库无法生成 provenance；仓库转公开后可加回（同时恢复 `id-token: write`）。
- **包元数据**：`package.json` 补 `repository` / `homepage` / `bugs`，指向 `github.com/heikeson/starui`。

### 升级与使用 Upgrading & Usage

- **安装**：本版未发布到 npm，包名改为 `starui`，0.2.2 起为 `@heikeson/starui`。
- **回滚**：无线上版本可回滚。

### 完整变更 Full Changelog

**Full Changelog**: [v0.2.0...v0.2.1](../../compare/v0.2.0...v0.2.1)

## [0.2.0] - 2026-12-04

新增 5 个动效组件，组件数来到 19 个；动效只用 CSS 与 `requestAnimationFrame`，不引入 Motion 运行时。升级需要重新安装依赖，无需迁移数据。

### 新增 Added

- **动效组件**：
  - `Accordion`：`grid-template-rows: 0fr → 1fr` 过渡，支持单开与多开，触发器与内容区带完整 aria 关联。
  - `NumberTicker`：`requestAnimationFrame` 三次缓出插值，支持前后缀、小数位与地区格式化。
  - `HoldToConfirm`：按住 1.2s 走满环形进度才触发，松手或移出即回弹，指针与键盘都可操作。
  - `CopyButton`：成功、失败三态切换，1.6s 后自动复原，宽度用 `min-w` 固定。
  - `LoadingButton`：加载时原文案透明占位、转圈叠加，按钮宽度不跳。
- **动效令牌**：新增 `--star-duration-fast`（120ms）与 `--star-duration-slow`（320ms），配合既有的 `--star-duration`、`--star-ease` 统一节奏。
- **工具**：新增 `prefersReducedMotion()`；JS 动画据此判断系统偏好，要求减弱动效时直接跳到终态。
- **开发预览**：新增「动效」分组与 5 个 demo，卡片按顺序错峰入场。

### 变更 Changed

- **预览页**：组件计数与空态文案改为按 registry 长度取值，不再写死 14。
- **测试环境**：`vitest.setup.ts` 补 `matchMedia` 与 `requestAnimationFrame` 桩，rAF 驱动的组件在 jsdom 里能完整跑帧。

### 修复 Fixed

- **`DialogClose` 上下错位**：原行为是组件内置 `mt-2` 与 `self-end`，和 `Button` 并排时会错开 8px；现在只负责自身外观，间距与对齐交给使用方。

### 升级与使用 Upgrading & Usage

- **安装**：`npm i @starui/react@0.2.0`（当时的包名），装完重启开发服务器即可。
- **配置**：想调整动效节奏可覆盖 `--star-duration-fast`（默认 120ms）与 `--star-duration-slow`（默认 320ms），不覆盖即用默认值。
- **回滚**：把 `starui` 锁回 `0.1.1`，并删掉 `Accordion`、`NumberTicker`、`HoldToConfirm`、`CopyButton`、`LoadingButton` 的引用；无数据迁移。

### 完整变更 Full Changelog

**Full Changelog**: [v0.1.1...v0.2.0](../../compare/v0.1.1...v0.2.0)

## [0.1.1] - 2026-12-04

新增 Vite 开发预览页，14 个组件可以边改边看；同时修掉首次安装依赖后暴露的三处错误，`npm run verify` 现在能从零跑通。本版只影响仓库内的开发流程，npm 产物结构与样式入口保持不变。

### 新增 Added

- **开发预览**：新增 `playground/`（Vite + React Fast Refresh），14 个组件各配一份 demo，含分组导航、搜索（`/` 聚焦）、亮暗切换、320 / 768 / 1024 / 全宽视口、源码展示与一键复制、`#button` 式锚点直链。
- **依赖**：新增 devDependencies `vite`、`@vitejs/plugin-react`、`@tailwindcss/vite`、`@types/node`。
- **配置**：新增 `vite.config.ts`（react + Tailwind 插件、`starui → src/index.ts` 别名、5173 端口）；`tsconfig.json` 的 `include` 纳入 `playground`。

### 变更 Changed

- **脚本分工**：`npm run dev` 改为启动 Vite 预览页，库监听另设 `npm run dev:lib`（`tsup --watch`），「看效果」与「看产物」分开。
- **测试启动**：`npm test` / `npm run test:watch` 改由 `scripts/run-vitest.mjs` 拉起，仓库位于 Windows 目录联接（junction）路径下时先切到真实路径，避免 Vitest 把 `setupFiles` 解析成两条路径而加载失败。
- **ESLint**：为 `scripts/**/*.mjs` 声明 Node 全局对象（`console` / `process` / `Buffer`）。

### 修复 Fixed

- **`Tooltip` 类型错误**：原 `TooltipProps` 与原生 `content` 属性冲突，`tsc` 报 TS2430；改为 `Omit<HTMLAttributes<HTMLSpanElement>, "content">`。
- **测试互相污染**：原 `vitest.setup.ts` 没有清理 DOM，同一文件内多个用例能看到对方渲染的节点，8 个用例报「Found multiple elements」；补 `afterEach(cleanup)` 后恢复。
- **`npm run build` 崩溃**：原 `copy-styles.mjs` 写成 `await readFile(...).trim()`，优先级错误导致 `trim is not a function`；加括号后正常生成 `dist/styles.css`。

### 升级与使用 Upgrading & Usage

- **安装**：本版不改 npm 产物与样式入口，`starui/styles.css` 的引入方式与 0.1.0 一致。
- **配置**：仓库内开发脚本有变：`npm run dev` 改为起 Vite 预览页，库监听改用 `npm run dev:lib`；拉取后按锁文件 `npm ci` 装依赖。
- **回滚**：把 `dev` 脚本恢复为 `tsup --watch`，删掉 `playground/` 与 `vite.config.ts` 即可；无数据迁移。

### 完整变更 Full Changelog

**Full Changelog**: [v0.1.0...v0.1.1](../../compare/v0.1.0...v0.1.1)

## [0.1.0] - 2026-12-03

首个骨架版本：14 个组件、令牌体系、构建链与 CI 就位，尚未发布到 npm。

### 新增 Added

- **构建链**：tsup（ESM + CJS + `.d.ts`）、样式产物合并脚本、ESLint 扁平配置、Vitest + RTL。
- **设计令牌**：`tokens.css` 提供亮暗两套 `--star-*` 变量，附 Tailwind v4 `@theme inline` 映射。
- **基础样式**：`base.css` 只做最小集，不重置宿主。
- **工具**：`cn()`（clsx + tailwind-merge）、`useControllableState()`。
- **组件**：`Button`、`Input`、`Badge`、`Card`、`Switch`、`Tabs`、`Dialog`、`Toast`、`Skeleton`、`Spinner`、`Separator`、`Avatar`、`Progress`、`Tooltip`。
- **文档**：README、快速开始、主题令牌、Button 组件页、贡献指南。
- **CI**：`ci.yml`（typecheck / lint / test / build）、`release.yml`（tag 触发 npm publish + GitHub Release）。

### 升级与使用 Upgrading & Usage

- **安装**：本版未对外发布，产物为 npm 包的 `dist`。
- **配置**：需在全局 CSS 里 `@import "@heikeson/starui/styles.css"`，并让 Tailwind 的 `@source` 扫到库产物。

### 完整变更 Full Changelog

**Full Changelog**: 首个版本，无上一版本可对比（仓库自 [6bcb64c](../../commit/6bcb64c) 起）。

---
