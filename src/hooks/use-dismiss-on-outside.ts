"use client";

/**
 * @file 点击外部收起
 * @description 浮层打开时监听文档 `pointerdown`，命中保留区之外的按下就收起。
 * 保留区用元素引用表示：日历 / 时间面板是「根节点 + 面板」，下拉是「触发器 + 面板」。
 * `keepRefs` 与 `onDismiss` 每次渲染都会换引用，这里只把它们存进 ref，
 * 监听只在 `enabled` 变化时重挂，避免每次渲染都重绑文档监听。
 * @created 2026-12-09 19:05
 * @updated 2026-12-09 19:05
 */
import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";

/** 点击外部收起参数 */
export interface UseDismissOnOutsideOptions {
  /** 是否启用；通常等于浮层是否打开 */
  enabled: boolean;
  /** 保留区：按在这些元素内不算「外部」 */
  keepRefs: readonly RefObject<HTMLElement | null>[];
  /** 命中外部时执行 */
  onDismiss: () => void;
}

/**
 * 点击浮层外部时收起
 * @param options 开关、保留区引用与收起回调
 */
export function useDismissOnOutside({
  enabled,
  keepRefs,
  onDismiss,
}: UseDismissOnOutsideOptions): void {
  const latest = useRef({ keepRefs, onDismiss });

  useLayoutEffect(() => {
    latest.current = { keepRefs, onDismiss };
  });

  useEffect(() => {
    if (!enabled) return;

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node | null;
      if (target && latest.current.keepRefs.some((ref) => ref.current?.contains(target))) return;
      latest.current.onDismiss();
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [enabled]);
}
