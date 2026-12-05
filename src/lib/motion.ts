import type { Transition } from "motion/react";

/**
 * 共享动效参数：弹簧与曲线各备一套，避免每个组件各写一份数字。
 * 弹簧的好处是「可以被再次中断并保留速度」——指针快速来回时不会像 cubic-bezier 那样重头再来。
 */

/** 贝塞尔曲线用元组字面量，直接传 number[] 会让 motion 的类型收窄失败 */
const EASE_OUT_BEZIER: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EASE_IN_BEZIER: [number, number, number, number] = [0.7, 0, 0.84, 0];

/** 交互级：按压、滑块、勾选 —— 快，回弹轻 */
export const SPRING_SNAPPY: Transition = {
  type: "spring",
  stiffness: 520,
  damping: 34,
  mass: 0.7,
};

/** 容器级：卡片上浮、指示条滑动 —— 稍慢，回弹更柔 */
export const SPRING_SOFT: Transition = {
  type: "spring",
  stiffness: 320,
  damping: 30,
  mass: 0.9,
};

/** 浮层级：气泡、提示进场 —— 位移小，收得稳 */
export const SPRING_POP: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 32,
  mass: 0.85,
};

/** 退场只走时长曲线，不回弹，避免元素「弹回去」的怪异感 */
export const EASE_OUT_FAST: Transition = { duration: 0.16, ease: EASE_OUT_BEZIER };
export const EASE_IN_FAST: Transition = { duration: 0.13, ease: EASE_IN_BEZIER };

/** 进场位移统一在这里，避免每个组件各自拍数字 */
export const LIFT = { pop: 6, dialog: 10 } as const;
