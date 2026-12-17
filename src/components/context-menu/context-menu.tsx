"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  type TouchEvent as ReactTouchEvent,
} from "react";
import { ScopedPortal } from "../portal";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useControllableState } from "../../hooks";
import { cn } from "../../lib/cn";
import { EASE_IN_FAST, SPRING_POP } from "../../lib/motion";

/** 可操作菜单项 */
export interface ContextMenuItem {
  /** 唯一标识 */
  id: string;
  /** 默认条目类型，可省略 */
  type?: "item";
  /** 菜单项文案 */
  label: ReactNode;
  /** 左侧图标 */
  icon?: ReactNode;
  /** 右侧快捷键提示 */
  shortcut?: string;
  /** 是否禁用 */
  disabled?: boolean;
  /** 是否使用危险色 */
  danger?: boolean;
  /** 选择回调 */
  onSelect?: () => void;
}

/** 分隔线 */
export interface ContextMenuSeparator {
  /** 唯一标识 */
  id: string;
  /** 固定类型 */
  type: "separator";
}

/** 分组标题 */
export interface ContextMenuLabel {
  /** 唯一标识 */
  id: string;
  /** 固定类型 */
  type: "label";
  /** 标题文案 */
  label: ReactNode;
}

/** 菜单条目 */
export type ContextMenuEntry = ContextMenuItem | ContextMenuSeparator | ContextMenuLabel;

/** 自定义菜单项渲染状态 */
export interface ContextMenuRenderState {
  /** 是否危险操作 */
  danger: boolean;
  /** 是否禁用 */
  disabled: boolean;
}

/** 右键菜单属性 */
export interface ContextMenuProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onSelect" | "children"> {
  /**
   * 渲染模式：`trigger` 包裹触发区（默认）；`global` 监听整个文档的右键 / 长按，
   * 在指针处打开，不需要触发区（适合全站右键菜单）。
   */
  mode?: "trigger" | "global";
  /** 菜单条目 */
  items: ContextMenuEntry[];
  /** 触发区域；`mode="global"` 时不需要 */
  children?: ReactNode;
  /** 触发方式，默认 contextmenu；click 适合「更多操作」按钮（仅 trigger 模式） */
  trigger?: "contextmenu" | "click";
  /** 是否禁用 */
  disabled?: boolean;
  /** 受控展开态 */
  open?: boolean;
  /** 非受控初始态 */
  defaultOpen?: boolean;
  /** 展开态变化回调 */
  onOpenChange?: (open: boolean) => void;
  /** 任意菜单项被选择时触发 */
  onSelect?: (item: ContextMenuItem) => void;
  /** 选择后是否关闭，默认 true */
  closeOnSelect?: boolean;
  /** 点击菜单外部是否关闭，默认 true */
  closeOnOutsideClick?: boolean;
  /** Esc 是否关闭，默认 true */
  closeOnEscape?: boolean;
  /** 关闭后是否归还焦点，默认 true */
  restoreFocus?: boolean;
  /** 点击触发器的面板间距（px），默认 6 */
  offset?: number;
  /** 面板距视口边缘的最小距离（px），默认 8 */
  boundaryPadding?: number;
  /** 触发区域是否可通过 Tab 聚焦，默认 true */
  focusable?: boolean;
  /** 触摸长按是否打开菜单，默认 true；移动端没有右键时用它替代 */
  longPress?: boolean;
  /** 长按触发时长（ms），默认 450 */
  longPressDelay?: number;
  /** 菜单无障碍名称，默认「上下文菜单」 */
  menuLabel?: string;
  /** 菜单面板额外类名 */
  menuClassName?: string;
  /** 自定义菜单项内容 */
  renderItem?: (item: ContextMenuItem, state: ContextMenuRenderState) => ReactNode;
  /** 菜单顶部插槽（`mode="global"` 常用：导航图标行）；库会在其后补一条分隔线 */
  renderHeader?: () => ReactNode;
  /** 分隔线类名覆盖（默认 1px 实线；宿主可改虚线 / 颜色） */
  separatorClassName?: string;
  /** 菜单项按钮类名追加（可覆盖默认 hover / 高亮配色） */
  itemClassName?: string;
  /** 全局模式：命中目标时才打开（返回 false 保留浏览器原生菜单，如输入框、后台路由） */
  shouldOpen?: (event: Event) => boolean;
}

interface Position {
  x: number;
  y: number;
}

function isMenuItem(entry: ContextMenuEntry): entry is ContextMenuItem {
  return entry.type !== "separator" && entry.type !== "label";
}

/**
 * 上下文菜单
 * 在触发区域右键、按 ContextMenu / Shift+F10，或配置 `trigger="click"` 后点击打开。
 * 触摸设备默认支持长按打开，位移超过 10px 自动取消，避免与页面滚动抢手势。
 * 面板 portal 到 body，自动夹在视口内；方向键循环、Home / End 跳转、Esc 关闭，
 * 关闭后焦点回到打开前的元素。危险项、禁用项与分隔线可用于组织完整操作链。
 * @param props 菜单条目、触发方式、展开状态与选择回调
 * @returns 带右键菜单的触发区域
 */
export const ContextMenu = forwardRef<HTMLDivElement, ContextMenuProps>(function ContextMenu(
  {
    className,
    mode = "trigger",
    items,
    children,
    trigger = "contextmenu",
    disabled = false,
    open,
    defaultOpen = false,
    onOpenChange,
    onSelect,
    closeOnSelect = true,
    closeOnOutsideClick = true,
    closeOnEscape = true,
    restoreFocus = true,
    offset = 6,
    boundaryPadding = 8,
    focusable = true,
    longPress = true,
    longPressDelay = 450,
    menuLabel = "上下文菜单",
    menuClassName,
    renderItem,
    renderHeader,
    separatorClassName,
    itemClassName,
    shouldOpen,
    ...props
  },
  ref,
) {
  const [isOpen, setOpen] = useControllableState<boolean>({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  /** 缩放原点跟着指针走：被视口边缘夹回时改到靠近指针的那条边 */
  const [origin, setOrigin] = useState("left top");
  const anchorRef = useRef<Position | null>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const longPressTimerRef = useRef<number | null>(null);
  const longPressOriginRef = useRef<Position | null>(null);
  const longPressMovedRef = useRef(false);
  const suppressClickRef = useRef(false);
  const baseId = useId();
  const menuId = `${baseId}-menu`;
  const reduce = useReducedMotion();
  // 长按打开后的一小段时间内，同手势残留的 contextmenu 一律吞掉（防止原生菜单弹出）
  const suppressContextmenuUntilRef = useRef(0);

  const openAt = useCallback(
    function openAt(position: Position) {
      if (disabled) return;
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      anchorRef.current = position;
      setPosition(position);
      setOpen(true);
    },
    [disabled, setOpen],
  );

  const close = useCallback(
    (restore = restoreFocus) => {
      setOpen(false);
      if (!restore) return;
      const previous = previousFocusRef.current;
      window.requestAnimationFrame(() => {
        if (previous && previous !== document.body && previous.isConnected) previous.focus();
        else triggerRef.current?.focus();
      });
    },
    [restoreFocus, setOpen],
  );

  function openFromTrigger() {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (!rect) return;
    openAt({ x: rect.left, y: rect.bottom + offset });
  }

  function handleContextMenu(event: ReactMouseEvent<HTMLDivElement>) {
    if (disabled) return;
    event.preventDefault();
    openAt({ x: event.clientX, y: event.clientY });
  }

  function handleClick(event: ReactMouseEvent<HTMLDivElement>) {
    if (trigger !== "click" || disabled) return;
    event.preventDefault();
    openFromTrigger();
  }

  function handleClickCapture(event: ReactMouseEvent<HTMLDivElement>) {
    if (!suppressClickRef.current) return;
    suppressClickRef.current = false;
    event.preventDefault();
    event.stopPropagation();
  }

  function handleTriggerKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ContextMenu" || (event.shiftKey && event.key === "F10")) {
      event.preventDefault();
      openFromTrigger();
    }
  }

  function clearLongPress() {
    if (longPressTimerRef.current !== null) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  }

  function handleTouchStart(event: ReactTouchEvent<HTMLDivElement>) {
    if (!longPress || disabled || event.touches.length !== 1) return;
    clearLongPress();
    const touch = event.touches[0];
    longPressOriginRef.current = { x: touch.clientX, y: touch.clientY };
    longPressMovedRef.current = false;
    longPressTimerRef.current = window.setTimeout(
      () => {
        longPressTimerRef.current = null;
        const origin = longPressOriginRef.current;
        if (!origin || longPressMovedRef.current) return;
        suppressClickRef.current = true;
        openAt(origin);
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 700);
      },
      Math.max(0, longPressDelay),
    );
  }

  function handleTouchMove(event: ReactTouchEvent<HTMLDivElement>) {
    const origin = longPressOriginRef.current;
    if (!origin || event.touches.length !== 1) return;
    const touch = event.touches[0];
    if (Math.hypot(touch.clientX - origin.x, touch.clientY - origin.y) > 10) {
      longPressMovedRef.current = true;
      clearLongPress();
    }
  }

  function handleTouchEnd() {
    longPressOriginRef.current = null;
    clearLongPress();
  }

  useEffect(() => {
    return () => {
      if (longPressTimerRef.current !== null) {
        window.clearTimeout(longPressTimerRef.current);
      }
    };
  }, []);

  // 全局模式：整篇文档监听右键与长按，在指针处打开；shouldOpen 返回 false 时保留浏览器原生菜单
  useEffect(() => {
    if (mode !== "global") return;
    let pressTimer: number | null = null;
    let origin: Position | null = null;
    let moved = false;

    function onContextMenu(event: MouseEvent) {
      if (disabled) return;
      if (Date.now() < suppressContextmenuUntilRef.current) {
        event.preventDefault();
        return;
      }
      if (shouldOpen && !shouldOpen(event)) return;
      event.preventDefault();
      openAt({ x: event.clientX, y: event.clientY });
    }

    function onTouchStart(event: TouchEvent) {
      if (!longPress || disabled || event.touches.length !== 1) return;
      if (shouldOpen && !shouldOpen(event)) return;
      origin = { x: event.touches[0].clientX, y: event.touches[0].clientY };
      moved = false;
      pressTimer = window.setTimeout(() => {
        pressTimer = null;
        if (!origin || moved) return;
        openAt(origin);
        suppressContextmenuUntilRef.current = Date.now() + 700;
      }, Math.max(0, longPressDelay));
    }

    function onTouchMove(event: TouchEvent) {
      if (!origin || event.touches.length !== 1) return;
      const touch = event.touches[0];
      if (Math.hypot(touch.clientX - origin.x, touch.clientY - origin.y) > 10) {
        moved = true;
        if (pressTimer !== null) {
          window.clearTimeout(pressTimer);
          pressTimer = null;
        }
      }
    }

    function onTouchEnd() {
      origin = null;
      if (pressTimer !== null) {
        window.clearTimeout(pressTimer);
        pressTimer = null;
      }
    }

    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("touchstart", onTouchStart, { passive: true });
    document.addEventListener("touchmove", onTouchMove, { passive: true });
    document.addEventListener("touchend", onTouchEnd);
    document.addEventListener("touchcancel", onTouchEnd);
    return () => {
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("touchstart", onTouchStart);
      document.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("touchend", onTouchEnd);
      document.removeEventListener("touchcancel", onTouchEnd);
      if (pressTimer !== null) window.clearTimeout(pressTimer);
    };
  }, [mode, disabled, shouldOpen, longPress, longPressDelay, openAt]);

  useLayoutEffect(() => {
    if (!isOpen) return;
    const menu = menuRef.current;
    if (!menu) return;
    const edge = Math.max(0, boundaryPadding);
    const anchor = anchorRef.current ?? { x: position.x, y: position.y };
    const x = Math.max(edge, Math.min(anchor.x, window.innerWidth - menu.offsetWidth - edge));
    const y = Math.max(edge, Math.min(anchor.y, window.innerHeight - menu.offsetHeight - edge));
    if (x !== position.x || y !== position.y) setPosition({ x, y });
    setOrigin(`${x < anchor.x ? "right" : "left"} ${y < anchor.y ? "bottom" : "top"}`);
  }, [isOpen, position.x, position.y, boundaryPadding]);

  useEffect(() => {
    if (!isOpen) return;
    // 焦点给面板容器而不是第一项：打开时不预设高亮（首次方向键才进入条目序列），
    // Esc / 外侧点击 / 滚动关闭的监听也依赖焦点在面板内
    menuRef.current?.focus();

    function handlePointerDown(event: PointerEvent) {
      if (!closeOnOutsideClick) return;
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (menuRef.current?.contains(target)) return;
      setOpen(false);
    }

    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key !== "Escape" || !closeOnEscape) return;
      event.preventDefault();
      close();
    }

    function handleViewportChange() {
      setOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleViewportChange);
    window.addEventListener("scroll", handleViewportChange, true);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleViewportChange);
      window.removeEventListener("scroll", handleViewportChange, true);
    };
  }, [isOpen, setOpen, closeOnOutsideClick, closeOnEscape, close]);

  function handleMenuKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const menu = menuRef.current;
    if (!menu) return;
    if (event.key === "Tab") {
      close(false);
      return;
    }
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;

    const entries = Array.from(
      menu.querySelectorAll<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])'),
    );
    if (!entries.length) return;
    event.preventDefault();
    const current = entries.indexOf(document.activeElement as HTMLElement);
    let next = 0;
    if (event.key === "ArrowDown") next = current < 0 ? 0 : (current + 1) % entries.length;
    else if (event.key === "ArrowUp") {
      next = current < 0 ? entries.length - 1 : (current - 1 + entries.length) % entries.length;
    } else if (event.key === "End") next = entries.length - 1;
    entries[next]?.focus();
  }

  function selectItem(item: ContextMenuItem) {
    if (item.disabled) return;
    item.onSelect?.();
    onSelect?.(item);
    if (closeOnSelect) close();
  }

  const menu = (
    <ScopedPortal>
      <AnimatePresence>
            {isOpen ? (
              <motion.div
                ref={menuRef}
                id={menuId}
                role="menu"
                tabIndex={-1}
                aria-label={menuLabel}
                data-star-context-menu=""
                data-star-scroll=""
                data-star-motion=""
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -4 }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.985, transition: EASE_IN_FAST }}
                transition={reduce ? { duration: 0.08 } : SPRING_POP}
                onKeyDown={handleMenuKeyDown}
                style={{ left: position.x, top: position.y, transformOrigin: origin }}
                className={cn(
                  "fixed z-[var(--star-z-menu)] min-w-48 max-w-[min(18rem,calc(100vw-1rem))] rounded-[var(--star-radius-md)]",
                  "max-h-[min(22rem,calc(100dvh-1rem))] overflow-y-auto border border-[var(--star-border)] bg-[var(--star-surface)] p-1 text-sm text-[var(--star-fg)]",
                  "[overscroll-behavior:contain] [scrollbar-gutter:stable]",
                  "shadow-[var(--star-shadow-pop)] outline-none",
                  menuClassName,
                )}
              >
                {renderHeader ? (
                  <>
                    {renderHeader()}
                    <div
                      role="separator"
                      className={cn("my-1 h-px bg-[var(--star-border)]", separatorClassName)}
                    />
                  </>
                ) : null}
                {items.map((entry) => {
                  if (entry.type === "separator") {
                    return (
                      <div
                        key={entry.id}
                        role="separator"
                        className={cn("my-1 h-px bg-[var(--star-border)]", separatorClassName)}
                      />
                    );
                  }
                  if (entry.type === "label") {
                    return (
                      <div
                        key={entry.id}
                        role="presentation"
                        className="px-2.5 pb-1 pt-2 text-star-2xs font-semibold uppercase tracking-[0.12em] text-[var(--star-fg-3)]"
                      >
                        {entry.label}
                      </div>
                    );
                  }
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      role="menuitem"
                      tabIndex={-1}
                      aria-disabled={entry.disabled || undefined}
                      data-danger={String(Boolean(entry.danger))}
                      onClick={() => selectItem(entry)}
                      className={cn(
                        "flex w-full min-w-0 touch-manipulation items-center gap-2 rounded-[var(--star-radius-sm)] px-2.5 py-2 text-left",
                        "outline-none transition-colors duration-[var(--star-duration)]",
                        entry.disabled
                          ? "cursor-not-allowed text-[var(--star-fg-3)] opacity-55"
                          : "hover:bg-[var(--star-surface-2)] focus:bg-[var(--star-surface-2)]",
                        entry.danger && !entry.disabled && "text-[var(--star-danger)]",
                        itemClassName,
                      )}
                    >
                      {renderItem ? (
                        renderItem(entry, {
                          danger: Boolean(entry.danger),
                          disabled: Boolean(entry.disabled),
                        })
                      ) : (
                        <>
                          <span className="inline-flex size-4 shrink-0 items-center justify-center">
                            {entry.icon}
                          </span>
                          <span className="min-w-0 flex-1 truncate">{entry.label}</span>
                          {entry.shortcut ? (
                            <kbd className="shrink-0 font-mono text-star-2xs text-[var(--star-fg-3)]">
                              {entry.shortcut}
                            </kbd>
                          ) : null}
                        </>
                      )}
                    </button>
                  );
                })}
              </motion.div>
            ) : null}
      </AnimatePresence>
    </ScopedPortal>
  );

  // 全局模式：没有触发区，直接渲染菜单层
  if (mode === "global") return menu;

  return (
    <>
      <div
        ref={(node) => {
          triggerRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        tabIndex={focusable ? 0 : undefined}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        data-star-context-menu-trigger=""
        data-state={isOpen ? "open" : "closed"}
        onContextMenu={handleContextMenu}
        onClickCapture={handleClickCapture}
        onClick={handleClick}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        onKeyDown={handleTriggerKeyDown}
        className={cn(
          "relative min-w-0 outline-none",
          focusable &&
            "focus-visible:ring-2 focus-visible:ring-[var(--star-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--star-bg)]",
          className,
        )}
        {...props}
      >
        {children}
      </div>
      {menu}
    </>
  );
});

export { isMenuItem };
