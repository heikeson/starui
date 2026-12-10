/**
 * @file 材质替换
 * @description 材质包切换会一次性更换大量令牌、背景与 SVG，普通 CSS transition
 * 无法完整插值。这里用一次 View Transition 包住同步写入，并输出短暂的
 * `data-star-surface-transition*` 钩子，让材质包在 base/effects.css 之上继续定制。
 * @created 2026-12-11
 * @updated 2026-12-11
 */

import { prefersReducedMotion } from "./reduced-motion";
import { runViewTransition } from "./view-transition";
import type {
  StarStylePackTransition,
  StarStylePackTransitionEffect,
} from "../components/theme-provider/style-pack";

/** transitionSurface 参数 */
export interface TransitionSurfaceOptions {
  /**
   * 在浏览器新旧快照之间同步执行。需要同时写根节点属性与 React 状态；
   * 异步写入会让新快照仍是旧材质。
   */
  apply: () => void;
  /** 当前材质 id；default 也原样写入 data-star-surface-from */
  from: string;
  /** 目标材质 id */
  to: string;
  /** 材质包声明的过渡；省略时使用 crossfade / 260ms */
  transition?: StarStylePackTransition;
}

/** 规范化过渡配置，避免直接调用方绕过 defineStylePack 时得到无效 CSS */
function normalizeTransition(
  transition?: StarStylePackTransition,
): Required<StarStylePackTransition> {
  const effect = transition?.effect ?? "crossfade";
  const allowed: StarStylePackTransitionEffect[] = [
    "crossfade",
    "reveal",
    "liquid",
    "none",
  ];
  const duration =
    typeof transition?.duration === "number" && Number.isFinite(transition.duration)
      ? Math.min(1000, Math.max(0, transition.duration))
      : 260;
  const easing =
    transition?.easing?.trim() &&
    /^[a-zA-Z0-9#(),.%\s+-]+$/.test(transition.easing.trim())
      ? transition.easing.trim()
      : "var(--star-ease-standard)";
  return {
    effect: allowed.includes(effect) ? effect : "crossfade",
    duration,
    easing,
    reducedMotion: transition?.reducedMotion === "none" ? "none" : "fade",
  };
}

/**
 * 执行一次整页材质替换。
 *
 * 浏览器支持 View Transition 时，在 `html` 上临时挂：
 * - `data-star-surface-transition="replace"`
 * - `data-star-surface-from` / `data-star-surface-to`
 * - `data-star-surface-effect`
 * - `data-star-surface-reduced`
 * - `--star-surface-transition-duration` / `--star-surface-transition-easing`
 *
 * 材质包可在自己的 CSS 中用这些稳定钩子覆盖伪元素动画。过渡结束后统一清理。
 * @param options 同步写入、前后材质与动画偏好
 */
export function transitionSurface({
  apply,
  from,
  to,
  transition,
}: TransitionSurfaceOptions): void {
  const config = normalizeTransition(transition);
  const reduced = prefersReducedMotion();
  const effect =
    reduced && config.reducedMotion === "none" ? "none" : config.effect;

  if (typeof document === "undefined" || effect === "none" || config.duration === 0) {
    apply();
    return;
  }

  const root = document.documentElement;
  runViewTransition({
    apply,
    kind: "surface",
    prepare: () => {
      root.setAttribute("data-star-surface-transition", "replace");
      root.setAttribute("data-star-surface-from", from);
      root.setAttribute("data-star-surface-to", to);
      root.setAttribute("data-star-surface-effect", effect);
      if (reduced) root.setAttribute("data-star-surface-reduced", "fade");
      else root.removeAttribute("data-star-surface-reduced");
      root.style.setProperty(
        "--star-surface-transition-duration",
        `${config.duration}ms`,
      );
      root.style.setProperty(
        "--star-surface-transition-easing",
        config.easing,
      );
      return () => {
        root.removeAttribute("data-star-surface-transition");
        root.removeAttribute("data-star-surface-from");
        root.removeAttribute("data-star-surface-to");
        root.removeAttribute("data-star-surface-effect");
        root.removeAttribute("data-star-surface-reduced");
        root.style.removeProperty("--star-surface-transition-duration");
        root.style.removeProperty("--star-surface-transition-easing");
      };
    },
  });
}
