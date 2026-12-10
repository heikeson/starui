"use client";

/**
 * @file 材质替换 Hook
 * @description 把根节点写入、材质包动画声明与 React 状态更新合成一次同步提交。
 * 调用方无需自己读取 `document.documentElement` 或拼接 View Transition 参数。
 * @created 2026-12-11
 * @updated 2026-12-11
 */

import { useCallback, useSyncExternalStore } from "react";
import { transitionSurface } from "../lib/surface-transition";
import {
  isViewTransitionRunning,
  subscribeViewTransition,
} from "../lib/view-transition";
import type { StarStylePackTransition } from "../components/theme-provider/style-pack";

/** useSurfaceTransition 参数 */
export interface UseSurfaceTransitionOptions {
  /** 当前材质 id */
  surface: string;
  /** 已注册材质包；按 id 查找 transition 声明 */
  packs: ReadonlyArray<{
    /** 材质包 id */
    id: string;
    /** 可选替换动画声明 */
    transition?: StarStylePackTransition;
  }>;
}

/** 材质切换函数参数 */
export interface UseSurfaceTransitionChange {
  /** 目标材质 id */
  next: string;
  /** 与 React 状态和根节点属性一起同步执行的写入 */
  apply: () => void;
  /** 显式动画偏好；默认读取目标材质包 */
  transition?: StarStylePackTransition;
}

/**
 * 为材质包切换提供统一入口。
 * 目标材质不存在时仍执行 apply，便于把失效选择回落到 default。
 * @param options 当前材质与已注册包
 * @returns 材质替换函数与当前过渡状态
 */
export function useSurfaceTransition({
  surface,
  packs,
}: UseSurfaceTransitionOptions): {
  /** 执行材质替换 */
  transitionSurface: (options: UseSurfaceTransitionChange) => void;
  /** 当前是否有材质替换在运行 */
  isTransitioning: boolean;
} {
  const transitionSurfaceChange = useCallback(
    ({ next, apply, transition }: UseSurfaceTransitionChange) => {
      const pack = packs.find((item) => item.id === next);
      transitionSurface({
        apply,
        from: surface,
        to: next,
        transition: transition ?? pack?.transition,
      });
    },
    [packs, surface],
  );
  const isTransitioning = useSyncExternalStore(
    subscribeViewTransition,
    () => isViewTransitionRunning("surface"),
    () => false,
  );
  return { transitionSurface: transitionSurfaceChange, isTransitioning };
}
