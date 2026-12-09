import type { ComponentType } from "react";

// basic
import { AvatarDemo } from "./demos/basic/avatar.demo";
import avatarCode from "./demos/basic/avatar.demo.tsx?raw";
import { BadgeDemo } from "./demos/basic/badge.demo";
import badgeCode from "./demos/basic/badge.demo.tsx?raw";
import { BreadcrumbDemo } from "./demos/basic/breadcrumb.demo";
import breadcrumbCode from "./demos/basic/breadcrumb.demo.tsx?raw";
import { ButtonDemo } from "./demos/basic/button.demo";
import buttonCode from "./demos/basic/button.demo.tsx?raw";
import { IconDemo } from "./demos/basic/icon.demo";
import iconCode from "./demos/basic/icon.demo.tsx?raw";
import { IconButtonDemo } from "./demos/basic/icon-button.demo";
import iconButtonCode from "./demos/basic/icon-button.demo.tsx?raw";
import { ImageDemo } from "./demos/basic/image.demo";
import imageCode from "./demos/basic/image.demo.tsx?raw";
import { LensDemo } from "./demos/basic/lens.demo";
import lensCode from "./demos/basic/lens.demo.tsx?raw";
import { SeparatorDemo } from "./demos/basic/separator.demo";
import separatorCode from "./demos/basic/separator.demo.tsx?raw";
import { TagDemo } from "./demos/basic/tag.demo";
import tagCode from "./demos/basic/tag.demo.tsx?raw";
import { TimeDemo } from "./demos/basic/time.demo";
import timeCode from "./demos/basic/time.demo.tsx?raw";
import { TitleDemo } from "./demos/basic/title.demo";
import titleCode from "./demos/basic/title.demo.tsx?raw";

// framework
import { AppShellDemo } from "./demos/framework/app-shell.demo";
import appShellCode from "./demos/framework/app-shell.demo.tsx?raw";
import { PageHeaderDemo } from "./demos/framework/page-header.demo";
import pageHeaderCode from "./demos/framework/page-header.demo.tsx?raw";

// container
import { AspectRatioDemo } from "./demos/container/aspect-ratio.demo";
import aspectRatioCode from "./demos/container/aspect-ratio.demo.tsx?raw";
import { GridDemo } from "./demos/container/grid.demo";
import gridCode from "./demos/container/grid.demo.tsx?raw";
import { StackDemo } from "./demos/container/stack.demo";
import stackCode from "./demos/container/stack.demo.tsx?raw";

// interface
import { StatDemo } from "./demos/interface/stat.demo";
import statCode from "./demos/interface/stat.demo.tsx?raw";
import { ToolbarDemo } from "./demos/interface/toolbar.demo";
import toolbarCode from "./demos/interface/toolbar.demo.tsx?raw";

// data
import { ChartDemo } from "./demos/data/chart.demo";
import chartCode from "./demos/data/chart.demo.tsx?raw";
import { DescriptionListDemo } from "./demos/data/description-list.demo";
import descriptionListCode from "./demos/data/description-list.demo.tsx?raw";
import { SortableDemo } from "./demos/data/sortable.demo";
import sortableCode from "./demos/data/sortable.demo.tsx?raw";
import { SortableBoardDemo } from "./demos/data/sortable-board.demo";
import sortableBoardCode from "./demos/data/sortable-board.demo.tsx?raw";
import { TimelineDemo } from "./demos/data/timeline.demo";
import timelineCode from "./demos/data/timeline.demo.tsx?raw";

// interaction
import { ContextMenuDemo } from "./demos/interaction/context-menu.demo";
import contextMenuCode from "./demos/interaction/context-menu.demo.tsx?raw";
import { SortableTreeDemo } from "./demos/interaction/sortable-tree.demo";
import sortableTreeCode from "./demos/interaction/sortable-tree.demo.tsx?raw";
import { SplitPaneDemo } from "./demos/interaction/split-pane.demo";
import splitPaneCode from "./demos/interaction/split-pane.demo.tsx?raw";

// form
import { CalendarDemo } from "./demos/form/calendar.demo";
import calendarCode from "./demos/form/calendar.demo.tsx?raw";
import { CheckboxDemo } from "./demos/form/checkbox.demo";
import checkboxCode from "./demos/form/checkbox.demo.tsx?raw";
import { DatePickerDemo } from "./demos/form/date-picker.demo";
import datePickerCode from "./demos/form/date-picker.demo.tsx?raw";
import { DateTimePickerDemo } from "./demos/form/date-time-picker.demo";
import dateTimePickerCode from "./demos/form/date-time-picker.demo.tsx?raw";
import { FormDemo } from "./demos/form/form.demo";
import formCode from "./demos/form/form.demo.tsx?raw";
import { InputDemo } from "./demos/form/input.demo";
import inputCode from "./demos/form/input.demo.tsx?raw";
import { LabelDemo } from "./demos/form/label.demo";
import labelCode from "./demos/form/label.demo.tsx?raw";
import { RadioGroupDemo } from "./demos/form/radio-group.demo";
import radioGroupCode from "./demos/form/radio-group.demo.tsx?raw";
import { RateDemo } from "./demos/form/rate.demo";
import rateCode from "./demos/form/rate.demo.tsx?raw";
import { SegmentedDemo } from "./demos/form/segmented.demo";
import segmentedCode from "./demos/form/segmented.demo.tsx?raw";
import { SelectDemo } from "./demos/form/select.demo";
import selectCode from "./demos/form/select.demo.tsx?raw";
import { SwitchDemo } from "./demos/form/switch.demo";
import switchCode from "./demos/form/switch.demo.tsx?raw";
import { TabsDemo } from "./demos/form/tabs.demo";
import tabsCode from "./demos/form/tabs.demo.tsx?raw";
import { TextareaDemo } from "./demos/form/textarea.demo";
import textareaCode from "./demos/form/textarea.demo.tsx?raw";
import { TimePickerDemo } from "./demos/form/time-picker.demo";
import timePickerCode from "./demos/form/time-picker.demo.tsx?raw";
import { UploadDemo } from "./demos/form/upload.demo";
import uploadCode from "./demos/form/upload.demo.tsx?raw";

// feedback
import { AlertDemo } from "./demos/feedback/alert.demo";
import alertCode from "./demos/feedback/alert.demo.tsx?raw";
import { CountdownDemo } from "./demos/feedback/countdown.demo";
import countdownCode from "./demos/feedback/countdown.demo.tsx?raw";
import { EmptyStateDemo } from "./demos/feedback/empty-state.demo";
import emptyStateCode from "./demos/feedback/empty-state.demo.tsx?raw";
import { NotificationBadgeDemo } from "./demos/feedback/notification-badge.demo";
import notificationBadgeCode from "./demos/feedback/notification-badge.demo.tsx?raw";
import { ProgressDemo } from "./demos/feedback/progress.demo";
import progressCode from "./demos/feedback/progress.demo.tsx?raw";
import { SkeletonDemo } from "./demos/feedback/skeleton.demo";
import skeletonCode from "./demos/feedback/skeleton.demo.tsx?raw";
import { SpinnerDemo } from "./demos/feedback/spinner.demo";
import spinnerCode from "./demos/feedback/spinner.demo.tsx?raw";
import { SuccessCheckDemo } from "./demos/feedback/success-check.demo";
import successCheckCode from "./demos/feedback/success-check.demo.tsx?raw";
import { ToastDemo } from "./demos/feedback/toast.demo";
import toastCode from "./demos/feedback/toast.demo.tsx?raw";
import { LoadingOverlayDemo } from "./demos/feedback/loading-overlay.demo";
import loadingOverlayCode from "./demos/feedback/loading-overlay.demo.tsx?raw";
import { PageLoaderDemo } from "./demos/feedback/page-loader.demo";
import pageLoaderCode from "./demos/feedback/page-loader.demo.tsx?raw";

// motion
import { AccordionDemo } from "./demos/motion/accordion.demo";
import accordionCode from "./demos/motion/accordion.demo.tsx?raw";
import { BlurFadeDemo } from "./demos/motion/blur-fade.demo";
import blurFadeCode from "./demos/motion/blur-fade.demo.tsx?raw";
import { CopyButtonDemo } from "./demos/motion/copy-button.demo";
import copyButtonCode from "./demos/motion/copy-button.demo.tsx?raw";
import { CursorDemo } from "./demos/motion/cursor.demo";
import cursorCode from "./demos/motion/cursor.demo.tsx?raw";
import { HoldToConfirmDemo } from "./demos/motion/hold-to-confirm.demo";
import holdToConfirmCode from "./demos/motion/hold-to-confirm.demo.tsx?raw";
import { LoadingButtonDemo } from "./demos/motion/loading-button.demo";
import loadingButtonCode from "./demos/motion/loading-button.demo.tsx?raw";
import { MagneticDemo } from "./demos/motion/magnetic.demo";
import magneticCode from "./demos/motion/magnetic.demo.tsx?raw";
import { MarqueeDemo } from "./demos/motion/marquee.demo";
import marqueeCode from "./demos/motion/marquee.demo.tsx?raw";
import { NumberTickerDemo } from "./demos/motion/number-ticker.demo";
import numberTickerCode from "./demos/motion/number-ticker.demo.tsx?raw";
import { ShimmerTextDemo } from "./demos/motion/shimmer-text.demo";
import shimmerTextCode from "./demos/motion/shimmer-text.demo.tsx?raw";
import { ShineBorderDemo } from "./demos/motion/shine-border.demo";
import shineBorderCode from "./demos/motion/shine-border.demo.tsx?raw";
import { SpotlightCardDemo } from "./demos/motion/spotlight-card.demo";
import spotlightCardCode from "./demos/motion/spotlight-card.demo.tsx?raw";
import { StaggerDemo } from "./demos/motion/stagger.demo";
import staggerCode from "./demos/motion/stagger.demo.tsx?raw";
import { TiltCardDemo } from "./demos/motion/tilt-card.demo";
import tiltCardCode from "./demos/motion/tilt-card.demo.tsx?raw";
import { TypewriterDemo } from "./demos/motion/typewriter.demo";
import typewriterCode from "./demos/motion/typewriter.demo.tsx?raw";
import { PageTransitionDemo } from "./demos/motion/page-transition.demo";
import pageTransitionCode from "./demos/motion/page-transition.demo.tsx?raw";
import { SwapTransitionDemo } from "./demos/motion/swap-transition.demo";
import swapTransitionCode from "./demos/motion/swap-transition.demo.tsx?raw";

// layout
import { BackgroundDemo } from "./demos/layout/background.demo";
import backgroundCode from "./demos/layout/background.demo.tsx?raw";
import { CardDemo } from "./demos/layout/card.demo";
import cardCode from "./demos/layout/card.demo.tsx?raw";
import { CarouselDemo } from "./demos/layout/carousel.demo";
import carouselCode from "./demos/layout/carousel.demo.tsx?raw";
import { CodeBlockDemo } from "./demos/layout/code-block.demo";
import codeBlockCode from "./demos/layout/code-block.demo.tsx?raw";
import { DotPatternDemo } from "./demos/layout/dot-pattern.demo";
import dotPatternCode from "./demos/layout/dot-pattern.demo.tsx?raw";
import { FooterDemo } from "./demos/layout/footer.demo";
import footerCode from "./demos/layout/footer.demo.tsx?raw";
import { OrnamentDemo } from "./demos/layout/ornament.demo";
import ornamentCode from "./demos/layout/ornament.demo.tsx?raw";
import { ScrollAreaDemo } from "./demos/layout/scroll-area.demo";
import scrollAreaCode from "./demos/layout/scroll-area.demo.tsx?raw";
import { TableDemo } from "./demos/layout/table.demo";
import tableCode from "./demos/layout/table.demo.tsx?raw";

// overlay
import { DialogDemo } from "./demos/overlay/dialog.demo";
import dialogCode from "./demos/overlay/dialog.demo.tsx?raw";
import { DrawerDemo } from "./demos/overlay/drawer.demo";
import drawerCode from "./demos/overlay/drawer.demo.tsx?raw";
import { PopoverDemo } from "./demos/overlay/popover.demo";
import popoverCode from "./demos/overlay/popover.demo.tsx?raw";
import { TooltipDemo } from "./demos/overlay/tooltip.demo";
import tooltipCode from "./demos/overlay/tooltip.demo.tsx?raw";

// navigation
import { BackTopDemo } from "./demos/navigation/back-top.demo";
import backTopCode from "./demos/navigation/back-top.demo.tsx?raw";
import { PaginationDemo } from "./demos/navigation/pagination.demo";
import paginationCode from "./demos/navigation/pagination.demo.tsx?raw";
import { StepsDemo } from "./demos/navigation/steps.demo";
import stepsCode from "./demos/navigation/steps.demo.tsx?raw";

// theme
import { ThemeProviderDemo } from "./demos/theme/theme-provider.demo";
import themeProviderCode from "./demos/theme/theme-provider.demo.tsx?raw";
import { ThemeToggleDemo } from "./demos/theme/theme-toggle.demo";
import themeToggleCode from "./demos/theme/theme-toggle.demo.tsx?raw";

/** 左侧导航分组，顺序即页面呈现顺序 */
export const demoGroups = [
  { id: "basic", label: "基础", hint: "按钮、图标按钮、徽标、头像、图片、放大镜、标题、标签、图标、时间" },
  { id: "framework", label: "框架", hint: "应用外壳与页面头部" },
  { id: "container", label: "容器", hint: "堆叠、网格与宽高比" },
  { id: "interface", label: "界面", hint: "工具栏与指标" },
  { id: "data", label: "数据", hint: "图表、键值表、时间轴与排序" },
  { id: "interaction", label: "交互", hint: "层级排序、可调分栏与上下文菜单" },
  { id: "form", label: "表单", hint: "输入、多行、勾选、单选、分段、评分、选择、上传、日历、日期、日期时间、时间与表单" },
  { id: "feedback", label: "反馈", hint: "提示条、轻提示、加载、进度、骨架、空状态、倒计时" },
  { id: "motion", label: "动效", hint: "跑马灯、错峰、流光、打字机、3D、聚光与光标" },
  { id: "layout", label: "布局", hint: "容器、滚动区、表格、轮播、点阵、背景、页脚与代码块" },
  { id: "overlay", label: "浮层", hint: "弹层、抽屉、气泡与提示" },
  { id: "navigation", label: "导航", hint: "步骤条、分页与回到顶部" },
  { id: "theme", label: "主题", hint: "令牌覆盖与明暗" },
] as const;

/** 分组标识 */
export type DemoGroupId = (typeof demoGroups)[number]["id"];

/** 单个组件的元数据 */
export interface DemoEntry {
  /** 锚点与搜索用的标识 */
  id: string;
  /** 展示名，与库导出同名 */
  name: string;
  /** 所属分组 */
  group: DemoGroupId;
  /** 一句话说明，同时参与搜索 */
  summary: string;
  /** 预览组件 */
  Demo: ComponentType;
  /** demo 源码串，由 Vite 的 ?raw 直接读取文件 */
  code: string;
}

/** 全部组件的预览元数据，顺序即左侧导航顺序 */
export const demos: DemoEntry[] = [
  {
    id: "button",
    name: "Button",
    group: "basic",
    summary: "5 种变体、4 种尺寸，加载态保留原宽度。",
    Demo: ButtonDemo,
    code: buttonCode,
  },
  {
    id: "icon-button",
    name: "Icon Button",
    group: "basic",
    summary: "30 / 38 / 44 三档，方形或正圆；label 自动写进 aria-label 与默认提示。",
    Demo: IconButtonDemo,
    code: iconButtonCode,
  },
  {
    id: "badge",
    name: "Badge",
    group: "basic",
    summary: "7 种语义徽标，胶囊圆角随令牌换肤。",
    Demo: BadgeDemo,
    code: badgeCode,
  },
  {
    id: "avatar",
    name: "Avatar",
    group: "basic",
    summary: "预设 32/40/48 或任意像素，图片 → icon → 文字，超宽等比缩小；组内叠放折 +N。",
    Demo: AvatarDemo,
    code: avatarCode,
  },
  {
    id: "separator",
    name: "Separator",
    group: "basic",
    summary: "水平与垂直分隔，只用背景色实现。",
    Demo: SeparatorDemo,
    code: separatorCode,
  },
  {
    id: "breadcrumb",
    name: "Breadcrumb",
    group: "basic",
    summary: "路径导航，当前页带 aria-current，分隔符可自定义。",
    Demo: BreadcrumbDemo,
    code: breadcrumbCode,
  },
  {
    id: "input",
    name: "Input",
    group: "form",
    summary: "单行输入，支持校验失败与禁用态。",
    Demo: InputDemo,
    code: inputCode,
  },
  {
    id: "switch",
    name: "Switch",
    group: "form",
    summary: "role=switch，受控与非受控都可，空格回车可切。",
    Demo: SwitchDemo,
    code: switchCode,
  },
  {
    id: "segmented",
    name: "Segmented",
    group: "form",
    summary: "radiogroup 语义，方向键循环选中，选中块随尺寸滑动。",
    Demo: SegmentedDemo,
    code: segmentedCode,
  },
  {
    id: "tabs",
    name: "Tabs",
    group: "form",
    summary: "方向键切换，面板用 hidden 保留内部状态。",
    Demo: TabsDemo,
    code: tabsCode,
  },
  {
    id: "checkbox",
    name: "Checkbox",
    group: "form",
    summary: "原生 input 实现，支持半选与校验态。",
    Demo: CheckboxDemo,
    code: checkboxCode,
  },
  {
    id: "textarea",
    name: "Textarea",
    group: "form",
    summary: "多行输入，可选随内容自动撑高。",
    Demo: TextareaDemo,
    code: textareaCode,
  },
  {
    id: "label",
    name: "Label",
    group: "form",
    summary: "表单标签，靠 htmlFor 与控件关联。",
    Demo: LabelDemo,
    code: labelCode,
  },
  {
    id: "toast",
    name: "Toast",
    group: "feedback",
    summary: "Provider + useToast，portal 渲染，自动消失。",
    Demo: ToastDemo,
    code: toastCode,
  },
  {
    id: "alert",
    name: "Alert",
    group: "feedback",
    summary: "5 种语气的行内提示条，左侧色条 + 低饱和小底，可关闭或通栏。",
    Demo: AlertDemo,
    code: alertCode,
  },
  {
    id: "spinner",
    name: "Spinner",
    group: "feedback",
    summary: "3 种尺寸的加载转圈，label 供读屏播报。",
    Demo: SpinnerDemo,
    code: spinnerCode,
  },
  {
    id: "progress",
    name: "Progress",
    group: "feedback",
    summary: "带 aria-valuenow 的进度条，宽度过渡随动效开关。",
    Demo: ProgressDemo,
    code: progressCode,
  },
  {
    id: "skeleton",
    name: "Skeleton",
    group: "feedback",
    summary: "block / text / circle 三种占位形态。",
    Demo: SkeletonDemo,
    code: skeletonCode,
  },
  {
    id: "loading-overlay",
    name: "LoadingOverlay",
    group: "feedback",
    summary: "容器 / 全屏 / 内联三形态遮罩，带延迟显示、最短可见与滚动锁定。",
    Demo: LoadingOverlayDemo,
    code: loadingOverlayCode,
  },
  {
    id: "page-loader",
    name: "PageLoader",
    group: "feedback",
    summary: "路由级顶部进度条，假进度停在 90% 等完成，收尾补满后淡出。",
    Demo: PageLoaderDemo,
    code: pageLoaderCode,
  },
  {
    id: "accordion",
    name: "Accordion",
    group: "motion",
    summary: "grid-template-rows 0fr → 1fr 过渡，单开或多开。",
    Demo: AccordionDemo,
    code: accordionCode,
  },
  {
    id: "number-ticker",
    name: "Number Ticker",
    group: "motion",
    summary: "rAF 缓出插值，减弱动效时直接跳到终值。",
    Demo: NumberTickerDemo,
    code: numberTickerCode,
  },
  {
    id: "hold-to-confirm",
    name: "Hold to Confirm",
    group: "motion",
    summary: "按住 1.2s 走满环形进度才触发，松手回弹。",
    Demo: HoldToConfirmDemo,
    code: holdToConfirmCode,
  },
  {
    id: "copy-button",
    name: "Copy Button",
    group: "motion",
    summary: "成功/失败三态切换，1.6s 后自动复原。",
    Demo: CopyButtonDemo,
    code: copyButtonCode,
  },
  {
    id: "loading-button",
    name: "Loading Button",
    group: "motion",
    summary: "加载时原文案占位、转圈叠加，宽度不跳。",
    Demo: LoadingButtonDemo,
    code: loadingButtonCode,
  },
  {
    id: "tilt-card",
    name: "Tilt Card",
    group: "motion",
    summary: "3D 倾斜 + 跟随指针的高光，移出回正。",
    Demo: TiltCardDemo,
    code: tiltCardCode,
  },
  {
    id: "spotlight-card",
    name: "Spotlight Card",
    group: "motion",
    summary: "指针聚光卡片，只改两个 CSS 变量。",
    Demo: SpotlightCardDemo,
    code: spotlightCardCode,
  },
  {
    id: "blur-fade",
    name: "Blur Fade",
    group: "motion",
    summary: "进入视口后模糊淡入，可按 delay 错峰。",
    Demo: BlurFadeDemo,
    code: blurFadeCode,
  },
  {
    id: "shine-border",
    name: "Shine Border",
    group: "motion",
    summary: "沿边缘旋转的流光边框，可换色与时长。",
    Demo: ShineBorderDemo,
    code: shineBorderCode,
  },
  {
    id: "magnetic",
    name: "Magnetic",
    group: "motion",
    summary: "把子元素吸向指针，移出归位。",
    Demo: MagneticDemo,
    code: magneticCode,
  },
  {
    id: "card",
    name: "Card",
    group: "layout",
    summary: "容器 + Header/Title/Description/Content/Footer；5 外观、flush 与可编程圆角。",
    Demo: CardDemo,
    code: cardCode,
  },
  {
    id: "dialog",
    name: "Dialog",
    group: "overlay",
    summary: "原生 dialog + showModal，焦点陷阱交给浏览器。",
    Demo: DialogDemo,
    code: dialogCode,
  },
  {
    id: "tooltip",
    name: "Tooltip",
    group: "overlay",
    summary: "CSS 驱动的气泡，hover 与 focus-within 触发。",
    Demo: TooltipDemo,
    code: tooltipCode,
  },
  {
    id: "popover",
    name: "Popover",
    group: "overlay",
    summary: "点击展开的锚定气泡，入场 / 退场动画可关。",
    Demo: PopoverDemo,
    code: popoverCode,
  },
  {
    id: "notification-badge",
    name: "Notification Badge",
    group: "feedback",
    summary: "未读角标，超上限显示 99+，count 为 0 退化为圆点。",
    Demo: NotificationBadgeDemo,
    code: notificationBadgeCode,
  },
  {
    id: "success-check",
    name: "Success Check",
    group: "feedback",
    summary: "圆圈淡入后描出勾选路径，失败态换色不换形。",
    Demo: SuccessCheckDemo,
    code: successCheckCode,
  },
  {
    id: "marquee",
    name: "Marquee",
    group: "motion",
    summary: "内容复制首尾相接滚动，只动 transform，悬停暂停。",
    Demo: MarqueeDemo,
    code: marqueeCode,
  },
  {
    id: "stagger",
    name: "Stagger",
    group: "motion",
    summary: "直接子元素按顺序淡入上移，延迟写在子元素的 transition-delay 上。",
    Demo: StaggerDemo,
    code: staggerCode,
  },
  {
    id: "shimmer-text",
    name: "Shimmer Text",
    group: "motion",
    summary: "渐变按文字裁切，只动 background-position，不抖布局。",
    Demo: ShimmerTextDemo,
    code: shimmerTextCode,
  },
  {
    id: "image",
    name: "Image",
    group: "basic",
    summary: "加载淡入、失败占位；preview 开启后点击进灯箱。",
    Demo: ImageDemo,
    code: imageCode,
  },
  {
    id: "lens",
    name: "Lens",
    group: "basic",
    summary: "圆形放大镜跟随指针，支持键盘移动与固定镜片；倍数 / 尺寸可调。",
    Demo: LensDemo,
    code: lensCode,
  },
  {
    id: "title",
    name: "Title",
    group: "basic",
    summary: "小字 + 主标题 + 说明的三段排版，可选底部细线。",
    Demo: TitleDemo,
    code: titleCode,
  },
  {
    id: "scroll-area",
    name: "Scroll Area",
    group: "layout",
    summary: "把系统滚动条换成细圆角样式，滚动惯性留在容器内。",
    Demo: ScrollAreaDemo,
    code: scrollAreaCode,
  },
  {
    id: "select",
    name: "Select",
    group: "form",
    summary: "combobox + listbox：方向键 / Enter / Esc，内联或 portal 自动上翻。",
    Demo: SelectDemo,
    code: selectCode,
  },
  {
    id: "upload",
    name: "Upload",
    group: "form",
    summary: "拖拽或点击选文件，按大小上限过滤并列出已选。",
    Demo: UploadDemo,
    code: uploadCode,
  },
  {
    id: "calendar",
    name: "Calendar",
    group: "form",
    summary: "紧凑 42 格、年视图与大月历；跨天事件条、区间高亮与事件点击。",
    Demo: CalendarDemo,
    code: calendarCode,
  },
  {
    id: "carousel",
    name: "Carousel",
    group: "layout",
    summary: "弹簧滑动换页，横纵方向都按整页位移；悬停 / 聚焦 / 拖拽时暂停，箭头、圆点与方向键可用。",
    Demo: CarouselDemo,
    code: carouselCode,
  },
  {
    id: "table",
    name: "Table",
    group: "layout",
    summary: "虚线分行、hover 整行铺底；窄屏保留列宽横向滚动，展开行与排序图标都有过渡。",
    Demo: TableDemo,
    code: tableCode,
  },
  {
    id: "tag",
    name: "Tag",
    group: "basic",
    summary: "4 外观 × 3 尺寸（24/32/40）× 13 色板，1.5px 描边，可点击 / 关闭 / 禁用。",
    Demo: TagDemo,
    code: tagCode,
  },
  {
    id: "empty-state",
    name: "Empty State",
    group: "feedback",
    summary: "虚线圆 + 居中排版的空状态，图标与操作可自定义。",
    Demo: EmptyStateDemo,
    code: emptyStateCode,
  },
  {
    id: "pagination",
    name: "Pagination",
    group: "navigation",
    summary: "首尾常驻、当前页两侧留位，断开处省略号。",
    Demo: PaginationDemo,
    code: paginationCode,
  },
  {
    id: "back-top",
    name: "Back Top",
    group: "navigation",
    summary: "滚动超过阈值浮出，点击平滑回顶；可指定滚动容器。",
    Demo: BackTopDemo,
    code: backTopCode,
  },
  {
    id: "steps",
    name: "Steps",
    group: "navigation",
    summary: "横向 / 纵向步骤，当前步 aria-current，可点击已到达步骤并支持出错态。",
    Demo: StepsDemo,
    code: stepsCode,
  },
  {
    id: "radio-group",
    name: "Radio Group",
    group: "form",
    summary: "原生 radio 承载语义，圆点与焦点环自绘，支持横排。",
    Demo: RadioGroupDemo,
    code: radioGroupCode,
  },
  {
    id: "rate",
    name: "Rate",
    group: "form",
    summary: "悬停预览、点击落值，只读形态用于展示。",
    Demo: RateDemo,
    code: rateCode,
  },
  {
    id: "typewriter",
    name: "Typewriter",
    group: "motion",
    summary: "逐字打出，多段轮流播放；减弱动效时整段显示。",
    Demo: TypewriterDemo,
    code: typewriterCode,
  },
  {
    id: "page-transition",
    name: "PageTransition",
    group: "motion",
    summary: "页面切换：fade / slide / scale / reveal 四种形态，带前进后退方向。",
    Demo: PageTransitionDemo,
    code: pageTransitionCode,
  },
  {
    id: "swap-transition",
    name: "SwapTransition",
    group: "motion",
    summary: "组件切换：五种形态，默认做容器高度过渡，避免内容换页时布局跳。",
    Demo: SwapTransitionDemo,
    code: swapTransitionCode,
  },
  {
    id: "countdown",
    name: "Countdown",
    group: "feedback",
    summary: "每秒刷新、等宽数字，到点停在 00:00 并回调一次。",
    Demo: CountdownDemo,
    code: countdownCode,
  },
  {
    id: "drawer",
    name: "Drawer",
    group: "overlay",
    summary: "四向抽屉，遮罩可关；overlay 覆盖或 push 挤压布局。",
    Demo: DrawerDemo,
    code: drawerCode,
  },
  {
    id: "theme-provider",
    name: "Theme Provider",
    group: "theme",
    summary: "在子树根节点覆盖 --star-* 令牌，亮暗各一份。",
    Demo: ThemeProviderDemo,
    code: themeProviderCode,
  },
  {
    id: "theme-toggle",
    name: "Theme Toggle",
    group: "theme",
    summary: "六种亮暗切换样式：图标互换、滑块、翻转、日食、圆形揭幕与三态。",
    Demo: ThemeToggleDemo,
    code: themeToggleCode,
  },
  {
    id: "date-picker",
    name: "Date Picker",
    group: "form",
    summary: "date / month / year / range 四模式，3 档尺寸、禁用日与 footer 槽位。",
    Demo: DatePickerDemo,
    code: datePickerCode,
  },
  {
    id: "time-picker",
    name: "Time Picker",
    group: "form",
    summary: "时 / 分 / 秒三列，step 控制分钟粒度，支持此刻、确定与清空。",
    Demo: TimePickerDemo,
    code: timePickerCode,
  },
  {
    id: "date-time-picker",
    name: "Date Time Picker",
    group: "form",
    summary: "日期网格与时间列共用一张面板，一次完成日期、时分秒与确定。",
    Demo: DateTimePickerDemo,
    code: dateTimePickerCode,
  },
  {
    id: "form",
    name: "Form",
    group: "form",
    summary: "horizontal / vertical / inline 布局，必填标记、校验时机与 useForm。",
    Demo: FormDemo,
    code: formCode,
  },
  {
    id: "code-block",
    name: "Code Block",
    group: "layout",
    summary: "默认自动换行，可切换横向滚动；代码样式包注册与切换。",
    Demo: CodeBlockDemo,
    code: codeBlockCode,
  },
  {
    id: "cursor",
    name: "Cursor",
    group: "motion",
    summary: "4 种光标形态 × 3 档尺寸，可开拖尾与差值混合。",
    Demo: CursorDemo,
    code: cursorCode,
  },
  {
    id: "icon",
    name: "Icon",
    group: "basic",
    summary: "统一 SVG 尺寸、线宽、语气与旋转，不绑定图标库。",
    Demo: IconDemo,
    code: iconCode,
  },
  {
    id: "time",
    name: "Time",
    group: "basic",
    summary: "relative / absolute / calendar 三档，live 自动刷新相对时间。",
    Demo: TimeDemo,
    code: timeCode,
  },
  {
    id: "background",
    name: "Background",
    group: "layout",
    summary: "dot / grid / ray / gradient 四图案 × 3 密度 × 3 渐隐，纯 CSS。",
    Demo: BackgroundDemo,
    code: backgroundCode,
  },
  {
    id: "dot-pattern",
    name: "Dot Pattern",
    group: "layout",
    summary: "SVG pattern 平铺点阵，间距 / 半径 / 位移可调，支持呼吸光晕与渐隐。",
    Demo: DotPatternDemo,
    code: dotPatternCode,
  },
  {
    id: "ornament",
    name: "Ornament",
    group: "layout",
    summary: "15 种 SVG 装饰形态，绝对定位贴边；材质包可统一改色、旋转与显隐。",
    Demo: OrnamentDemo,
    code: ornamentCode,
  },
  {
    id: "footer",
    name: "Footer",
    group: "layout",
    summary: "simple / columns / social 三种版式，分隔线与槽位可换。",
    Demo: FooterDemo,
    code: footerCode,
  },
  {
    id: "app-shell",
    name: "App Shell",
    group: "framework",
    summary: "header / sidebar / content / footer 四槽位框架，支持左右侧栏、吸顶与内容宽度。",
    Demo: AppShellDemo,
    code: appShellCode,
  },
  {
    id: "page-header",
    name: "Page Header",
    group: "framework",
    summary: "路径、眉题、标题、说明、操作区与元信息统一排版，可吸顶或居中。",
    Demo: PageHeaderDemo,
    code: pageHeaderCode,
  },
  {
    id: "stack",
    name: "Stack",
    group: "container",
    summary: "一维 flex 堆叠：方向、间距、对齐、分布、换行与语义元素。",
    Demo: StackDemo,
    code: stackCode,
  },
  {
    id: "grid",
    name: "Grid",
    group: "container",
    summary: "固定列数或 auto-fit 最小列宽，支持密集回填与语义容器。",
    Demo: GridDemo,
    code: gridCode,
  },
  {
    id: "aspect-ratio",
    name: "Aspect Ratio",
    group: "container",
    summary: "宽高比、圆角、高度约束与裁切开关，适合媒体和骨架占位。",
    Demo: AspectRatioDemo,
    code: aspectRatioCode,
  },
  {
    id: "toolbar",
    name: "Toolbar",
    group: "interface",
    summary: "横向滚动、换行与纵向操作列，三档尺寸和三种外观。",
    Demo: ToolbarDemo,
    code: toolbarCode,
  },
  {
    id: "stat",
    name: "Stat",
    group: "interface",
    summary: "指标值、前后缀、趋势语义、图标、说明与加载骨架。",
    Demo: StatDemo,
    code: statCode,
  },
  {
    id: "chart",
    name: "Chart",
    group: "data",
    summary: "Recharts 图表族：折线、面积、柱状、饼环与雷达，共用数据 / 系列 API。",
    Demo: ChartDemo,
    code: chartCode,
  },
  {
    id: "description-list",
    name: "Description List",
    group: "data",
    summary: "dl / dt / dd 语义的键值表，1–3 列、横纵版式、分隔线与跨列。",
    Demo: DescriptionListDemo,
    code: descriptionListCode,
  },
  {
    id: "timeline",
    name: "Timeline",
    group: "data",
    summary: "时间列可放左右，语气节点 + 呼吸进行中；反转用于最新在前。",
    Demo: TimelineDemo,
    code: timelineCode,
  },
  {
    id: "sortable",
    name: "Sortable",
    group: "data",
    summary: "拖动排序列表，支持受控顺序、新增项对齐、横向布局与完整键盘移动。",
    Demo: SortableDemo,
    code: sortableCode,
  },
  {
    id: "sortable-board",
    name: "Sortable Board",
    group: "data",
    summary: "跨列拖动看板，支持列内重排、跨列移动、空列投放、移动限制与键盘操作。",
    Demo: SortableBoardDemo,
    code: sortableBoardCode,
  },
  {
    id: "sortable-tree",
    name: "Sortable Tree",
    group: "interaction",
    summary: "多层级拖动树，支持跨层级投放、可拖动层级白名单、最大深度与键盘浏览。",
    Demo: SortableTreeDemo,
    code: sortableTreeCode,
  },
  {
    id: "split-pane",
    name: "Split Pane",
    group: "interaction",
    summary: "左右 / 上下可调分栏，指针拖动经 rAF 合并，支持方向键、边界与双击复位。",
    Demo: SplitPaneDemo,
    code: splitPaneCode,
  },
  {
    id: "context-menu",
    name: "Context Menu",
    group: "interaction",
    summary: "右键或键盘触发，portal 视口夹取；方向键循环、禁用项跳过、Esc 归还焦点。",
    Demo: ContextMenuDemo,
    code: contextMenuCode,
  },
];

/** 按 id 找分组名，用于卡片上的小标签 */
export function groupLabel(group: DemoGroupId): string {
  return demoGroups.find((item) => item.id === group)?.label ?? "";
}
