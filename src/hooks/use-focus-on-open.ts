"use client";

/**
 * @file 打开浮层时把焦点移入面板
 * @description 日历 / 时间 / 日期时间面板被 portal 到 `body` 末尾，打开后不主动移焦，
 * 键盘用户按 Tab 会跳到页面上原本的下一个控件，面板等于不可达。
 * 这里在面板打开后的下一帧把焦点放到首个可聚焦项；用 rAF 是因为定位在另一个
 * layout effect 里才落位，面板在此之前是 `visibility: hidden`，不可聚焦。
 * @created 2026-12-09 20:15
 * @updated 2026-12-09 20:15
 */
import { useLayoutEffect, type RefObject } from "react";

/** 打开时移焦的参数 */
export interface UseFocusOnOpenOptions {
  /** 面板是否打开 */
  open: boolean;
  /** 面板元素；焦点落点从它内部找 */
  panelRef: RefObject<HTMLElement | null>;
  /** 优先聚焦的选择器，例如日历格 `[data-date-cell]:not(:disabled)` */
  selector?: string;
}

/** 兜底：面板里第一个可聚焦项 */
const FALLBACK_SELECTOR = "button:not(:disabled), [href], [tabindex]:not([tabindex='-1'])";

/**
 * 面板打开后把焦点移入首个可聚焦项
 * 焦点已经在面板内部时不再抢回，避免重渲染把用户的操作打断。
 * @param options 开关、面板引用与首选选择器
 */
export function useFocusOnOpen({
  open,
  panelRef,
  selector,
}: UseFocusOnOpenOptions): void {
  useLayoutEffect(() => {
    if (!open) return;

    const frame = window.requestAnimationFrame(() => {
      const panel = panelRef.current;
      if (!panel || panel.contains(document.activeElement)) return;
      const preferred = selector ? panel.querySelector<HTMLElement>(selector) : null;
      (preferred ?? panel.querySelector<HTMLElement>(FALLBACK_SELECTOR))?.focus();
    });

    return () => window.cancelAnimationFrame(frame);
  }, [open, panelRef, selector]);
}
