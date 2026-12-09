"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

const SCOPE_ATTRIBUTES = [
  "data-star-theme",
  "data-star-scope",
  "data-star-palette",
  "data-star-shape",
  "data-star-surface",
  "data-theme",
] as const;

/**
 * 把主题作用域属性复制到 portal 宿主上。
 * 主题令牌与材质包规则都挂在 `data-star-*` 选择器上，因此宿主带上同一组属性后，
 * 即使浮层被挂到 body，也仍然继承当前配色、圆角与材质。
 */
function syncScope(target: HTMLElement, scope: HTMLElement | null) {
  const root = document.documentElement;
  for (const name of SCOPE_ATTRIBUTES) {
    const value = scope?.getAttribute(name) ?? root.getAttribute(name);
    if (value == null) target.removeAttribute(name);
    else target.setAttribute(name, value);
  }

  const dark =
    scope?.classList.contains("dark") ||
    scope?.getAttribute("data-theme") === "dark" ||
    root.classList.contains("dark") ||
    root.getAttribute("data-theme") === "dark";
  target.classList.toggle("dark", dark);
}

/** 作用域 portal 属性 */
export interface ScopedPortalProps {
  /** 浮层内容 */
  children?: ReactNode;
  /** 自定义挂载点，默认 body；仍会复制当前主题作用域 */
  container?: HTMLElement | null;
}

/**
 * 作用域 portal
 * 在当前位置放一个零尺寸锚点，把内容挂到 body 下的宿主元素，并复制锚点最近的
 * `data-star-theme` 作用域属性。这样浮层不会受祖先 transform / overflow 裁切，
 * 同时仍能命中主题变量与材质包规则。
 * @param props 浮层内容与可选挂载点
 * @returns 锚点与 portal 内容
 */
export function ScopedPortal({ children, container }: ScopedPortalProps) {
  const anchorRef = useRef<HTMLSpanElement>(null);
  const [host, setHost] = useState<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const anchor = anchorRef.current;
    if (!anchor || typeof document === "undefined") return;

    const element = document.createElement("div");
    element.setAttribute("data-star-portal-scope", "");
    element.style.display = "contents";
    const scope = anchor.closest<HTMLElement>("[data-star-theme]");
    syncScope(element, scope);
    (container ?? document.body).appendChild(element);
    setHost(element);

    const root = document.documentElement;
    const observer = new MutationObserver(() => syncScope(element, scope));
    if (scope) {
      observer.observe(scope, {
        attributes: true,
        attributeFilter: [...SCOPE_ATTRIBUTES, "class"],
      });
    }
    observer.observe(root, {
      attributes: true,
      attributeFilter: [...SCOPE_ATTRIBUTES, "class"],
    });

    return () => {
      observer.disconnect();
      element.remove();
    };
  }, [container]);

  // 主题切换后，作用域属性可能由祖先重渲染改变；这里兜底同步一次。
  useEffect(() => {
    if (!host) return;
    syncScope(host, anchorRef.current?.closest<HTMLElement>("[data-star-theme]") ?? null);
  });

  return (
    <>
      <span ref={anchorRef} hidden aria-hidden="true" data-star-portal-anchor="" />
      {host ? createPortal(children, host) : null}
    </>
  );
}
