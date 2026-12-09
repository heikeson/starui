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
 * 交互级：按压、滑块 —— ζ ≈ 0.67、settle ≈ 0.28s。
 * 阻尼比从临界值往下让了一点，按下去有回弹与重量感，松手不是「啪」地弹回。
 */
export const SPRING_SNAPPY: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 26,
  mass: 0.9,
};

/**
 * 容器级：卡片上浮、指示块滑动 —— ζ ≈ 0.75、settle ≈ 0.31s。
 * 指示块要「滑过去」而不是「跳过去」，回弹留给位移本身。
 */
export const SPRING_SOFT: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 26,
  mass: 1,
};

/**
 * 浮层级：气泡、提示进场 —— ζ ≈ 0.7、settle ≈ 0.23s。
 * 用物理参数（而不是 visualDuration）以便接住上一次的速度：反复开合时不会每次从静止重来。
 */
export const SPRING_POP: Transition = {
  type: "spring",
  stiffness: 500,
  damping: 28,
  mass: 0.8,
};

/**
 * 时长表：与 `tokens.css` 的 `--star-duration-*` 同源，单位为毫秒。
 * 退场定时器（`setTimeout(() => el.close(), …)`）必须从这里取：只改 CSS 令牌的话，
 * 动画与卸载点会越差越多，最后表现为「动画没播完节点就没了」或「等一段空白」。
 */
export const DURATION = {
  /** 一眨眼就没了：拖拽收起的收尾、抽屉退场 */
  instant: 80,
  /** 颜色 / 边框过渡、表格行收起 */
  fast: 120,
  /** 默认过渡 */
  base: 180,
  /** 展开、卡片进场 */
  slow: 320,
} as const;

/** 退场定时器的余量：一帧多一点，避免合成器还没播完尾帧就被抽掉节点 */
export const EXIT_MARGIN = 40;

/** 退场只走时长曲线，不回弹，避免元素「弹回去」的怪异感；
    80ms 属于「一眨眼就没了」的区间，关闭不再有等待感 */
export const EASE_OUT_FAST: Transition = { duration: 0.2, ease: EASE_OUT_BEZIER };
export const EASE_IN_FAST: Transition = { duration: DURATION.instant / 1000, ease: EASE_IN_BEZIER };

/**
 * 按毫秒数生成一条时长曲线。
 *
 * 组件把 `duration` 暴露给使用方时不能用弹簧：弹簧的 `stiffness/damping` 不接受「毫秒」，
 * 传 `{ ...SPRING_SOFT, duration }` 里的 `duration` 会被直接忽略，prop 就成了摆设。
 * 需要「按毫秒精确控制」的地方一律走这个函数。
 * @param ms 时长（毫秒）
 * @param leaving 是否为退场：退场用加速曲线，避免元素「弹回去」
 * @returns motion 可用的 Transition
 */
export function timed(ms: number, leaving = false): Transition {
  return {
    duration: Math.max(0, ms) / 1000,
    ease: leaving ? EASE_IN_BEZIER : EASE_OUT_BEZIER,
  };
}

/** 减弱动效时的替代：只保留不透明度与颜色，位移归零 */
export const REDUCED_FADE: Transition = { duration: 0.08, ease: EASE_IN_BEZIER };

/** 进场位移统一在这里，避免每个组件各自拍数字 */
export const LIFT = { pop: 6, dialog: 10 } as const;

/** 错峰入场的总延迟上限：超过这个数，后面的元素就不再加延迟，避免整组等太久 */
export const STAGGER_MAX_DELAY = 600;
