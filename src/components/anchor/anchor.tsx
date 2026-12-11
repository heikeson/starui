/**
 * @file 锚点目录
 * @description 文章 / 文档页的层级目录：递归渲染嵌套条目，IntersectionObserver 跟踪当前章节，
 *              点击按 offset 平滑滚动；支持受控高亮、自定义条目渲染与滚动容器。
 * @created 2026-12-11 10:40
 * @updated 2026-12-11 10:40
 */
"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";
import { SPRING_SOFT } from "../../lib/motion";

/** 锚点条目 */
export interface AnchorItem {
  /** 目标元素 id */
  id: string;
  /** 条目文案 */
  title: ReactNode;
  /** 链接地址；默认 `#id` */
  href?: string;
  /** 子条目 */
  children?: AnchorItem[];
  /** 是否禁用 */
  disabled?: boolean;
}

/** 条目渲染状态 */
export interface AnchorRenderState {
  /** 是否为当前章节 */
  active: boolean;
  /** 嵌套深度，根层为 0 */
  depth: number;
}

/** 锚点目录属性 */
export interface AnchorProps extends Omit<HTMLAttributes<HTMLElement>, "onChange"> {
  /** 目录条目 */
  items: AnchorItem[];
  /** 受控高亮 id */
  activeId?: string;
  /** 非受控初始高亮 id */
  defaultActiveId?: string;
  /** 高亮变化回调 */
  onActiveChange?: (id: string) => void;
  /** 滚动到目标时预留的顶部距离（px），默认 80 */
  offset?: number;
  /** 滚动行为，默认 smooth；减弱动效下强制 auto */
  behavior?: ScrollBehavior;
  /** 每层缩进（px），默认 12 */
  indent?: number;
  /** 是否用 IntersectionObserver 跟踪当前章节，默认 true */
  observe?: boolean;
  /** 目录无障碍名称，默认「页面目录」 */
  label?: string;
  /** 滚动容器选择器；不传时滚动窗口 */
  scrollContainer?: string;
  /** 自定义条目内容 */
  renderItem?: (item: AnchorItem, state: AnchorRenderState) => ReactNode;
}

interface FlatAnchorItem {
  item: AnchorItem;
  depth: number;
}

/**
 * 把嵌套目录拍平，供滚动观察一次性收集目标元素。
 * @param items 目录条目
 * @param depth 当前深度
 * @returns 拍平后的条目
 */
function flattenItems(items: AnchorItem[], depth = 0): FlatAnchorItem[] {
  return items.flatMap((item) => [
    { item, depth },
    ...(item.children?.length ? flattenItems(item.children, depth + 1) : []),
  ]);
}

/**
 * 锚点目录
 * @param props 条目、高亮、滚动参数与自定义渲染
 * @returns 目录导航
 */
export function Anchor({
  items,
  activeId,
  defaultActiveId,
  onActiveChange,
  offset = 80,
  behavior = "smooth",
  indent = 12,
  observe = true,
  label = "页面目录",
  scrollContainer,
  renderItem,
  className,
  ...props
}: AnchorProps) {
  const reduce = useReducedMotion();
  const layoutId = useId();
  const [current, setCurrent] = useControllableState<string | undefined>({
    value: activeId,
    defaultValue: defaultActiveId,
    onChange: (next) => {
      if (next) onActiveChange?.(next);
    },
  });

  const flat = useMemo(() => flattenItems(items), [items]);
  const idKey = useMemo(
    () =>
      flat
        .map(({ item }) => item.id)
        .filter(Boolean)
        .join("|"),
    [flat],
  );

  useEffect(() => {
    if (!observe || typeof IntersectionObserver === "undefined") return;
    const ids = idKey ? idKey.split("|") : [];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));
    if (!elements.length) return;

    const root = scrollContainer ? document.querySelector(scrollContainer) : null;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const next = visible[0]?.target.id;
        if (next) setCurrent(next);
      },
      {
        root: root instanceof HTMLElement ? root : null,
        rootMargin: `-${Math.max(0, offset)}px 0px -70% 0px`,
        threshold: 0,
      },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [idKey, observe, offset, scrollContainer, setCurrent]);

  const jumpTo = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, item: AnchorItem) => {
      if (item.disabled) {
        event.preventDefault();
        return;
      }
      const target = document.getElementById(item.id);
      if (!target) return;
      event.preventDefault();
      const resolvedBehavior: ScrollBehavior = reduce ? "auto" : behavior;
      const container = scrollContainer ? document.querySelector(scrollContainer) : null;

      if (container instanceof HTMLElement) {
        const top = Math.max(0, target.offsetTop - offset);
        if (typeof container.scrollTo === "function") {
          container.scrollTo({ top, behavior: resolvedBehavior });
        } else {
          container.scrollTop = top;
        }
      } else {
        const top = Math.max(
          0,
          target.getBoundingClientRect().top + window.scrollY - offset,
        );
        window.scrollTo?.({ top, behavior: resolvedBehavior });
      }

      setCurrent(item.id);
      if (!item.href && typeof window.history?.replaceState === "function") {
        window.history.replaceState(null, "", `#${item.id}`);
      }
    },
    [behavior, offset, reduce, scrollContainer, setCurrent],
  );

  function renderList(list: AnchorItem[], depth: number): ReactNode {
    return (
      <ul
        data-star-anchor-list=""
        data-depth={depth}
        className={cn("flex flex-col gap-0.5", depth > 0 && "mt-0.5")}
      >
        {list.map((item) => {
          const active = item.id === current;
          const content = renderItem ? (
            renderItem(item, { active, depth })
          ) : (
            item.title
          );
          return (
            <li key={item.id} data-star-anchor-item="" data-active={active ? "true" : "false"}>
              <a
                href={item.href ?? `#${item.id}`}
                aria-current={active ? "location" : undefined}
                aria-disabled={item.disabled || undefined}
                data-star-anchor-link=""
                data-active={active ? "true" : "false"}
                onClick={(event) => jumpTo(event, item)}
                style={{ paddingLeft: 10 + depth * Math.max(0, indent) }}
                className={cn(
                  "relative flex min-h-8 items-center rounded-[var(--star-radius-sm)] py-1.5 pr-2 text-sm",
                  "transition-colors duration-[var(--star-duration)]",
                  item.disabled
                    ? "pointer-events-none text-[var(--star-fg-3)] opacity-55"
                    : active
                      ? "font-medium text-[var(--star-primary)]"
                      : "text-[var(--star-fg-2)] hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]",
                )}
                data-star-motion=""
              >
                {active ? (
                  reduce ? (
                    <span
                      aria-hidden
                      data-star-anchor-indicator=""
                      className="absolute inset-0 rounded-[var(--star-radius-sm)] bg-[var(--star-primary-soft)]"
                    />
                  ) : (
                    <motion.span
                      layoutId={`${layoutId}-anchor-active`}
                      aria-hidden
                      data-star-anchor-indicator=""
                      className="absolute inset-0 rounded-[var(--star-radius-sm)] bg-[var(--star-primary-soft)]"
                      transition={SPRING_SOFT}
                    />
                  )
                ) : null}
                <div className="relative z-[1] min-w-0 flex-1">{content}</div>
              </a>
              {item.children?.length ? renderList(item.children, depth + 1) : null}
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <nav
      data-star-anchor=""
      aria-label={label}
      className={cn("relative text-sm", className)}
      {...props}
    >
      <span
        aria-hidden
        data-star-anchor-rail=""
        className="pointer-events-none absolute inset-y-0 left-0 w-px bg-[var(--star-border)]"
      />
      <LayoutGroup id={`${layoutId}-anchor-layout`}>{renderList(items, 0)}</LayoutGroup>
    </nav>
  );
}
