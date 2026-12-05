import type { Transition } from "motion/react";

/**
 * 共享动效参数：弹簧与曲线各备一套，避免每个组件各写一份数字。
 *
 * 取值依据：阻尼比 ζ = damping / (2·√(stiffness·mass))。
 * ζ ≈ 1 临界阻尼（干脆、不回弹），ζ < 1 有回弹，ζ > 1 过阻尼（起步快、收尾慢）。
 * 交互反馈要「有弹性但不晃」，所以按压档落在 ζ ≈ 1，布局与浮层留一点回弹。
 */

/** 贝塞尔曲线用元组字面量，直接传 number[] 会让 motion 的类型收窄失败 */
const EASE_OUT_BEZIER: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EASE_IN_BEZIER: [number, number, number, number] = [0.7, 0, 0.84, 0];

/**
 * 交互级：按压、滑块 —— ζ ≈ 1.05（临界偏过阻尼），
 * 手感是「按下去有厚度，松手立刻回来」，不拖尾巴。
 */
export const SPRING_SNAPPY: Transition = {
  type: "spring",
  stiffness: 600,
  damping: 40,
  mass: 0.6,
};

/**
 * 容器级：卡片上浮、指示块滑动 —— ζ ≈ 0.87，允许一点点回弹，
 * 位移距离小，回弹幅度也不会失控。
 */
export const SPRING_SOFT: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 32,
  mass: 0.9,
};

/**
 * 浮层级：气泡、提示进场 —— 用 visualDuration 锁定「看起来到达」的时间（0.26s，
 * 落在 150~300ms 的常规状态变化区间），bounce 0.16 只留一丝过冲。
 * 退场不走弹簧，见下面的短曲线。
 */
export const SPRING_POP: Transition = {
  type: "spring",
  visualDuration: 0.26,
  bounce: 0.16,
};

/** 退场只走时长曲线，不回弹，避免元素「弹回去」的怪异感；永远比进场短 */
export const EASE_OUT_FAST: Transition = { duration: 0.16, ease: EASE_OUT_BEZIER };
export const EASE_IN_FAST: Transition = { duration: 0.12, ease: EASE_IN_BEZIER };

/** 减弱动效时的替代：只保留不透明度与颜色，位移归零 */
export const REDUCED_FADE: Transition = { duration: 0.12, ease: EASE_IN_BEZIER };

/** 进场位移统一在这里，避免每个组件各自拍数字 */
export const LIFT = { pop: 6, dialog: 10 } as const;

/** 错峰入场的总延迟上限：超过这个数，后面的元素就不再加延迟，避免整组等太久 */
export const STAGGER_MAX_DELAY = 600;
