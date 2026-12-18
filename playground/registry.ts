import type { ComponentType } from "react";

type DemoModule = Record<string, unknown>;
type DemoLoader = () => Promise<DemoModule>;
type SourceLoader = () => Promise<string>;

const demoLoaders = import.meta.glob<DemoModule>("./demos/**/*.demo.tsx");
const sourceLoaders = import.meta.glob<string>("./demos/**/*.demo.tsx", {
  query: "?raw",
  import: "default",
});

/** 只加载当前路由对应的 demo 模块，保持目录元数据可同步用于导航和搜索。 */
export function loadDemo(entry: Pick<DemoEntry, "group" | "id">): Promise<{ default: ComponentType }> {
  const key = "./demos/" + entry.group + "/" + entry.id + ".demo.tsx";
  const loader: DemoLoader | undefined = demoLoaders[key];
  if (!loader) return Promise.reject(new Error("[starui] demo 文件不存在：" + key));

  return loader().then((module) => {
    const exported = Object.entries(module).find(
      ([name, value]) => name.endsWith("Demo") && typeof value === "function",
    )?.[1];
    if (!exported) throw new Error("[starui] demo 没有导出 *Demo 组件：" + key);
    return { default: exported as ComponentType };
  });
}

/** 只读取当前路由的源码文件，不把全部 ?raw 源码塞进首屏模块。 */
export function loadDemoCode(entry: Pick<DemoEntry, "group" | "id">): Promise<string> {
  const key = "./demos/" + entry.group + "/" + entry.id + ".demo.tsx";
  const loader: SourceLoader | undefined = sourceLoaders[key];
  if (!loader) return Promise.reject(new Error("[starui] demo 源码不存在：" + key));
  return loader();
}

/** 左侧导航分组，顺序即页面呈现顺序 */
export const demoGroups = [
  { id: "basic", label: "基础", hint: "按钮、图标按钮、徽标、头像、图片、放大镜、标题、标签、图标、时间", labelEn: "Basic", hintEn: "Buttons, icon buttons, badges, avatars, images, lens, titles, tags, icons, time" },
  { id: "framework", label: "框架", hint: "应用外壳与页面头部", labelEn: "Framework", hintEn: "App shell and page header" },
  { id: "container", label: "容器", hint: "堆叠、网格与宽高比", labelEn: "Container", hintEn: "Stack, grid and aspect ratio" },
  { id: "interface", label: "界面", hint: "工具栏与指标", labelEn: "Interface", hintEn: "Toolbar and stat" },
  { id: "data", label: "数据", hint: "图表、键值表、时间轴与排序", labelEn: "Data", hintEn: "Charts, description lists, timeline and sorting" },
  { id: "interaction", label: "交互", hint: "层级排序、可调分栏与上下文菜单", labelEn: "Interaction", hintEn: "Tree sorting, split pane and context menu" },
  { id: "form", label: "表单", hint: "输入、多行、勾选、单选、分段、评分、选择、上传、日历、日期、日期时间、表单、表单分段与表单弹窗", labelEn: "Form", hintEn: "Inputs, text areas, checkboxes, radios, segmented, rate, select, upload, calendar, date/time pickers, form, form section and form dialog" },
  { id: "feedback", label: "反馈", hint: "提示条、轻提示、加载、进度、骨架、空状态、倒计时", labelEn: "Feedback", hintEn: "Alert, toast, loading, progress, skeleton, empty state and countdown" },
  { id: "motion", label: "动效", hint: "跑马灯、错峰、流光、打字机、3D、聚光与光标", labelEn: "Motion", hintEn: "Marquee, stagger, shimmer, typewriter, 3D, spotlight and cursor" },
  { id: "layout", label: "布局", hint: "容器、滚动区、表格、轮播、点阵、背景、页脚与代码块", labelEn: "Layout", hintEn: "Containers, scroll area, table, carousel, dot/background patterns, footer and code block" },
  { id: "overlay", label: "浮层", hint: "弹层、确认弹窗、抽屉、气泡与提示", labelEn: "Overlay", hintEn: "Dialogs, confirm dialog, drawer, popover and tooltip" },
  { id: "share", label: "分享", hint: "二维码、海报与分享面板", labelEn: "Share", hintEn: "QR code, poster and share panel" },
  { id: "social", label: "互动", hint: "对话消息、评论列表与音乐播放器", labelEn: "Social", hintEn: "Chat messages, comment list and music player" },
  { id: "navigation", label: "导航", hint: "步骤条、分页、命令面板、锚点目录与回到顶部", labelEn: "Navigation", hintEn: "Steps, pagination, command palette, anchor toc and back to top" },
  { id: "theme", label: "主题", hint: "令牌覆盖与明暗", labelEn: "Theme", hintEn: "Token overrides and light/dark" },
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
  /** One-line summary used when the UI language is English */
  summaryEn: string;
}

/** 全部组件的预览元数据，顺序即左侧导航顺序 */
export const demos: DemoEntry[] = [
  {
    id: "button",
    name: "Button",
    group: "basic",
    summary: "5 种变体、4 种尺寸，加载态保留原宽度。",
    summaryEn: "5 variants and 4 sizes; loading keeps the original width.",
  },
  {
    id: "icon-button",
    name: "Icon Button",
    group: "basic",
    summary: "30 / 38 / 44 三档，方形或正圆；label 自动写进 aria-label 与默认提示。",
    summaryEn: "30 / 38 / 44 presets, square or round; label fills aria-label and the default tooltip.",
  },
  {
    id: "badge",
    name: "Badge",
    group: "basic",
    summary: "7 种语义徽标，胶囊圆角随令牌换肤。",
    summaryEn: "7 semantic badges with pill radius driven by tokens.",
  },
  {
    id: "avatar",
    name: "Avatar",
    group: "basic",
    summary: "预设 32/40/48 或任意像素，图片 → icon → 文字，超宽等比缩小；组内叠放折 +N。",
    summaryEn: "Presets 32/40/48 or any pixel size; image → icon → text, scales down when oversized; stacks fold to +N.",
  },
  {
    id: "separator",
    name: "Separator",
    group: "basic",
    summary: "水平与垂直分隔，只用背景色实现。",
    summaryEn: "Horizontal and vertical dividers rendered with background color only.",
  },
  {
    id: "breadcrumb",
    name: "Breadcrumb",
    group: "basic",
    summary: "路径导航，当前页带 aria-current，分隔符可自定义。",
    summaryEn: "Breadcrumb navigation with aria-current on the current page and a custom separator.",
  },
  {
    id: "input",
    name: "Input",
    group: "form",
    summary: "单行输入，支持校验失败与禁用态。",
    summaryEn: "Single-line input with invalid and disabled states.",
  },
  {
    id: "switch",
    name: "Switch",
    group: "form",
    summary: "role=switch，受控与非受控都可，空格回车可切。",
    summaryEn: "role=switch, controlled or uncontrolled; toggles with Space or Enter.",
  },
  {
    id: "segmented",
    name: "Segmented",
    group: "form",
    summary: "radiogroup 语义，方向键循环选中，选中块随尺寸滑动。",
    summaryEn: "radiogroup semantics, arrow keys cycle selection, thumb slides with size.",
  },
  {
    id: "tabs",
    name: "Tabs",
    group: "form",
    summary: "方向键切换，面板用 hidden 保留内部状态。",
    summaryEn: "Arrow-key switching; panels stay mounted with hidden to keep internal state.",
  },
  {
    id: "checkbox",
    name: "Checkbox",
    group: "form",
    summary: "原生 input 实现，支持半选与校验态。",
    summaryEn: "Native input with indeterminate and invalid states.",
  },
  {
    id: "textarea",
    name: "Textarea",
    group: "form",
    summary: "多行输入，可选随内容自动撑高。",
    summaryEn: "Multi-line input that can grow with content.",
  },
  {
    id: "label",
    name: "Label",
    group: "form",
    summary: "表单标签，靠 htmlFor 与控件关联。",
    summaryEn: "Form label linked to a control via htmlFor.",
  },
  {
    id: "toast",
    name: "Toast",
    group: "feedback",
    summary: "Provider + useToast，portal 渲染，自动消失。",
    summaryEn: "Provider + useToast, portal-rendered and auto-dismissed.",
  },
  {
    id: "alert",
    name: "Alert",
    group: "feedback",
    summary: "5 种语气的行内提示条，左侧色条 + 低饱和小底，可关闭或通栏。",
    summaryEn: "Inline alerts in 5 tones with a left bar and soft surface; dismissible or full-width.",
  },
  {
    id: "spinner",
    name: "Spinner",
    group: "feedback",
    summary: "3 种尺寸的加载转圈，label 供读屏播报。",
    summaryEn: "3 sizes of loading spinner; label provides screen-reader text.",
  },
  {
    id: "progress",
    name: "Progress",
    group: "feedback",
    summary: "带 aria-valuenow 的进度条，宽度过渡随动效开关。",
    summaryEn: "Progress bar with aria-valuenow; width transition follows motion settings.",
  },
  {
    id: "skeleton",
    name: "Skeleton",
    group: "feedback",
    summary: "block / text / circle 三种占位形态。",
    summaryEn: "block / text / circle placeholder shapes.",
  },
  {
    id: "loading-overlay",
    name: "LoadingOverlay",
    group: "feedback",
    summary: "容器 / 全屏 / 内联三形态遮罩，带延迟显示、最短可见与滚动锁定。",
    summaryEn: "Container / fullscreen / inline overlay with delay, minimum duration and scroll lock.",
  },
  {
    id: "page-loader",
    name: "PageLoader",
    group: "feedback",
    summary: "路由级顶部进度条，假进度停在 90% 等完成，收尾补满后淡出。",
    summaryEn: "Route-level top progress bar; fake progress pauses at 90% until completed, then fills and fades.",
  },
  {
    id: "accordion",
    name: "Accordion",
    group: "motion",
    summary: "grid-template-rows 0fr → 1fr 过渡，单开或多开。",
    summaryEn: "grid-template-rows 0fr → 1fr transition; single or multiple open.",
  },
  {
    id: "number-ticker",
    name: "Number Ticker",
    group: "motion",
    summary: "rAF 缓出插值，减弱动效时直接跳到终值。",
    summaryEn: "rAF eased interpolation; jumps straight to the target when motion is reduced.",
  },
  {
    id: "hold-to-confirm",
    name: "Hold to Confirm",
    group: "motion",
    summary: "按住 1.2s 走满环形进度才触发，松手回弹。",
    summaryEn: "Hold 1.2s to complete a ring; releasing springs back.",
  },
  {
    id: "copy-button",
    name: "Copy Button",
    group: "motion",
    summary: "成功/失败三态切换，1.6s 后自动复原。",
    summaryEn: "Three states (idle/success/error) and auto resets after 1.6s.",
  },
  {
    id: "loading-button",
    name: "Loading Button",
    group: "motion",
    summary: "加载时原文案占位、转圈叠加，宽度不跳。",
    summaryEn: "Keeps original label space and overlays a spinner while loading; width stays stable.",
  },
  {
    id: "tilt-card",
    name: "Tilt Card",
    group: "motion",
    summary: "3D 倾斜 + 跟随指针的高光，移出回正。",
    summaryEn: "3D tilt with pointer-following glare; resets on pointer leave.",
  },
  {
    id: "spotlight-card",
    name: "Spotlight Card",
    group: "motion",
    summary: "指针聚光卡片，只改两个 CSS 变量。",
    summaryEn: "Pointer spotlight card that only updates two CSS variables.",
  },
  {
    id: "blur-fade",
    name: "Blur Fade",
    group: "motion",
    summary: "进入视口后模糊淡入，可按 delay 错峰。",
    summaryEn: "Blur-fade in when entering the viewport; stagger with delay.",
  },
  {
    id: "shine-border",
    name: "Shine Border",
    group: "motion",
    summary: "沿边缘旋转的流光边框，可换色与时长。",
    summaryEn: "Glowing border rotating around the edges; color and duration customizable.",
  },
  {
    id: "magnetic",
    name: "Magnetic",
    group: "motion",
    summary: "把子元素吸向指针，移出归位。",
    summaryEn: "Pulls children toward the pointer and springs back on leave.",
  },
  {
    id: "card",
    name: "Card",
    group: "layout",
    summary: "容器 + Header/Title/Description/Content/Footer；5 外观、flush 与可编程圆角。",
    summaryEn: "Container + Header/Title/Description/Content/Footer; 5 variants, flush and programmable radius.",
  },
  {
    id: "dialog",
    name: "Dialog",
    group: "overlay",
    summary: "原生 dialog + showModal，焦点陷阱交给浏览器。",
    summaryEn: "Native dialog + showModal; focus trapping handled by the browser.",
  },
  {
    id: "tooltip",
    name: "Tooltip",
    group: "overlay",
    summary: "CSS 驱动的气泡，hover 与 focus-within 触发。",
    summaryEn: "CSS-driven bubble triggered by hover and focus-within.",
  },
  {
    id: "popover",
    name: "Popover",
    group: "overlay",
    summary: "点击展开的锚定气泡，入场 / 退场动画可关。",
    summaryEn: "Click-to-open anchored bubble; enter/exit motion can be disabled.",
  },
  {
    id: "notification-badge",
    name: "Notification Badge",
    group: "feedback",
    summary: "未读角标，超上限显示 99+，count 为 0 退化为圆点。",
    summaryEn: "Unread badge shows 99+ above max and collapses to a dot at count 0.",
  },
  {
    id: "success-check",
    name: "Success Check",
    group: "feedback",
    summary: "圆圈淡入后描出勾选路径，失败态换色不换形。",
    summaryEn: "Circle fades in and strokes a check path; error tone changes color only.",
  },
  {
    id: "marquee",
    name: "Marquee",
    group: "motion",
    summary: "内容复制首尾相接滚动，只动 transform，悬停暂停。",
    summaryEn: "Duplicate content scrolls seamlessly with transform only; pauses on hover.",
  },
  {
    id: "stagger",
    name: "Stagger",
    group: "motion",
    summary: "直接子元素按顺序淡入上移，延迟写在子元素的 transition-delay 上。",
    summaryEn: "Direct children fade up in sequence with delays on transition-delay.",
  },
  {
    id: "shimmer-text",
    name: "Shimmer Text",
    group: "motion",
    summary: "渐变按文字裁切，只动 background-position，不抖布局。",
    summaryEn: "Gradient clipped to text, animating only background-position with no layout shift.",
  },
  {
    id: "image",
    name: "Image",
    group: "basic",
    summary: "加载淡入、失败占位；preview 开启后点击进灯箱。",
    summaryEn: "Fade-in on load, fallback on error; preview opens the lightbox on click.",
  },
  {
    id: "lens",
    name: "Lens",
    group: "basic",
    summary: "圆形放大镜跟随指针，支持键盘移动与固定镜片；倍数 / 尺寸可调。",
    summaryEn: "Circular magnifier follows pointer with keyboard support and static mode; zoom and size adjustable.",
  },
  {
    id: "title",
    name: "Title",
    group: "basic",
    summary: "小字 + 主标题 + 说明的三段排版，可选底部细线。",
    summaryEn: "Eyebrow + title + description layout with optional bottom divider.",
  },
  {
    id: "scroll-area",
    name: "Scroll Area",
    group: "layout",
    summary: "把系统滚动条换成细圆角样式，滚动惯性留在容器内。",
    summaryEn: "Replaces native scrollbars with thin rounded ones; scroll chaining stays inside.",
  },
  {
    id: "select",
    name: "Select",
    group: "form",
    summary: "combobox + listbox：方向键 / Enter / Esc，内联或 portal 自动上翻。",
    summaryEn: "combobox + listbox: arrow keys / Enter / Esc; inline or portal with auto flip.",
  },
  {
    id: "upload",
    name: "Upload",
    group: "form",
    summary: "拖拽或点击选文件，按大小上限过滤并列出已选。",
    summaryEn: "Drag or click to pick files, filter by size limit and list selections.",
  },
  {
    id: "calendar",
    name: "Calendar",
    group: "form",
    summary: "紧凑 42 格、年视图与大月历；跨天事件条、区间高亮与事件点击。",
    summaryEn: "Compact 42-cell grid, year view and large calendar; multi-day events, range highlight and event clicks.",
  },
  {
    id: "carousel",
    name: "Carousel",
    group: "layout",
    summary: "弹簧滑动换页，横纵方向都按整页位移；悬停 / 聚焦 / 拖拽时暂停，箭头、圆点与方向键可用。",
    summaryEn: "Spring slide between full-page slides in both axes; pauses on hover/focus/drag; arrows, dots and keyboard supported.",
  },
  {
    id: "table",
    name: "Table",
    group: "layout",
    summary: "虚线分行、hover 整行铺底；窄屏保留列宽横向滚动，展开行与排序图标都有过渡。",
    summaryEn: "Dashed row separators, full-row hover; horizontal scroll preserves column widths on narrow screens; expandable rows and sort icons animate.",
  },
  {
    id: "tag",
    name: "Tag",
    group: "basic",
    summary: "4 外观 × 3 尺寸（24/32/40）× 13 色板，1.5px 描边，可点击 / 关闭 / 禁用。",
    summaryEn: "4 variants × 3 sizes (24/32/40) × 13 colors, 1.5px border; clickable, closable or disabled.",
  },
  {
    id: "empty-state",
    name: "Empty State",
    group: "feedback",
    summary: "虚线圆 + 居中排版的空状态，图标与操作可自定义。",
    summaryEn: "Dashed circle + centered layout; icon and action customizable.",
  },
  {
    id: "pagination",
    name: "Pagination",
    group: "navigation",
    summary: "首尾常驻、当前页两侧留位，断开处省略号。",
    summaryEn: "First/last always shown, slots around current page, ellipsis at gaps.",
  },
  {
    id: "back-top",
    name: "Back Top",
    group: "navigation",
    summary: "滚动超过阈值浮出，点击平滑回顶；可指定滚动容器。",
    summaryEn: "Appears past a scroll threshold with smooth scroll to top; custom scroll container supported.",
  },
  {
    id: "steps",
    name: "Steps",
    group: "navigation",
    summary: "横向 / 纵向步骤，当前步 aria-current，可点击已到达步骤并支持出错态。",
    summaryEn: "Horizontal / vertical steps with aria-current; completed steps clickable and error state supported.",
  },
  {
    id: "radio-group",
    name: "Radio Group",
    group: "form",
    summary: "原生 radio 承载语义，圆点与焦点环自绘，支持横排。",
    summaryEn: "Native radio semantics with custom dot and focus ring; horizontal layout supported.",
  },
  {
    id: "rate",
    name: "Rate",
    group: "form",
    summary: "悬停预览、点击落值，只读形态用于展示。",
    summaryEn: "Hover preview and click to select; read-only mode for display.",
  },
  {
    id: "typewriter",
    name: "Typewriter",
    group: "motion",
    summary: "逐字打出，多段轮流播放；减弱动效时整段显示。",
    summaryEn: "Types character by character and cycles multiple segments; shows full text under reduced motion.",
  },
  {
    id: "page-transition",
    name: "PageTransition",
    group: "motion",
    summary: "页面切换：fade / slide / scale / reveal 四种形态，带前进后退方向。",
    summaryEn: "Page switching: fade / slide / scale / reveal with forward/back direction.",
  },
  {
    id: "swap-transition",
    name: "SwapTransition",
    group: "motion",
    summary: "组件切换：五种形态，默认做容器高度过渡，避免内容换页时布局跳。",
    summaryEn: "In-place content switching with five styles; animates container height by default to avoid layout jumps.",
  },
  {
    id: "countdown",
    name: "Countdown",
    group: "feedback",
    summary: "每秒刷新、等宽数字，到点停在 00:00 并回调一次。",
    summaryEn: "Ticks every second with tabular digits; stops at 00:00 and calls onEnd once.",
  },
  {
    id: "drawer",
    name: "Drawer",
    group: "overlay",
    summary: "四向抽屉，遮罩可关；overlay 覆盖或 push 挤压布局。",
    summaryEn: "Four-direction drawer; mask closable; overlay covers or push squeezes layout.",
  },
  {
    id: "theme-provider",
    name: "Theme Provider",
    group: "theme",
    summary: "在子树根节点覆盖 --star-* 令牌，亮暗各一份。",
    summaryEn: "Overrides --star-* tokens at the subtree root with light and dark sets.",
  },
  {
    id: "theme-toggle",
    name: "Theme Toggle",
    group: "theme",
    summary: "六种亮暗切换样式：图标互换、滑块、翻转、日食、圆形揭幕与三态。",
    summaryEn: "Six light/dark toggle styles: icon swap, switch, flip, eclipse, circular reveal and three-state.",
  },
  {
    id: "date-picker",
    name: "Date Picker",
    group: "form",
    summary: "date / month / year / range 四模式，3 档尺寸、禁用日与 footer 槽位。",
    summaryEn: "date / month / year / range modes, 3 sizes, disabled dates and footer slot.",
  },
  {
    id: "time-picker",
    name: "Time Picker",
    group: "form",
    summary: "时 / 分 / 秒三列，step 控制分钟粒度，支持此刻、确定与清空。",
    summaryEn: "Hour / minute / second columns with step granularity; Now, confirm and clear supported.",
  },
  {
    id: "date-time-picker",
    name: "Date Time Picker",
    group: "form",
    summary: "日期网格与时间列共用一张面板，一次完成日期、时分秒与确定。",
    summaryEn: "Date grid and time columns share one panel for date and time in one go.",
  },
  {
    id: "form",
    name: "Form",
    group: "form",
    summary: "horizontal / vertical / inline 布局，必填标记、校验时机与 useForm。",
    summaryEn: "horizontal / vertical / inline layouts with required marks, validation trigger and useForm.",
  },
  {
    id: "code-block",
    name: "Code Block",
    group: "layout",
    summary: "默认自动换行，可切换横向滚动；代码样式包注册与切换。",
    summaryEn: "Auto-wrap by default with optional horizontal scroll; code style pack registration and switching.",
  },
  {
    id: "cursor",
    name: "Cursor",
    group: "motion",
    summary: "4 种光标形态 × 3 档尺寸，可开拖尾与差值混合。",
    summaryEn: "4 cursor shapes × 3 sizes with optional trail and blend mode.",
  },
  {
    id: "icon",
    name: "Icon",
    group: "basic",
    summary: "64 个内置 SVG 字形，也支持自定义路径、尺寸、语气与旋转。",
    summaryEn: "64 built-in SVG glyphs plus custom paths, sizes, tones and spin.",
  },
  {
    id: "time",
    name: "Time",
    group: "basic",
    summary: "relative / absolute / calendar 三档，live 自动刷新相对时间。",
    summaryEn: "relative / absolute / calendar formats; live refreshes relative time automatically.",
  },
  {
    id: "background",
    name: "Background",
    group: "layout",
    summary: "dot / grid / ray / gradient 四图案 × 3 密度 × 3 渐隐，纯 CSS。",
    summaryEn: "dot / grid / ray / gradient patterns × 3 densities × 3 fades, pure CSS.",
  },
  {
    id: "dot-pattern",
    name: "Dot Pattern",
    group: "layout",
    summary: "SVG pattern 平铺点阵，间距 / 半径 / 位移可调，支持呼吸光晕与渐隐。",
    summaryEn: "Tiled SVG pattern dots with adjustable spacing / radius / offset plus glow and fade.",
  },
  {
    id: "ornament",
    name: "Ornament",
    group: "layout",
    summary: "15 种 SVG 装饰形态，绝对定位贴边；材质包可统一改色、旋转与显隐。",
    summaryEn: "15 SVG ornament shapes absolutely positioned at edges; style packs can recolor, rotate and toggle.",
  },
  {
    id: "footer",
    name: "Footer",
    group: "layout",
    summary: "simple / columns / social 三种版式，分隔线与槽位可换。",
    summaryEn: "simple / columns / social layouts with customizable dividers and slots.",
  },
  {
    id: "app-shell",
    name: "App Shell",
    group: "framework",
    summary: "header / sidebar / content / footer 四槽位框架，支持左右侧栏、吸顶与内容宽度。",
    summaryEn: "Header / sidebar / content / footer shell with left/right sidebar, sticky header and content width.",
  },
  {
    id: "page-header",
    name: "Page Header",
    group: "framework",
    summary: "路径、眉题、标题、说明、操作区与元信息统一排版，可吸顶或居中。",
    summaryEn: "Breadcrumb, eyebrow, title, description, actions and meta in one layout; sticky or centered.",
  },
  {
    id: "stack",
    name: "Stack",
    group: "container",
    summary: "一维 flex 堆叠：方向、间距、对齐、分布、换行与语义元素。",
    summaryEn: "One-dimensional flex stack: direction, gap, align, justify, wrap and semantic element.",
  },
  {
    id: "grid",
    name: "Grid",
    group: "container",
    summary: "固定列数或 auto-fit 最小列宽，支持密集回填与语义容器。",
    summaryEn: "Fixed columns or auto-fit min width with dense flow and semantic container.",
  },
  {
    id: "aspect-ratio",
    name: "Aspect Ratio",
    group: "container",
    summary: "宽高比、圆角、高度约束与裁切开关，适合媒体和骨架占位。",
    summaryEn: "Aspect ratio, radius, height constraints and clipping toggle for media and skeletons.",
  },
  {
    id: "toolbar",
    name: "Toolbar",
    group: "interface",
    summary: "横向滚动、换行与纵向操作列，三档尺寸和三种外观。",
    summaryEn: "Horizontal scroll, wrap and vertical action column in 3 sizes and 3 variants.",
  },
  {
    id: "stat",
    name: "Stat",
    group: "interface",
    summary: "指标值、前后缀、趋势语义、图标、说明与加载骨架。",
    summaryEn: "Metric value, prefix/suffix, trend semantics, icon, description and loading skeleton.",
  },
  {
    id: "chart",
    name: "Chart",
    group: "data",
    summary: "Recharts 图表族：折线、面积、柱状、饼环与雷达，共用数据 / 系列 API。",
    summaryEn: "Recharts family: line, area, bar, pie/donut and radar sharing data/series APIs.",
  },
  {
    id: "description-list",
    name: "Description List",
    group: "data",
    summary: "dl / dt / dd 语义的键值表，1–3 列、横纵版式、分隔线与跨列。",
    summaryEn: "dl / dt / dd key-value list in 1–3 columns, horizontal or vertical, with borders and spans.",
  },
  {
    id: "timeline",
    name: "Timeline",
    group: "data",
    summary: "时间列可放左右，语气节点 + 呼吸进行中；反转用于最新在前。",
    summaryEn: "Time column on either side, tone nodes and pulsing pending; reverse for newest first.",
  },
  {
    id: "sortable",
    name: "Sortable",
    group: "data",
    summary: "拖动排序列表，支持受控顺序、新增项对齐、横向布局与完整键盘移动。",
    summaryEn: "Drag-sort list with controlled order, new-item alignment, horizontal layout and full keyboard movement.",
  },
  {
    id: "sortable-board",
    name: "Sortable Board",
    group: "data",
    summary: "跨列拖动看板，支持列内重排、跨列移动、空列投放、移动限制与键盘操作。",
    summaryEn: "Cross-column drag board with reorder, cross-column moves, empty-column drops, move guards and keyboard.",
  },
  {
    id: "sortable-tree",
    name: "Sortable Tree",
    group: "interaction",
    summary: "多层级拖动树，支持跨层级投放、可拖动层级白名单、最大深度与键盘浏览。",
    summaryEn: "Multi-level drag tree with cross-level drops, allowed-level whitelist, max depth and keyboard navigation.",
  },
  {
    id: "split-pane",
    name: "Split Pane",
    group: "interaction",
    summary: "左右 / 上下可调分栏，指针拖动经 rAF 合并，支持方向键、边界与双击复位。",
    summaryEn: "Resizable horizontal/vertical split with rAF-throttled dragging, arrow keys, bounds and double-click reset.",
  },
  {
    id: "context-menu",
    name: "Context Menu",
    group: "interaction",
    summary: "右键或键盘触发，portal 视口夹取；方向键循环、禁用项跳过、Esc 归还焦点。",
    summaryEn: "Right-click or keyboard trigger, portal viewport clamping; arrow keys loop, disabled items skipped, Esc restores focus.",
  },
  {
    id: "confirm-dialog",
    name: "Confirm Dialog",
    group: "overlay",
    summary: "受控确认弹窗 + Promise 式 useConfirm；危险语气、加载态与补充内容槽位。",
    summaryEn: "Controlled confirm dialog + Promise-based useConfirm; danger tone, loading state and extra content slot.",
  },
  {
    id: "form-section",
    name: "Form Section",
    group: "form",
    summary: "长表单的标题 / 说明 / 操作区分段，plain 与 card 两种外观。",
    summaryEn: "Title / description / actions section for long forms in plain and card variants.",
  },
  {
    id: "form-dialog",
    name: "Form Dialog",
    group: "form",
    summary: "固定头尾、正文滚动的表单弹窗，默认取消 / 提交脚注与加载态。",
    summaryEn: "Form dialog with fixed header/footer and scrolling body; default cancel/submit footer and loading state.",
  },
  {
    id: "command",
    name: "Command",
    group: "navigation",
    summary: "输入过滤、分组、方向键移动与 Enter 选择；CommandDialog 覆盖 Ctrl+K 场景。",
    summaryEn: "Input filtering, groups, arrow keys and Enter to select; CommandDialog covers Ctrl+K.",
  },
  {
    id: "anchor",
    name: "Anchor",
    group: "navigation",
    summary: "递归目录 + 滚动高亮，点击按 offset 平滑跳转，支持受控与自定义条目。",
    summaryEn: "Nested table of contents with scroll spy; smooth offset jumps with controlled value and custom items.",
  },
  {
    id: "route-progress",
    name: "Route Progress",
    group: "navigation",
    summary: "受控细进度条：超过延迟才淡入、生长到 90%、结束时补满并淡出。",
    summaryEn: "Controlled slim progress bar: fades in after delay, grows to 90%, fills on end and fades out.",
  },
  {
    id: "qr-code",
    name: "QR Code",
    group: "share",
    summary: "二维码四态展示，尺寸固定不塌高；编码与下载留在宿主。",
    summaryEn: "QR code with four states and fixed size; encoding and download stay in the host.",
  },
  {
    id: "share-poster",
    name: "Share Poster",
    group: "share",
    summary: "4:5 等比预览 + 三态；整宽深色下载按钮，非 ready 时禁用但不跳版。",
    summaryEn: "4:5 preview with three states; full-width dark download button stays disabled until ready without layout shift.",
  },
  {
    id: "share-panel",
    name: "Share Panel",
    group: "share",
    summary: "无遮罩分享弹层：桌面双栏（左海报 / 右内容）、窄屏贴底；链接行点击复制、渠道整宽按钮。",
    summaryEn: "Maskless share sheet: desktop two columns (poster / content), mobile bottom sheet; clickable copy row and full-width channel buttons.",
  },
  {
    id: "chat",
    name: "Chat",
    group: "social",
    summary: "消息气泡与列表：角色对齐、流式光标、错误重试与条件吸底。",
    summaryEn: "Message bubbles and list: role alignment, streaming caret, retry on error and conditional scroll pinning.",
  },
  {
    id: "comment-list",
    name: "Comment List",
    group: "social",
    summary: "扁平楼中楼：子孙按 rootId 平铺回根卡，含待审标记与加载更多。",
    summaryEn: "Flat threaded comments: descendants flattened under root card by rootId, with pending marker and load more.",
  },
  {
    id: "music-player",
    name: "Music Player",
    group: "social",
    summary: "五种样式的音乐播放器：标准 / 紧凑 / 黑胶 / 歌单卡片 / 可展开悬浮胶囊，含曲目切换与列表展开动效。",
    summaryEn: "Five music player styles — default, compact, vinyl, playlist card and an expandable floating pill — with track-swap and playlist motion.",
  },
];

/** 按 id 找分组名，用于卡片上的小标签 */
export function groupLabel(group: DemoGroupId, lang: "zh" | "en" = "zh"): string {
  const item = demoGroups.find((entry) => entry.id === group);
  if (!item) return "";
  return lang === "en" ? item.labelEn : item.label;
}

/** 按 id 找分组提示文案 */
export function groupHint(group: DemoGroupId, lang: "zh" | "en" = "zh"): string {
  const item = demoGroups.find((entry) => entry.id === group);
  if (!item) return "";
  return lang === "en" ? item.hintEn : item.hint;
}
