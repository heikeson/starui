"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

/** useInView 参数 */
export interface UseInViewOptions {
  /** 只触发一次，触发后停止观察 */
  once?: boolean;
  /** IntersectionObserver 的 rootMargin，默认提前 80px 进入视口 */
  rootMargin?: string;
  /** 可见比例阈值，默认 0.1 */
  threshold?: number;
}

/**
 * 元素是否进入视口
 * 用 IntersectionObserver；环境不支持时直接视为可见，避免内容永远不显示。
 * @param ref 目标元素引用
 * @param options 观察参数
 * @returns [是否可见, 元素引用]
 */
export function useInView<T extends HTMLElement>(
  ref: RefObject<T | null>,
  { once = true, rootMargin = "0px 0px -80px 0px", threshold = 0.1 }: UseInViewOptions = {},
): boolean {
  const [inView, setInView] = useState(false);
  const onceRef = useRef(once);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver !== "function") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setInView(true);
          if (onceRef.current) observer.disconnect();
        } else if (!onceRef.current) {
          setInView(false);
        }
      },
      { rootMargin, threshold },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, rootMargin, threshold]);

  return inView;
}
