/**
 * @file 命令面板
 * @description 搜索 + 分组的命令列表：输入即过滤、方向键移动、Enter 选择、Esc 交给外层弹层。
 *              条目由调用方传入，支持自定义过滤与渲染；CommandDialog 提供 Ctrl+K 场景的弹窗外壳。
 * @created 2026-12-11 10:30
 * @updated 2026-12-11 10:30
 */
"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";
import { REDUCED_FADE, SPRING_SNAPPY } from "../../lib/motion";
import { Dialog, type DialogSize } from "../dialog";
import { Icon } from "../icon";
import { Spinner } from "../spinner";

/** 命令条目 */
export interface CommandItem {
  /** 唯一标识 */
  id: string;
  /** 主文案 */
  label: string;
  /** 补充说明 */
  description?: ReactNode;
  /** 分组名；相同分组连续渲染 */
  group?: string;
  /** 左侧图标 */
  icon?: ReactNode;
  /** 右侧快捷键提示 */
  shortcut?: string;
  /** 额外搜索词 */
  keywords?: string[];
  /** 是否禁用 */
  disabled?: boolean;
  /** 选择回调 */
  onSelect?: () => void;
}

/** 条目渲染状态 */
export interface CommandRenderState {
  /** 是否为当前键盘选中项 */
  active: boolean;
  /** 当前查询词 */
  query: string;
}

/** 命令面板属性 */
export interface CommandProps extends Omit<HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** 条目 */
  items: CommandItem[];
  /** 受控查询词 */
  query?: string;
  /** 非受控初始查询词 */
  defaultQuery?: string;
  /** 查询词变化回调 */
  onQueryChange?: (query: string) => void;
  /** 任意条目被选择时触发 */
  onSelect?: (item: CommandItem) => void;
  /** 输入框占位 */
  placeholder?: string;
  /** 无匹配结果文案 */
  emptyText?: ReactNode;
  /** 列表无障碍名称，默认「命令面板」 */
  label?: string;
  /** 加载中 */
  loading?: boolean;
  /** 加载中文案 */
  loadingText?: ReactNode;
  /** 自定义过滤；返回 false 时隐藏 */
  filter?: (item: CommandItem, query: string) => boolean;
  /** 是否启用内置过滤，默认 true；外部异步搜索时传 false */
  shouldFilter?: boolean;
  /** 列表最大高度，默认 20rem */
  maxHeight?: string;
  /** 自定义条目内容 */
  renderItem?: (item: CommandItem, state: CommandRenderState) => ReactNode;
  /** 底部提示区 */
  footer?: ReactNode;
  /** 挂载 / 打开时聚焦输入框 */
  autoFocus?: boolean;
  /** 方向键到达边界时循环，默认 false */
  loop?: boolean;
}

/** 命令弹窗属性 */
export interface CommandDialogProps extends Omit<CommandProps, "label" | "autoFocus"> {
  /** 是否打开 */
  open: boolean;
  /** 开关变化回调 */
  onOpenChange: (open: boolean) => void;
  /** 弹窗标题，默认「命令面板」 */
  title?: string;
  /** 弹窗说明 */
  description?: string;
  /** 面板尺寸：预设档位或任意 px 宽度，默认 lg */
  size?: DialogSize;
}

function normalize(value: string): string {
  return value.trim().toLowerCase();
}

/**
 * 转义正则特殊字符，查询词只做字面量匹配。
 * @param value 原始文本
 * @returns 可安全嵌入正则的文本
 */
function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * 高亮主文案中命中的查询词，长词优先由正则分支自然处理。
 * @param text 主文案
 * @param query 查询词
 * @returns 高亮后的节点
 */
function highlightText(text: string, query: string): ReactNode {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return text;

  const pattern = new RegExp(`(${terms.map(escapeRegExp).join("|")})`, "ig");
  const lowered = new Set(terms.map((term) => term.toLowerCase()));
  return text.split(pattern).map((part, index) =>
    lowered.has(part.toLowerCase()) ? (
      <mark
        key={index}
        className="rounded-[3px] bg-[var(--star-primary-soft)] px-0.5 text-[var(--star-primary)]"
      >
        {part}
      </mark>
    ) : (
      <span key={index}>{part}</span>
    ),
  );
}

/**
 * 默认过滤：查询词按空格拆分，所有词都出现在主文案、分组或关键词中才保留。
 * @param item 命令条目
 * @param query 查询词
 * @returns 是否匹配
 */
function defaultFilter(item: CommandItem, query: string): boolean {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return true;
  const haystack = [item.label, item.group ?? "", ...(item.keywords ?? [])]
    .join(" ")
    .toLowerCase();
  return terms.every((term) => haystack.includes(term));
}

/**
 * 命令面板
 * @param props 条目、查询、过滤与选择回调
 * @returns 命令列表
 */
export function Command({
  items,
  query,
  defaultQuery = "",
  onQueryChange,
  onSelect,
  placeholder = "搜索命令…",
  emptyText = "没有匹配的结果",
  label = "命令面板",
  loading = false,
  loadingText = "搜索中…",
  filter,
  shouldFilter = true,
  maxHeight = "20rem",
  renderItem,
  footer,
  autoFocus = false,
  loop = false,
  className,
  ...props
}: CommandProps) {
  const [value, setValue] = useControllableState<string>({
    value: query,
    defaultValue: defaultQuery,
    onChange: onQueryChange,
  });
  const [activeId, setActiveId] = useState<string | undefined>(undefined);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const listId = `${baseId}-list`;
  const reduce = useReducedMotion();

  const visible = useMemo(() => {
    if (!shouldFilter) return items;
    const matcher = filter ?? defaultFilter;
    return items.filter((item) => matcher(item, value));
  }, [filter, items, shouldFilter, value]);

  const enabled = useMemo(() => visible.filter((item) => !item.disabled), [visible]);
  const firstEnabledId = enabled[0]?.id;
  const resolvedActiveId =
    activeId && enabled.some((item) => item.id === activeId) ? activeId : firstEnabledId;

  const indexById = useMemo(
    () => new Map(visible.map((item, index) => [item.id, index])),
    [visible],
  );
  const activeIndex = resolvedActiveId ? (indexById.get(resolvedActiveId) ?? -1) : -1;

  const groups = useMemo(() => {
    const map = new Map<string, CommandItem[]>();
    for (const item of visible) {
      const key = item.group ?? "";
      const list = map.get(key);
      if (list) list.push(item);
      else map.set(key, [item]);
    }
    return [...map.entries()];
  }, [visible]);

  useEffect(() => {
    if (!autoFocus) return;
    inputRef.current?.focus();
  }, [autoFocus]);

  useEffect(() => {
    if (activeIndex < 0) return;
    const node = listRef.current?.querySelector<HTMLElement>(
      `[data-command-index="${activeIndex}"]`,
    );
    node?.scrollIntoView?.({ block: "nearest" });
  }, [activeIndex]);

  function moveActive(direction: 1 | -1 | "first" | "last") {
    if (!enabled.length) return;
    const current = enabled.findIndex((item) => item.id === resolvedActiveId);
    let next = 0;
    if (direction === "first") next = 0;
    else if (direction === "last") next = enabled.length - 1;
    else if (direction === 1) {
      next = current < 0 ? 0 : current + 1;
      if (next >= enabled.length) next = loop ? 0 : enabled.length - 1;
    } else {
      next = current < 0 ? enabled.length - 1 : current - 1;
      if (next < 0) next = loop ? enabled.length - 1 : 0;
    }
    setActiveId(enabled[next]?.id);
  }

  function select(item: CommandItem) {
    if (item.disabled) return;
    item.onSelect?.();
    onSelect?.(item);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      moveActive(1);
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      moveActive(-1);
      return;
    }
    if (event.key === "Home") {
      event.preventDefault();
      moveActive("first");
      return;
    }
    if (event.key === "End") {
      event.preventDefault();
      moveActive("last");
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      const item = enabled.find((entry) => entry.id === resolvedActiveId);
      if (item) select(item);
    }
  }

  return (
    <div
      data-star-command=""
      data-star-motion=""
      className={cn(
        "flex w-full flex-col overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] text-[var(--star-fg)]",
        className,
      )}
      {...props}
    >
      <div
        data-star-command-input-wrap=""
        className="flex items-center gap-2 border-b border-[var(--star-border)] px-3"
      >
        <Icon name="search" size={16} tone="muted" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded
          aria-controls={listId}
          aria-activedescendant={
            activeIndex >= 0 ? `${baseId}-item-${activeIndex}` : undefined
          }
          aria-autocomplete="list"
          aria-label={label}
          value={value}
          placeholder={placeholder}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={handleKeyDown}
          className="h-11 min-w-0 flex-1 bg-transparent text-sm text-[var(--star-fg)] outline-none placeholder:text-[var(--star-fg-3)]"
        />
        {loading ? <Spinner /> : null}
      </div>

      <div
        ref={listRef}
        id={listId}
        role="listbox"
        aria-label={label}
        data-star-command-list=""
        data-star-scroll=""
        className="overflow-y-auto p-1"
        style={{ maxHeight }}
        aria-busy={loading || undefined}
      >
        <span role="status" aria-live="polite" className="sr-only">
          {visible.length} 个结果
        </span>

        {loading && visible.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={REDUCED_FADE}
            data-star-command-loading=""
            className="flex items-center justify-center gap-2 py-8 text-xs text-[var(--star-fg-3)]"
          >
            <Spinner />
            {loadingText}
          </motion.div>
        ) : null}

        {!loading && visible.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={REDUCED_FADE}
            data-star-command-empty=""
            className="py-8 text-center text-xs text-[var(--star-fg-3)]"
          >
            {emptyText}
          </motion.div>
        ) : null}

        <LayoutGroup id={`${baseId}-command-layout`}>
          {groups.map(([group, groupItems]) => (
            <div key={group || "default"} role="group" aria-label={group || undefined}>
              {group ? (
                <div
                  data-star-command-group=""
                  className="px-2.5 pb-1 pt-2 text-star-2xs font-semibold uppercase tracking-[0.12em] text-[var(--star-fg-3)]"
                >
                  {group}
                </div>
              ) : null}
              {groupItems.map((item) => {
                const index = indexById.get(item.id) ?? 0;
                const active = item.id === resolvedActiveId;
                return (
                  <button
                    key={item.id}
                    id={`${baseId}-item-${index}`}
                    type="button"
                    role="option"
                    aria-selected={active}
                    aria-disabled={item.disabled || undefined}
                    disabled={item.disabled}
                    tabIndex={-1}
                    data-star-command-item=""
                    data-command-index={index}
                    data-active={active ? "true" : "false"}
                    onMouseEnter={() => {
                      if (!item.disabled) setActiveId(item.id);
                    }}
                    onClick={() => select(item)}
                    className={cn(
                      "relative flex w-full min-w-0 touch-manipulation items-start gap-2.5 rounded-[var(--star-radius-sm)] px-2.5 py-2 text-left",
                      "outline-none transition-colors duration-[var(--star-duration)]",
                      item.disabled
                        ? "cursor-not-allowed text-[var(--star-fg-3)] opacity-55"
                        : "hover:bg-[var(--star-surface-2)]",
                    )}
                  >
                    {active ? (
                      reduce ? (
                        <span
                          aria-hidden
                          data-star-command-active=""
                          className="absolute inset-0 rounded-[var(--star-radius-sm)] bg-[var(--star-surface-2)]"
                        />
                      ) : (
                        <motion.span
                          layoutId={`${baseId}-command-active`}
                          aria-hidden
                          data-star-command-active=""
                          className="absolute inset-0 rounded-[var(--star-radius-sm)] bg-[var(--star-surface-2)]"
                          transition={SPRING_SNAPPY}
                        />
                      )
                    ) : null}
                    <span className="relative z-[1] flex min-w-0 flex-1 items-start gap-2.5">
                      {renderItem ? (
                        renderItem(item, { active, query: value })
                      ) : (
                        <>
                          {item.icon ? (
                            <span className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center">
                              {item.icon}
                            </span>
                          ) : null}
                          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                            <span className="truncate text-sm">
                              {highlightText(item.label, value)}
                            </span>
                            {item.description ? (
                              <span className="truncate text-xs text-[var(--star-fg-3)]">
                                {item.description}
                              </span>
                            ) : null}
                          </span>
                          {item.shortcut ? (
                            <kbd className="shrink-0 font-mono text-star-2xs text-[var(--star-fg-3)]">
                              {item.shortcut}
                            </kbd>
                          ) : null}
                        </>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </LayoutGroup>
      </div>

      {footer ? (
        <div
          data-star-command-footer=""
          className="flex items-center justify-between gap-3 border-t border-[var(--star-border)] px-3 py-2 text-xs text-[var(--star-fg-3)]"
        >
          {footer}
        </div>
      ) : null}
    </div>
  );
}

/**
 * 命令弹窗
 * @param props 弹窗开关、标题与命令面板属性
 * @returns 带命令列表的弹窗
 */
export function CommandDialog({
  open,
  onOpenChange,
  title = "命令面板",
  description,
  size = "lg",
  ...props
}: CommandDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      size={size}
    >
      <Command {...props} autoFocus={open} label={title} />
    </Dialog>
  );
}
