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
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";

/** 提示语气 */
export type ToastVariant = "info" | "success" | "error";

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
  error: "border-[var(--star-danger)]",
};

/**
 * 读取 Toast 上下文
 * @returns toast 方法
 */
export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast 必须在 <ToastProvider> 内部使用");
  return ctx;
}

/** 提供者属性 */
export interface ToastProviderProps {
  children: ReactNode;
  /** 出现位置 */
  position?: "top-right" | "bottom-right" | "bottom-center";
}

/**
 * 提示提供者：维护队列并渲染到 body
 * 计时器在卸载时统一清理，避免 setState on unmounted。
 * @param props 子节点与位置
 * @returns 提供者元素
 */
export function ToastProvider({ children, position = "bottom-right" }: ToastProviderProps) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const [mounted, setMounted] = useState(false);
  const idRef = useRef(0);
  const timersRef = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());

  useEffect(() => {
    setMounted(true);
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
    };
  }, []);

  const remove = useCallback((id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback(
    (options: ToastOptions) => {
      idRef.current += 1;
      const id = idRef.current;
      setItems((prev) => [...prev, { ...options, id }]);
      const timer = setTimeout(() => {
        remove(id);
        timersRef.current.delete(timer);
      }, options.duration ?? 4000);
      timersRef.current.add(timer);
    },
    [remove],
  );

  const value = useMemo(() => ({ toast }), [toast]);

  const positionClass =
    position === "top-right"
      ? "top-4 right-4"
      : position === "bottom-center"
        ? "bottom-4 left-1/2 -translate-x-1/2"
        : "bottom-4 right-4";

  return (
    <ToastContext.Provider value={value}>
      {children}
      {mounted
        ? createPortal(
            <div
              className={cn("fixed z-[60] flex w-[min(92vw,22rem)] flex-col gap-2", positionClass)}
              role="region"
              aria-label="通知"
            >
              {items.map((item) => (
                <div
                  key={item.id}
                  role="status"
                  aria-live="polite"
                  className={cn(
                    "rounded-[var(--star-radius-md)] border bg-[var(--star-surface)] p-3",
                    "shadow-[var(--star-shadow-pop)]",
                    VARIANT_CLASS[item.variant ?? "info"],
                  )}
                  data-star-motion=""
                >
                  <p className="text-sm font-medium text-[var(--star-fg)]">{item.title}</p>
                  {item.description ? (
                    <p className="mt-0.5 text-xs text-[var(--star-fg-2)]">{item.description}</p>
                  ) : null}
                </div>
              ))}
            </div>,
            document.body,
          )
        : null}
    </ToastContext.Provider>
  );
}
