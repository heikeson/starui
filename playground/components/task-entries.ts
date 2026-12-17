/**
 * 任务导向的组件入口。
 * 组件目录按「控件类型」分组适合查阅，但第一次使用时用户通常先想到
 * 「我要做一个表单 / 数据页 / 拖拽区」。这里只维护跨分组的推荐路径，
 * 不复制组件元数据，组件名仍以 registry 为准。
 */
export interface TaskEntry {
  /** 任务标识 */
  id: string;
  /** 任务标题 */
  title: string;
  /** English task title */
  titleEn: string;
  /** 一句话说明 */
  description: string;
  /** English one-line description */
  descriptionEn: string;
  /** 推荐先看的组件 id，按阅读顺序排列 */
  components: string[];
}

/** 预览站首页与侧栏共用的任务入口 */
export const taskEntries: TaskEntry[] = [
  {
    id: "page",
    title: "搭一个页面",
    titleEn: "Build a page",
    description: "从应用外壳、页头和栅格开始，再放内容卡片。",
    descriptionEn: "Start with the app shell, page header and grid, then add content cards.",
    components: ["app-shell", "page-header", "grid", "stack", "card"],
  },
  {
    id: "form",
    title: "做一组表单",
    titleEn: "Build a form",
    description: "输入、选择、校验与提交反馈放在同一条路径里。",
    descriptionEn: "Inputs, selection, validation and submit feedback in one flow.",
    components: ["form", "form-section", "form-dialog", "input", "select", "checkbox", "switch", "upload"],
  },
  {
    id: "date",
    title: "处理日期与时间",
    titleEn: "Work with dates & time",
    description: "先选日历或选择器，再按窄屏切换到议程或移动分栏。",
    descriptionEn: "Pick a calendar or picker, then switch to agenda or mobile split on narrow screens.",
    components: ["calendar", "date-picker", "time-picker", "date-time-picker"],
  },
  {
    id: "data",
    title: "展示数据",
    titleEn: "Present data",
    description: "表格、图表、指标与键值信息各有明确边界。",
    descriptionEn: "Tables, charts, stats and key-value lists each have clear boundaries.",
    components: ["table", "chart", "stat", "description-list", "timeline"],
  },
  {
    id: "overlay",
    title: "弹层与反馈",
    titleEn: "Overlays & feedback",
    description: "对话框、抽屉、气泡、Toast 和空状态一起考虑。",
    descriptionEn: "Consider dialogs, drawers, popovers, toasts and empty states together.",
    components: ["dialog", "confirm-dialog", "drawer", "popover", "toast", "alert", "empty-state"],
  },
  {
    id: "drag",
    title: "做拖拽排序",
    titleEn: "Drag to sort",
    description: "单列表、跨列看板和多层级树是三种不同交互。",
    descriptionEn: "Single list, cross-column board and multi-level tree are three distinct interactions.",
    components: ["sortable", "sortable-board", "sortable-tree"],
  },
  {
    id: "navigate",
    title: "组织导航",
    titleEn: "Organize navigation",
    description: "标签页、折叠面板、步骤条和回到顶部按场景选择。",
    descriptionEn: "Choose tabs, accordion, steps and back-to-top by scenario.",
    components: ["tabs", "accordion", "steps", "command", "anchor", "pagination", "back-top"],
  },
  {
    id: "motion",
    title: "加入动效",
    titleEn: "Add motion",
    description: "入场、聚光、打字与数字滚动都可以独立使用。",
    descriptionEn: "Entrance, spotlight, typewriter and number ticker can be used independently.",
    components: ["blur-fade", "stagger", "tilt-card", "typewriter", "number-ticker"],
  },
  {
    id: "loading",
    title: "处理加载状态",
    titleEn: "Handle loading",
    description: "遮罩、顶部进度条、页面切换与组件切换分别对应不同等待场景。",
    descriptionEn: "Overlay, top progress, page transition and swap transition cover different waits.",
    components: ["loading-overlay", "page-loader", "page-transition", "swap-transition", "skeleton", "spinner"],
  },
  {
    id: "share",
    title: "做分享与互动",
    titleEn: "Share & social",
    description: "分享面板组合二维码与海报，评论与对话各自接扁平数据。",
    descriptionEn: "Share panel combines QR and poster; comments and chat use flat data.",
    components: ["share-panel", "qr-code", "share-poster", "comment-list", "chat"],
  },
  {
    id: "music",
    title: "做音乐播放器",
    titleEn: "Build a music player",
    description: "标准、紧凑、黑胶、歌单卡片与可展开悬浮胶囊五种样式，支持进度、音量、循环与播放列表。",
    descriptionEn: "Default, compact, vinyl, playlist-card and expandable pill styles with progress, volume, loop and playlist controls.",
    components: ["music-player", "scroll-area", "progress"],
  },
];
