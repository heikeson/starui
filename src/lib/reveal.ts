/**
 * @file 圆形揭幕
 * @description 用 View Transitions 从某个点画一个圆，把「新主题」铺满视口。
 * 这是库内唯一一份揭幕实现：`ThemeToggle` 的 `reveal` 样式与调用方自己的
 * 配色 / 主题切换都走这里，不各自复制半径计算与伪元素开关。
 * @created 2026-12-09 21:05
 * @updated 2026-12-11
 */

import { prefersReducedMotion } from "./reduced-motion";
import { runViewTransition, supportsViewTransition } from "./view-transition";

/** 揭幕动画原点（视口坐标，px） */
export interface RevealOrigin {
  /** 视口横坐标（px） */
  x: number;
  /** 视口纵坐标（px） */
  y: number;
}

/** revealTheme 参数 */
export interface RevealThemeOptions {
  /**
   * 在浏览器新旧快照之间**同步**执行的写入：改 `html.dark`、换 `data-star-palette` 都放这里。
   * 里面可以调 `setState`——库会用 `flushSync` 把它压进同一帧，新快照才会是目标主题；
   * 但如果写入本身是异步的（等一次 fetch 再 `setState`），新快照仍是旧配色，表现为「没有动画」。
   */
  apply: () => void;
  /** 圆从哪个点长出来；通常取点击位置，键盘触发时取控件中心 */
  origin: RevealOrigin;
}

/**
 * 以圆形揭幕的方式执行一次主题 / 配色切换。
 *
 * 只做三件事：算出能盖住整个视口的半径、把 `--star-theme-x/y/radius` 写到根节点、
 * 用 `document.startViewTransition` 包住 `apply`。真正「把圆画开」是
 * `base/effects.css` 里 `html[data-star-theme-reveal]::view-transition-*` 那几条规则。
 *
 * 浏览器不支持 View Transitions 或系统要求减弱动效时，直接调用 `apply`，
 * 不假装有动画，也不留下任何全局属性或变量。
 * @param options 同步写入回调与动画原点
 */
export function revealTheme({ apply, origin }: RevealThemeOptions): void {
  if (typeof document === "undefined") {
    apply();
    return;
  }

  if (!supportsViewTransition() || prefersReducedMotion()) {
    apply();
    return;
  }

  // 半径取到最远角，圆要能盖住整个视口；+32 让边缘不贴着角出现
  const width = window.innerWidth;
  const height = window.innerHeight;
  const x = Math.min(Math.max(origin.x, 0), width);
  const y = Math.min(Math.max(origin.y, 0), height);
  const radius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y)) + 32;

  const root = document.documentElement;
  runViewTransition({
    apply,
    kind: "theme",
    prepare: () => {
      /*
       * 挂上开关属性，让库里的 `html[data-star-theme-reveal]::view-transition-*` 规则生效。
       * 必须限定作用域：`::view-transition-*` 是全局伪元素，宿主可能自己也在用它做页面过渡，
       * 无条件的 animation 会互相覆盖。
       */
      root.style.setProperty("--star-theme-x", `${x}px`);
      root.style.setProperty("--star-theme-y", `${y}px`);
      root.style.setProperty("--star-theme-radius", `${radius}px`);
      root.setAttribute("data-star-theme-reveal", "");
      return () => {
        root.style.removeProperty("--star-theme-x");
        root.style.removeProperty("--star-theme-y");
        root.style.removeProperty("--star-theme-radius");
        root.removeAttribute("data-star-theme-reveal");
      };
    },
  });
}

/**
 * 把点击或键盘事件换算成揭幕原点。
 * 键盘触发的 `click` 坐标是 0，退化为控件中心，否则圆会从视口左上角长出来。
 * @param event 带 `currentTarget` 的鼠标事件
 * @returns 视口坐标原点
 */
export function revealOriginOf(event: {
  currentTarget: HTMLElement;
  clientX?: number;
  clientY?: number;
  detail?: number;
}): RevealOrigin {
  const rect = event.currentTarget.getBoundingClientRect();
  const pointer =
    event.detail !== 0 &&
    typeof event.clientX === "number" &&
    typeof event.clientY === "number" &&
    event.clientX > 0 &&
    event.clientY > 0;
  return {
    x: pointer ? (event.clientX as number) : rect.left + rect.width / 2,
    y: pointer ? (event.clientY as number) : rect.top + rect.height / 2,
  };
}
