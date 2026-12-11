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
  { id: "basic", label: "基础", hint: "按钮、图标按钮、徽标、头像、图片、放大镜、标题、标签、图标、时间" },
  { id: "framework", label: "框架", hint: "应用外壳与页面头部" },
  { id: "container", label: "容器", hint: "堆叠、网格与宽高比" },
  { id: "interface", label: "界面", hint: "工具栏与指标" },
  { id: "data", label: "数据", hint: "图表、键值表、时间轴与排序" },
  { id: "interaction", label: "交互", hint: "层级排序、可调分栏与上下文菜单" },
  { id: "form", label: "表单", hint: "输入、多行、勾选、单选、分段、评分、选择、上传、日历、日期、日期时间、表单、表单分段与表单弹窗" },
  { id: "feedback", label: "反馈", hint: "提示条、轻提示、加载、进度、骨架、空状态、倒计时" },
  { id: "motion", label: "动效", hint: "跑马灯、错峰、流光、打字机、3D、聚光与光标" },
  { id: "layout", label: "布局", hint: "容器、滚动区、表格、轮播、点阵、背景、页脚与代码块" },
  { id: "overlay", label: "浮层", hint: "弹层、确认弹窗、抽屉、气泡与提示" },
  { id: "share", label: "分享", hint: "二维码、海报与分享面板" },
  { id: "social", label: "互动", hint: "对话消息与评论列表" },
  { id: "navigation", label: "导航", hint: "步骤条、分页、命令面板、锚点目录与回到顶部" },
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
}

/** 全部组件的预览元数据，顺序即左侧导航顺序 */
export const demos: DemoEntry[] = [
  {
    id: "button",
    name: "Button",
    group: "basic",
    summary: "5 种变体、4 种尺寸，加载态保留原宽度。",
  },
  {
    id: "icon-button",
    name: "Icon Button",
    group: "basic",
    summary: "30 / 38 / 44 三档，方形或正圆；label 自动写进 aria-label 与默认提示。",
  },
  {
    id: "badge",
    name: "Badge",
    group: "basic",
    summary: "7 种语义徽标，胶囊圆角随令牌换肤。",
  },
  {
    id: "avatar",
    name: "Avatar",
    group: "basic",
    summary: "预设 32/40/48 或任意像素，图片 → icon → 文字，超宽等比缩小；组内叠放折 +N。",
  },
  {
    id: "separator",
    name: "Separator",
    group: "basic",
    summary: "水平与垂直分隔，只用背景色实现。",
  },
  {
    id: "breadcrumb",
    name: "Breadcrumb",
    group: "basic",
    summary: "路径导航，当前页带 aria-current，分隔符可自定义。",
  },
  {
    id: "input",
    name: "Input",
    group: "form",
    summary: "单行输入，支持校验失败与禁用态。",
  },
  {
    id: "switch",
    name: "Switch",
    group: "form",
    summary: "role=switch，受控与非受控都可，空格回车可切。",
  },
  {
    id: "segmented",
    name: "Segmented",
    group: "form",
    summary: "radiogroup 语义，方向键循环选中，选中块随尺寸滑动。",
  },
  {
    id: "tabs",
    name: "Tabs",
    group: "form",
    summary: "方向键切换，面板用 hidden 保留内部状态。",
  },
  {
    id: "checkbox",
    name: "Checkbox",
    group: "form",
    summary: "原生 input 实现，支持半选与校验态。",
  },
  {
    id: "textarea",
    name: "Textarea",
    group: "form",
    summary: "多行输入，可选随内容自动撑高。",
  },
  {
    id: "label",
    name: "Label",
    group: "form",
    summary: "表单标签，靠 htmlFor 与控件关联。",
  },
  {
    id: "toast",
    name: "Toast",
    group: "feedback",
    summary: "Provider + useToast，portal 渲染，自动消失。",
  },
  {
    id: "alert",
    name: "Alert",
    group: "feedback",
    summary: "5 种语气的行内提示条，左侧色条 + 低饱和小底，可关闭或通栏。",
  },
  {
    id: "spinner",
    name: "Spinner",
    group: "feedback",
    summary: "3 种尺寸的加载转圈，label 供读屏播报。",
  },
  {
    id: "progress",
    name: "Progress",
    group: "feedback",
    summary: "带 aria-valuenow 的进度条，宽度过渡随动效开关。",
  },
  {
    id: "skeleton",
    name: "Skeleton",
    group: "feedback",
    summary: "block / text / circle 三种占位形态。",
  },
  {
    id: "loading-overlay",
    name: "LoadingOverlay",
    group: "feedback",
    summary: "容器 / 全屏 / 内联三形态遮罩，带延迟显示、最短可见与滚动锁定。",
  },
  {
    id: "page-loader",
    name: "PageLoader",
    group: "feedback",
    summary: "路由级顶部进度条，假进度停在 90% 等完成，收尾补满后淡出。",
  },
  {
    id: "accordion",
    name: "Accordion",
    group: "motion",
    summary: "grid-template-rows 0fr → 1fr 过渡，单开或多开。",
  },
  {
    id: "number-ticker",
    name: "Number Ticker",
    group: "motion",
    summary: "rAF 缓出插值，减弱动效时直接跳到终值。",
  },
  {
    id: "hold-to-confirm",
    name: "Hold to Confirm",
    group: "motion",
    summary: "按住 1.2s 走满环形进度才触发，松手回弹。",
  },
  {
    id: "copy-button",
    name: "Copy Button",
    group: "motion",
    summary: "成功/失败三态切换，1.6s 后自动复原。",
  },
  {
    id: "loading-button",
    name: "Loading Button",
    group: "motion",
    summary: "加载时原文案占位、转圈叠加，宽度不跳。",
  },
  {
    id: "tilt-card",
    name: "Tilt Card",
    group: "motion",
    summary: "3D 倾斜 + 跟随指针的高光，移出回正。",
  },
  {
    id: "spotlight-card",
    name: "Spotlight Card",
    group: "motion",
    summary: "指针聚光卡片，只改两个 CSS 变量。",
  },
  {
    id: "blur-fade",
    name: "Blur Fade",
    group: "motion",
    summary: "进入视口后模糊淡入，可按 delay 错峰。",
  },
  {
    id: "shine-border",
    name: "Shine Border",
    group: "motion",
    summary: "沿边缘旋转的流光边框，可换色与时长。",
  },
  {
    id: "magnetic",
    name: "Magnetic",
    group: "motion",
    summary: "把子元素吸向指针，移出归位。",
  },
  {
    id: "card",
    name: "Card",
    group: "layout",
    summary: "容器 + Header/Title/Description/Content/Footer；5 外观、flush 与可编程圆角。",
  },
  {
    id: "dialog",
    name: "Dialog",
    group: "overlay",
    summary: "原生 dialog + showModal，焦点陷阱交给浏览器。",
  },
  {
    id: "tooltip",
    name: "Tooltip",
    group: "overlay",
    summary: "CSS 驱动的气泡，hover 与 focus-within 触发。",
  },
  {
    id: "popover",
    name: "Popover",
    group: "overlay",
    summary: "点击展开的锚定气泡，入场 / 退场动画可关。",
  },
  {
    id: "notification-badge",
    name: "Notification Badge",
    group: "feedback",
    summary: "未读角标，超上限显示 99+，count 为 0 退化为圆点。",
  },
  {
    id: "success-check",
    name: "Success Check",
    group: "feedback",
    summary: "圆圈淡入后描出勾选路径，失败态换色不换形。",
  },
  {
    id: "marquee",
    name: "Marquee",
    group: "motion",
    summary: "内容复制首尾相接滚动，只动 transform，悬停暂停。",
  },
  {
    id: "stagger",
    name: "Stagger",
    group: "motion",
    summary: "直接子元素按顺序淡入上移，延迟写在子元素的 transition-delay 上。",
  },
  {
    id: "shimmer-text",
    name: "Shimmer Text",
    group: "motion",
    summary: "渐变按文字裁切，只动 background-position，不抖布局。",
  },
  {
    id: "image",
    name: "Image",
    group: "basic",
    summary: "加载淡入、失败占位；preview 开启后点击进灯箱。",
  },
  {
    id: "lens",
    name: "Lens",
    group: "basic",
    summary: "圆形放大镜跟随指针，支持键盘移动与固定镜片；倍数 / 尺寸可调。",
  },
  {
    id: "title",
    name: "Title",
    group: "basic",
    summary: "小字 + 主标题 + 说明的三段排版，可选底部细线。",
  },
  {
    id: "scroll-area",
    name: "Scroll Area",
    group: "layout",
    summary: "把系统滚动条换成细圆角样式，滚动惯性留在容器内。",
  },
  {
    id: "select",
    name: "Select",
    group: "form",
    summary: "combobox + listbox：方向键 / Enter / Esc，内联或 portal 自动上翻。",
  },
  {
    id: "upload",
    name: "Upload",
    group: "form",
    summary: "拖拽或点击选文件，按大小上限过滤并列出已选。",
  },
  {
    id: "calendar",
    name: "Calendar",
    group: "form",
    summary: "紧凑 42 格、年视图与大月历；跨天事件条、区间高亮与事件点击。",
  },
  {
    id: "carousel",
    name: "Carousel",
    group: "layout",
    summary: "弹簧滑动换页，横纵方向都按整页位移；悬停 / 聚焦 / 拖拽时暂停，箭头、圆点与方向键可用。",
  },
  {
    id: "table",
    name: "Table",
    group: "layout",
    summary: "虚线分行、hover 整行铺底；窄屏保留列宽横向滚动，展开行与排序图标都有过渡。",
  },
  {
    id: "tag",
    name: "Tag",
    group: "basic",
    summary: "4 外观 × 3 尺寸（24/32/40）× 13 色板，1.5px 描边，可点击 / 关闭 / 禁用。",
  },
  {
    id: "empty-state",
    name: "Empty State",
    group: "feedback",
    summary: "虚线圆 + 居中排版的空状态，图标与操作可自定义。",
  },
  {
    id: "pagination",
    name: "Pagination",
    group: "navigation",
    summary: "首尾常驻、当前页两侧留位，断开处省略号。",
  },
  {
    id: "back-top",
    name: "Back Top",
    group: "navigation",
    summary: "滚动超过阈值浮出，点击平滑回顶；可指定滚动容器。",
  },
  {
    id: "steps",
    name: "Steps",
    group: "navigation",
    summary: "横向 / 纵向步骤，当前步 aria-current，可点击已到达步骤并支持出错态。",
  },
  {
    id: "radio-group",
    name: "Radio Group",
    group: "form",
    summary: "原生 radio 承载语义，圆点与焦点环自绘，支持横排。",
  },
  {
    id: "rate",
    name: "Rate",
    group: "form",
    summary: "悬停预览、点击落值，只读形态用于展示。",
  },
  {
    id: "typewriter",
    name: "Typewriter",
    group: "motion",
    summary: "逐字打出，多段轮流播放；减弱动效时整段显示。",
  },
  {
    id: "page-transition",
    name: "PageTransition",
    group: "motion",
    summary: "页面切换：fade / slide / scale / reveal 四种形态，带前进后退方向。",
  },
  {
    id: "swap-transition",
    name: "SwapTransition",
    group: "motion",
    summary: "组件切换：五种形态，默认做容器高度过渡，避免内容换页时布局跳。",
  },
  {
    id: "countdown",
    name: "Countdown",
    group: "feedback",
    summary: "每秒刷新、等宽数字，到点停在 00:00 并回调一次。",
  },
  {
    id: "drawer",
    name: "Drawer",
    group: "overlay",
    summary: "四向抽屉，遮罩可关；overlay 覆盖或 push 挤压布局。",
  },
  {
    id: "theme-provider",
    name: "Theme Provider",
    group: "theme",
    summary: "在子树根节点覆盖 --star-* 令牌，亮暗各一份。",
  },
  {
    id: "theme-toggle",
    name: "Theme Toggle",
    group: "theme",
    summary: "六种亮暗切换样式：图标互换、滑块、翻转、日食、圆形揭幕与三态。",
  },
  {
    id: "date-picker",
    name: "Date Picker",
    group: "form",
    summary: "date / month / year / range 四模式，3 档尺寸、禁用日与 footer 槽位。",
  },
  {
    id: "time-picker",
    name: "Time Picker",
    group: "form",
    summary: "时 / 分 / 秒三列，step 控制分钟粒度，支持此刻、确定与清空。",
  },
  {
    id: "date-time-picker",
    name: "Date Time Picker",
    group: "form",
    summary: "日期网格与时间列共用一张面板，一次完成日期、时分秒与确定。",
  },
  {
    id: "form",
    name: "Form",
    group: "form",
    summary: "horizontal / vertical / inline 布局，必填标记、校验时机与 useForm。",
  },
  {
    id: "code-block",
    name: "Code Block",
    group: "layout",
    summary: "默认自动换行，可切换横向滚动；代码样式包注册与切换。",
  },
  {
    id: "cursor",
    name: "Cursor",
    group: "motion",
    summary: "4 种光标形态 × 3 档尺寸，可开拖尾与差值混合。",
  },
  {
    id: "icon",
    name: "Icon",
    group: "basic",
    summary: "32 个内置 SVG 字形，也支持自定义路径、尺寸、语气与旋转。",
  },
  {
    id: "time",
    name: "Time",
    group: "basic",
    summary: "relative / absolute / calendar 三档，live 自动刷新相对时间。",
  },
  {
    id: "background",
    name: "Background",
    group: "layout",
    summary: "dot / grid / ray / gradient 四图案 × 3 密度 × 3 渐隐，纯 CSS。",
  },
  {
    id: "dot-pattern",
    name: "Dot Pattern",
    group: "layout",
    summary: "SVG pattern 平铺点阵，间距 / 半径 / 位移可调，支持呼吸光晕与渐隐。",
  },
  {
    id: "ornament",
    name: "Ornament",
    group: "layout",
    summary: "15 种 SVG 装饰形态，绝对定位贴边；材质包可统一改色、旋转与显隐。",
  },
  {
    id: "footer",
    name: "Footer",
    group: "layout",
    summary: "simple / columns / social 三种版式，分隔线与槽位可换。",
  },
  {
    id: "app-shell",
    name: "App Shell",
    group: "framework",
    summary: "header / sidebar / content / footer 四槽位框架，支持左右侧栏、吸顶与内容宽度。",
  },
  {
    id: "page-header",
    name: "Page Header",
    group: "framework",
    summary: "路径、眉题、标题、说明、操作区与元信息统一排版，可吸顶或居中。",
  },
  {
    id: "stack",
    name: "Stack",
    group: "container",
    summary: "一维 flex 堆叠：方向、间距、对齐、分布、换行与语义元素。",
  },
  {
    id: "grid",
    name: "Grid",
    group: "container",
    summary: "固定列数或 auto-fit 最小列宽，支持密集回填与语义容器。",
  },
  {
    id: "aspect-ratio",
    name: "Aspect Ratio",
    group: "container",
    summary: "宽高比、圆角、高度约束与裁切开关，适合媒体和骨架占位。",
  },
  {
    id: "toolbar",
    name: "Toolbar",
    group: "interface",
    summary: "横向滚动、换行与纵向操作列，三档尺寸和三种外观。",
  },
  {
    id: "stat",
    name: "Stat",
    group: "interface",
    summary: "指标值、前后缀、趋势语义、图标、说明与加载骨架。",
  },
  {
    id: "chart",
    name: "Chart",
    group: "data",
    summary: "Recharts 图表族：折线、面积、柱状、饼环与雷达，共用数据 / 系列 API。",
  },
  {
    id: "description-list",
    name: "Description List",
    group: "data",
    summary: "dl / dt / dd 语义的键值表，1–3 列、横纵版式、分隔线与跨列。",
  },
  {
    id: "timeline",
    name: "Timeline",
    group: "data",
    summary: "时间列可放左右，语气节点 + 呼吸进行中；反转用于最新在前。",
  },
  {
    id: "sortable",
    name: "Sortable",
    group: "data",
    summary: "拖动排序列表，支持受控顺序、新增项对齐、横向布局与完整键盘移动。",
  },
  {
    id: "sortable-board",
    name: "Sortable Board",
    group: "data",
    summary: "跨列拖动看板，支持列内重排、跨列移动、空列投放、移动限制与键盘操作。",
  },
  {
    id: "sortable-tree",
    name: "Sortable Tree",
    group: "interaction",
    summary: "多层级拖动树，支持跨层级投放、可拖动层级白名单、最大深度与键盘浏览。",
  },
  {
    id: "split-pane",
    name: "Split Pane",
    group: "interaction",
    summary: "左右 / 上下可调分栏，指针拖动经 rAF 合并，支持方向键、边界与双击复位。",
  },
  {
    id: "context-menu",
    name: "Context Menu",
    group: "interaction",
    summary: "右键或键盘触发，portal 视口夹取；方向键循环、禁用项跳过、Esc 归还焦点。",
  },
  {
    id: "confirm-dialog",
    name: "Confirm Dialog",
    group: "overlay",
    summary: "受控确认弹窗 + Promise 式 useConfirm；危险语气、加载态与补充内容槽位。",
  },
  {
    id: "form-section",
    name: "Form Section",
    group: "form",
    summary: "长表单的标题 / 说明 / 操作区分段，plain 与 card 两种外观。",
  },
  {
    id: "form-dialog",
    name: "Form Dialog",
    group: "form",
    summary: "固定头尾、正文滚动的表单弹窗，默认取消 / 提交脚注与加载态。",
  },
  {
    id: "command",
    name: "Command",
    group: "navigation",
    summary: "输入过滤、分组、方向键移动与 Enter 选择；CommandDialog 覆盖 Ctrl+K 场景。",
  },
  {
    id: "anchor",
    name: "Anchor",
    group: "navigation",
    summary: "递归目录 + 滚动高亮，点击按 offset 平滑跳转，支持受控与自定义条目。",
  },
  {
    id: "route-progress",
    name: "Route Progress",
    group: "navigation",
    summary: "受控细进度条：超过延迟才淡入、生长到 90%、结束时补满并淡出。",
  },
  {
    id: "qr-code",
    name: "QR Code",
    group: "share",
    summary: "二维码四态展示，尺寸固定不塌高；编码与下载留在宿主。",
  },
  {
    id: "share-poster",
    name: "Share Poster",
    group: "share",
    summary: "4:5 等比预览 + 三态；整宽深色下载按钮，非 ready 时禁用但不跳版。",
  },
  {
    id: "share-panel",
    name: "Share Panel",
    group: "share",
    summary: "无遮罩分享弹层：桌面双栏（左海报 / 右内容）、窄屏贴底；链接行点击复制、渠道整宽按钮。",
  },
  {
    id: "chat",
    name: "Chat",
    group: "social",
    summary: "消息气泡与列表：角色对齐、流式光标、错误重试与条件吸底。",
  },
  {
    id: "comment-list",
    name: "Comment List",
    group: "social",
    summary: "扁平楼中楼：子孙按 rootId 平铺回根卡，含待审标记与加载更多。",
  },
];

/** 按 id 找分组名，用于卡片上的小标签 */
export function groupLabel(group: DemoGroupId): string {
  return demoGroups.find((item) => item.id === group)?.label ?? "";
}
