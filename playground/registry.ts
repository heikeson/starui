import type { ComponentType } from "react";
import { AccordionDemo } from "./demos/accordion.demo";
import accordionCode from "./demos/accordion.demo.tsx?raw";
import { AvatarDemo } from "./demos/avatar.demo";
import avatarCode from "./demos/avatar.demo.tsx?raw";
import { BadgeDemo } from "./demos/badge.demo";
import badgeCode from "./demos/badge.demo.tsx?raw";
import { ButtonDemo } from "./demos/button.demo";
import buttonCode from "./demos/button.demo.tsx?raw";
import { CardDemo } from "./demos/card.demo";
import cardCode from "./demos/card.demo.tsx?raw";
import { CopyButtonDemo } from "./demos/copy-button.demo";
import copyButtonCode from "./demos/copy-button.demo.tsx?raw";
import { DialogDemo } from "./demos/dialog.demo";
import dialogCode from "./demos/dialog.demo.tsx?raw";
import { HoldToConfirmDemo } from "./demos/hold-to-confirm.demo";
import holdToConfirmCode from "./demos/hold-to-confirm.demo.tsx?raw";
import { InputDemo } from "./demos/input.demo";
import inputCode from "./demos/input.demo.tsx?raw";
import { LoadingButtonDemo } from "./demos/loading-button.demo";
import loadingButtonCode from "./demos/loading-button.demo.tsx?raw";
import { NumberTickerDemo } from "./demos/number-ticker.demo";
import numberTickerCode from "./demos/number-ticker.demo.tsx?raw";
import { ProgressDemo } from "./demos/progress.demo";
import progressCode from "./demos/progress.demo.tsx?raw";
import { SeparatorDemo } from "./demos/separator.demo";
import separatorCode from "./demos/separator.demo.tsx?raw";
import { SkeletonDemo } from "./demos/skeleton.demo";
import skeletonCode from "./demos/skeleton.demo.tsx?raw";
import { SpinnerDemo } from "./demos/spinner.demo";
import spinnerCode from "./demos/spinner.demo.tsx?raw";
import { SwitchDemo } from "./demos/switch.demo";
import switchCode from "./demos/switch.demo.tsx?raw";
import { TabsDemo } from "./demos/tabs.demo";
import tabsCode from "./demos/tabs.demo.tsx?raw";
import { ToastDemo } from "./demos/toast.demo";
import toastCode from "./demos/toast.demo.tsx?raw";
import { TooltipDemo } from "./demos/tooltip.demo";
import tooltipCode from "./demos/tooltip.demo.tsx?raw";

/** 左侧导航分组，顺序即页面呈现顺序 */
export const demoGroups = [
  { id: "basic", label: "基础", hint: "按钮、徽标、头像、分隔" },
  { id: "form", label: "表单", hint: "输入、开关、标签页" },
  { id: "feedback", label: "反馈", hint: "提示、加载、进度、骨架" },
  { id: "motion", label: "动效", hint: "滚动、长按、复制与展开" },
  { id: "layout", label: "布局", hint: "容器与内容分区" },
  { id: "overlay", label: "浮层", hint: "弹层与提示气泡" },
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

/** 全部 14 个组件的预览元数据 */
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
    id: "badge",
    name: "Badge",
    group: "basic",
    summary: "6 种语义徽标，胶囊圆角随令牌换肤。",
    Demo: BadgeDemo,
    code: badgeCode,
  },
  {
    id: "avatar",
    name: "Avatar",
    group: "basic",
    summary: "三种尺寸，图片失败自动降级为首字。",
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
    id: "tabs",
    name: "Tabs",
    group: "form",
    summary: "方向键切换，面板用 hidden 保留内部状态。",
    Demo: TabsDemo,
    code: tabsCode,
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
    id: "card",
    name: "Card",
    group: "layout",
    summary: "容器 + Header/Title/Description/Content/Footer。",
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
];

/** 按 id 找分组名，用于卡片上的小标签 */
export function groupLabel(group: DemoGroupId): string {
  return demoGroups.find((item) => item.id === group)?.label ?? "";
}
