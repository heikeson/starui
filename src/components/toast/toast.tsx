"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ScopedPortal } from "../portal";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "../../lib/cn";
import { EASE_IN_FAST, REDUCED_FADE, SPRING_POP } from "../../lib/motion";
import { CloseGlyph } from "../icon/glyphs";

/** 提示语气 */
export type ToastVariant = "info" | "success" | "warning" | "error";

/** 单条提示参数 */
export interface ToastOptions {
  /** 标题 */
  title: string;
  /** 补充说明 */
  description?: string;
  /** 语气，默认 info */
  variant?: ToastVariant;
  /** 停留毫秒数，默认 4000 */
  duration?: number;
  /** 是否显示关闭按钮 */
  closable?: boolean;
}

interface ToastItem extends ToastOptions {
  id: number;
}

interface ToastContextValue {
  toast: (options: ToastOptions) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const VARIANT_CLASS: Record<ToastVariant, string> = {
  info: "border-[var(--star-border)]",
  success: "border-[var(--star-primary)]",
  warning: "border-[var(--star-warning)]",
  error: "border-[var(--star-danger)]",
};

const VARIANT_ICON_CLASS: Record<ToastVariant, string> = {
  info: "bg-[var(--star-surface-2)] text-[var(--star-fg-2)]",
  success: "bg-[var(--star-primary-soft)] text-[var(--star-primary)]",
  warning: "bg-[var(--star-warning-soft)] text-[var(--star-warning)]",
  error: "bg-[var(--star-danger-soft)] text-[var(--star-danger)]",
};

function ToastIcon({ variant }: { variant: ToastVariant }) {
  if (variant === "success") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="size-3.5">
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12.5 2.7 2.7L16.5 9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (variant === "warning") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="size-3.5">
        <path d="M12 4 3.8 19h16.4L12 4Z" strokeLinejoin="round" />
        <path d="M12 9v4.5M12 16.5h.01" strokeLinecap="round" />
      </svg>
    );
  }
  if (variant === "error") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="size-3.5">
        <circle cx="12" cy="12" r="9" />
        <path d="m9 9 6 6M15 9l-6 6" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="size-3.5">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" strokeLinecap="round" />
    </svg>
  );
}

/**
 * 读取 Toast 上下文
 * @returns toast 方法
 */
export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast 必须在 <ToastProvider> 内部使用");
  return ctx;
}

/** 模块级订阅：ToastProvider 挂载后接收命令式调用 */
const toastSubscribers = new Set<(options: ToastOptions) => void>();
/** Provider 未挂载时的排队（最多保留 10 条） */
const pendingToasts: ToastOptions[] = [];

/**
 * 命令式提示：可在任何客户端模块（store、事件回调、工具函数）直接调用，
 * 不依赖组件上下文；由当前挂载的 `ToastProvider` 渲染。
 * Provider 尚未挂载时先排队，挂载后按顺序补发；没有 Provider 时静默丢弃（不会抛错）。
 * @param options 与 useToast().toast 相同的参数
 */
export function toast(options: ToastOptions): void {
  if (toastSubscribers.size === 0) {
    pendingToasts.push(options);
    if (pendingToasts.length > 10) pendingToasts.shift();
    return;
  }
  toastSubscribers.forEach((subscriber) => subscriber(options));
}

/** 提供者属性 */
export interface ToastProviderProps {
  /** 应用内容 */
  children: ReactNode;
  /** 出现位置 */
  position?: "top-right" | "bottom-right" | "bottom-center";
  /** 是否播放入场 / 退场动画，默认 true */
  animated?: boolean;
  /** 最多同时显示几条，默认 3 */
  max?: number;
  /** 默认显示关闭按钮 */
  closable?: boolean;
}

/**
 * 提示提供者：维护队列并渲染到 body
 * 队列只负责「在不在」，进退场交给 AnimatePresence：退场时元素仍在 DOM 里播完动画再卸载，
 * 剩余条目用 layout 弹簧自动补位，不会突然跳一格。
 * @param props 子节点、位置与动画开关
 * @returns 提供者元素
 */
export function ToastProvider({
  children,
  position = "bottom-right",
  animated = true,
  max = 3,
  closable = false,
}: ToastProviderProps) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const [mounted, setMounted] = useState(false);
  const reduce = useReducedMotion();
  const idRef = useRef(0);
  const timersRef = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map());

  useEffect(() => {
    setMounted(true);
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
    };
  }, []);

  // 条目被手动关闭、被 max 挤掉或自然到期后，把对应定时器一起回收
  useEffect(() => {
    const ids = new Set(items.map((item) => item.id));
    timersRef.current.forEach((timer, id) => {
      if (!ids.has(id)) {
        clearTimeout(timer);
        timersRef.current.delete(id);
      }
    });
  }, [items]);

  const remove = useCallback((id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback(
    (options: ToastOptions) => {
      idRef.current += 1;
      const id = idRef.current;
      setItems((prev) => [...prev, { ...options, id }].slice(-Math.max(1, max)));
      const timer = setTimeout(() => {
        remove(id);
        timersRef.current.delete(id);
      }, options.duration ?? 4000);
      timersRef.current.set(id, timer);
    },
    [remove, max],
  );

  // 命令式 toast() 的订阅：挂载即接收，卸载即注销；挂载时补发排队中的提示
  useEffect(() => {
    const subscriber = (options: ToastOptions) => toast(options);
    toastSubscribers.add(subscriber);
    while (pendingToasts.length > 0) {
      const pending = pendingToasts.shift();
      if (pending) toast(pending);
    }
    return () => {
      toastSubscribers.delete(subscriber);
    };
  }, [toast]);

  const value = useMemo(() => ({ toast }), [toast]);

  // 加安全区：全面屏底部 home indicator 不会盖住提示
  const insetBottom = "bottom-[calc(1rem+env(safe-area-inset-bottom))]";
  const positionClass =
    position === "top-right"
      ? "top-[calc(1rem+env(safe-area-inset-top))] right-4"
      : position === "bottom-center"
        ? `${insetBottom} left-1/2 -translate-x-1/2`
        : `${insetBottom} right-4`;
  // 顶部位置从上方落下，底部位置从下方浮起
  const enterY = position === "top-right" ? -12 : 12;

  return (
    <ToastContext.Provider value={value}>
      {children}
      {mounted
        ? (
          <ScopedPortal>
            <div
              // data-star-portal：标记为顶层 portal，宿主需要针对页面做整体处理时可跳过它
              data-star-portal=""
              className={cn("fixed z-[var(--star-z-toast)] flex w-[min(92vw,22rem)] flex-col gap-2", positionClass)}
              role="region"
              aria-label="通知"
              data-position={position}
            >
              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    role="status"
                    aria-live="polite"
                    data-star-toast=""
                    data-star-motion=""
                    data-animated={String(animated)}
                    data-variant={item.variant ?? "info"}
                    className={cn(
                      "rounded-[var(--star-radius-md)] border bg-[var(--star-surface)] p-3",
                      "shadow-[var(--star-shadow-pop)]",
                      VARIANT_CLASS[item.variant ?? "info"],
                    )}
                    initial={
                      animated
                        ? reduce
                          ? { opacity: 0 }
                          : { opacity: 0, y: enterY, scale: 0.96 }
                        : false
                    }
                    animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                    exit={
                      animated
                        ? reduce
                          ? { opacity: 0, pointerEvents: "none", transition: REDUCED_FADE }
                          : { opacity: 0, scale: 0.99, pointerEvents: "none", transition: EASE_IN_FAST }
                        : { opacity: 0, pointerEvents: "none", transition: { duration: 0 } }
                    }
                    transition={animated ? (reduce ? REDUCED_FADE : SPRING_POP) : { duration: 0 }}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        data-star-toast-icon=""
                        className={cn(
                          "mt-0.5 grid size-7 shrink-0 place-items-center rounded-full",
                          VARIANT_ICON_CLASS[item.variant ?? "info"],
                        )}
                      >
                        <ToastIcon variant={item.variant ?? "info"} />
                      </span>
                      <div data-star-toast-content="" className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <p data-star-toast-title="" className="text-sm font-medium text-[var(--star-fg)]">
                            {item.title}
                          </p>
                          {item.closable ?? closable ? (
                            <button
                              type="button"
                              aria-label="关闭提示"
                              onClick={() => remove(item.id)}
                              className="-mr-1 -mt-1 inline-flex size-6 shrink-0 items-center justify-center rounded-[var(--star-radius-xs)] text-[var(--star-fg-3)] hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
                            >
                              <CloseGlyph className="size-3.5" />
                            </button>
                          ) : null}
                        </div>
                        {item.description ? (
                          <p
                            data-star-toast-description=""
                            className="mt-0.5 text-xs leading-relaxed text-[var(--star-fg-2)]"
                          >
                            {item.description}
                          </p>
                        ) : null}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </ScopedPortal>
        )
        : null}
    </ToastContext.Provider>
  );
}
