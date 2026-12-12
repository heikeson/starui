/**
 * @file 路由进度条
 * @description 视口边缘的一条受控细进度条：宿主在导航开始时置 active，库只负责
 *              「延迟淡入 → 生长到 90% → 收尾补满并淡出」，不绑定任何路由实现。
 * @created 2026-12-11 22:04
 * @updated 2026-12-11 22:04
 */
"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { cn } from "../../lib/cn";
import { DURATION, EXIT_MARGIN } from "../../lib/motion";

/** 语气：只取状态色令牌 */
export type RouteProgressTone = "primary" | "success" | "warning" | "danger" | "info";

/** 贴视口哪一侧 */
export type RouteProgressPosition = "top" | "bottom";

/** 进度条阶段：空闲（不渲染）/ 进行中 / 收尾 */
export type RouteProgressState = "idle" | "running" | "finishing";

/** 路由进度条属性 */
export interface RouteProgressProps {
  /**
   * 宿主在导航开始时置 true，结束时置 false。
   * 不传时组件自行监听同源链接点击与 popstate，覆盖博客侧无 props 的用法。
   */
  active?: boolean;
  /** 毫秒：active 持续超过该值才淡入，预取命中的快导航完全看不到，默认 100 */
  delay?: number;
  /** 细条高度（px），默认 2 */
  height?: number;
  /** 贴视口哪一侧，默认 top */
  position?: RouteProgressPosition;
  /** 语气色，默认 primary */
  tone?: RouteProgressTone;
  /** 毫秒：从 0 生长到 90% 的时长，默认 8000（与站点实现一致的慢速推进） */
  speed?: number;
  /** 层级：默认 var(--star-z-progress)，已高于吸顶导航；也可直接传数字 */
  zIndex?: number | string;
  /** 根节点额外类名 */
  className?: string;
}

const TONE_CLASS: Record<RouteProgressTone, string> = {
  primary: "bg-[var(--star-primary)]",
  success: "bg-[var(--star-success)]",
  warning: "bg-[var(--star-warning)]",
  danger: "bg-[var(--star-danger)]",
  info: "bg-[var(--star-info)]",
};

/** 收尾补满的时长：与站点实现一致，冲满后立即隐藏，不做淡出 */
const FILL_MS = 200;
/** 收尾定时器余量：一帧多一点，避免动画帧被提前抽掉 */
const FILL_MARGIN = EXIT_MARGIN;

/** 无 `active` 时的轻量路由探测：同源链接点击与浏览器前进后退 */
function useImplicitActive(): boolean {
  const [active, setActive] = useState(false);

  useEffect(() => {
    let timer: number | undefined;
    const begin = () => {
      setActive(true);
      if (timer !== undefined) window.clearTimeout(timer);
      timer = window.setTimeout(() => setActive(false), 4000);
    };
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (!anchor) return;
      try {
        const url = new URL(anchor.getAttribute("href") ?? "", window.location.href);
        if (url.origin === window.location.origin) begin();
      } catch {
        // 非法 href 不触发
      }
    };

    window.addEventListener("popstate", begin);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("popstate", begin);
      document.removeEventListener("click", onClick, true);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, []);

  return active;
}

/**
 * 路由进度条
 * 只做指示：`pointer-events-none` + `aria-hidden`，永不拦截点击、不进读屏。
 * 生长只动 `transform`，`prefers-reduced-motion` 下由 `data-star-motion`
 * 的全局规则与本地过渡一起压平。
 * @param props 激活态、延迟、高度、方向、语气与速度
 * @returns 进度条元素，空闲阶段返回 null
 */
export function RouteProgress({
  active,
  delay = 100,
  height = 2,
  position = "top",
  tone = "primary",
  speed = 8000,
  zIndex = "var(--star-z-progress)",
  className,
}: RouteProgressProps) {
  const [phase, setPhase] = useState<RouteProgressState>("idle");
  const [grown, setGrown] = useState(false);
  const implicitActive = useImplicitActive();
  const resolvedActive = active ?? implicitActive;

  // 开始：先等 delay；期间结束就完全不出像素
  useEffect(() => {
    if (!resolvedActive) return;
    setPhase("idle");
    const timer = window.setTimeout(() => setPhase("running"), Math.max(0, delay));
    return () => window.clearTimeout(timer);
  }, [resolvedActive, delay]);

  // 结束：已显示时才走收尾，否则直接回到空闲
  useEffect(() => {
    if (resolvedActive) return;
    setPhase((current) => (current === "running" ? "finishing" : "idle"));
  }, [resolvedActive]);

  // 收尾补满后直接复位；用函数式更新，避免打断重新开始的一轮
  useEffect(() => {
    if (phase !== "finishing") return;
    const timer = window.setTimeout(
      () => setPhase((current) => (current === "finishing" ? "idle" : current)),
      FILL_MS + FILL_MARGIN,
    );
    return () => window.clearTimeout(timer);
  }, [phase]);

  // 先以 0 宽度挂载，下一帧再生长，否则首帧就是终态、没有过渡
  useEffect(() => {
    if (phase !== "running") {
      setGrown(false);
      return;
    }
    const frame = window.requestAnimationFrame(() => setGrown(true));
    return () => window.cancelAnimationFrame(frame);
  }, [phase]);

  if (phase === "idle") return null;

  const finishing = phase === "finishing";
  const style: CSSProperties = {
    height: `${Math.max(1, Math.round(height))}px`,
    zIndex,
    transform: `scaleX(${finishing ? 1 : grown ? 0.9 : 0})`,
    // 冲满到 100% 后由定时器直接卸载，不再淡出（与站点实现一致）
    opacity: 1,
    transition: finishing
      ? `transform ${FILL_MS}ms var(--star-ease-out)`
      : grown
        ? `transform ${Math.max(0, speed)}ms var(--star-ease-out), opacity ${DURATION.instant}ms var(--star-ease-out)`
        : "none",
  };

  return (
    <div
      data-star-route-progress=""
      data-star-motion=""
      data-state={phase}
      data-position={position}
      data-tone={tone}
      aria-hidden="true"
      style={style}
      className={cn(
        "pointer-events-none fixed inset-x-0 origin-left",
        position === "top" ? "top-0" : "bottom-0",
        TONE_CLASS[tone],
        className,
      )}
    />
  );
}
