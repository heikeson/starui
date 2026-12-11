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
  /** 一句话说明 */
  description: string;
  /** 推荐先看的组件 id，按阅读顺序排列 */
  components: string[];
}

/** 预览站首页与侧栏共用的任务入口 */
export const taskEntries: TaskEntry[] = [
  {
    id: "page",
    title: "搭一个页面",
    description: "从应用外壳、页头和栅格开始，再放内容卡片。",
    components: ["app-shell", "page-header", "grid", "stack", "card"],
  },
  {
    id: "form",
    title: "做一组表单",
    description: "输入、选择、校验与提交反馈放在同一条路径里。",
    components: ["form", "form-section", "form-dialog", "input", "select", "checkbox", "switch", "upload"],
  },
  {
    id: "date",
    title: "处理日期与时间",
    description: "先选日历或选择器，再按窄屏切换到议程或移动分栏。",
    components: ["calendar", "date-picker", "time-picker", "date-time-picker"],
  },
  {
    id: "data",
    title: "展示数据",
    description: "表格、图表、指标与键值信息各有明确边界。",
    components: ["table", "chart", "stat", "description-list", "timeline"],
  },
  {
    id: "overlay",
    title: "弹层与反馈",
    description: "对话框、抽屉、气泡、Toast 和空状态一起考虑。",
    components: ["dialog", "confirm-dialog", "drawer", "popover", "toast", "alert", "empty-state"],
  },
  {
    id: "drag",
    title: "做拖拽排序",
    description: "单列表、跨列看板和多层级树是三种不同交互。",
    components: ["sortable", "sortable-board", "sortable-tree"],
  },
  {
    id: "navigate",
    title: "组织导航",
    description: "标签页、折叠面板、步骤条和回到顶部按场景选择。",
    components: ["tabs", "accordion", "steps", "command", "anchor", "pagination", "back-top"],
  },
  {
    id: "motion",
    title: "加入动效",
    description: "入场、聚光、打字与数字滚动都可以独立使用。",
    components: ["blur-fade", "stagger", "tilt-card", "typewriter", "number-ticker"],
  },
  {
    id: "loading",
    title: "处理加载状态",
    description: "遮罩、顶部进度条、页面切换与组件切换分别对应不同等待场景。",
    components: ["loading-overlay", "page-loader", "page-transition", "swap-transition", "skeleton", "spinner"],
  },
  {
    id: "share",
    title: "做分享与互动",
    description: "分享面板组合二维码与海报，评论与对话各自接扁平数据。",
    components: ["share-panel", "qr-code", "share-poster", "comment-list", "chat"],
  },
];
