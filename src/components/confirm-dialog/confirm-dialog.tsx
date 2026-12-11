/**
 * @file 确认弹窗
 * @description 危险 / 重要操作的二次确认：受控弹窗 + Promise 式 Provider。
 *              弹窗本身复用 Dialog 与 Button，Provider 只维护一个待决请求，
 *              让调用方写成 `if (await confirm({ title }))`，不必为每个模块复制开关状态。
 * @created 2026-12-11 10:10
 * @updated 2026-12-11 10:10
 */
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Button } from "../button";
import { Dialog } from "../dialog";
import { Icon } from "../icon";
import { LoadingButton } from "../loading-button";

/** 确认语气 */
export type ConfirmTone = "default" | "danger";

/** 确认弹窗属性 */
export interface ConfirmDialogProps {
  /** 是否打开 */
  open: boolean;
  /** 开关变化回调 */
  onOpenChange: (open: boolean) => void;
  /** 标题 */
  title: string;
  /** 说明 */
  description?: string;
  /** 补充内容，例如受影响条目列表 */
  children?: ReactNode;
  /** 标题区图标；不传时按语气给默认图标，传 false 隐藏 */
  icon?: ReactNode | false;
  /** 确认按钮文案，默认「确认」 */
  confirmText?: string;
  /** 取消按钮文案，默认「取消」 */
  cancelText?: string;
  /** 确认按钮处理中文案，默认「处理中…」 */
  loadingText?: string;
  /** 语气：danger 同时作用于弹层边框与确认按钮，默认 default */
  tone?: ConfirmTone;
  /** 提交中 */
  loading?: boolean;
  /** 禁止确认 */
  confirmDisabled?: boolean;
  /** 确认回调 */
  onConfirm: () => void;
}

/**
 * 确认弹窗
 * @param props 文案、语气、加载态与确认回调
 * @returns 受控确认弹窗
 */
export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  icon,
  confirmText = "确认",
  cancelText = "取消",
  loadingText = "处理中…",
  tone = "default",
  loading = false,
  confirmDisabled = false,
  onConfirm,
}: ConfirmDialogProps) {
  const showLead = icon !== false && (children !== undefined || icon !== undefined);

  return (
    <div data-star-confirm-dialog="" className="contents">
      <Dialog
        open={open}
        onOpenChange={(next) => {
          // 提交中不接受遮罩 / Esc 关闭，避免请求已发出但弹窗先消失
          if (!next && loading) return;
          onOpenChange(next);
        }}
        title={title}
        description={description}
        tone={tone}
        closeOnBackdrop={!loading}
        dragToClose={!loading}
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={loading}
            >
              {cancelText}
            </Button>
            <LoadingButton
              variant={tone === "danger" ? "danger" : "primary"}
              loading={loading}
              loadingText={loadingText}
              loadingLabel={loadingText}
              onClick={onConfirm}
              disabled={confirmDisabled}
            >
              {confirmText}
            </LoadingButton>
          </>
        }
      >
        {showLead ? (
          <div data-star-confirm-dialog-lead="" className="flex items-start gap-3">
            <span
              data-star-confirm-dialog-icon=""
              data-tone={tone}
              className={
                tone === "danger"
                  ? "inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--star-danger-soft)] text-[var(--star-danger)]"
                  : "inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--star-info-soft)] text-[var(--star-info)]"
              }
            >
              {icon ?? <Icon name={tone === "danger" ? "alert" : "info"} size={18} />}
            </span>
            {children ? (
              <div className="min-w-0 flex-1 text-sm leading-relaxed text-[var(--star-fg-2)]">
                {children}
              </div>
            ) : null}
          </div>
        ) : (
          children
        )}
      </Dialog>
    </div>
  );
}

/** 命令式确认参数 */
export interface ConfirmOptions {
  /** 标题 */
  title: string;
  /** 说明 */
  description?: string;
  /** 补充内容 */
  children?: ReactNode;
  /** 确认按钮文案 */
  confirmText?: string;
  /** 取消按钮文案 */
  cancelText?: string;
  /** 语气 */
  tone?: ConfirmTone;
}

/** 命令式确认函数：确认返回 true，取消 / Esc / 遮罩返回 false */
export type ConfirmFn = (options: ConfirmOptions) => Promise<boolean>;

/** 确认 Provider 属性 */
export interface ConfirmProviderProps {
  /** 应用内容 */
  children: ReactNode;
}

const ConfirmContext = createContext<ConfirmFn | null>(null);

/**
 * 确认弹窗 Provider
 * @param props 应用内容
 * @returns 带统一确认弹窗的节点
 */
export function ConfirmProvider({ children }: ConfirmProviderProps) {
  const [options, setOptions] = useState<ConfirmOptions | null>(null);
  const resolverRef = useRef<((ok: boolean) => void) | null>(null);

  const confirm = useCallback<ConfirmFn>((next) => {
    // 同一时刻只保留一个请求，后到者先把前一个按「取消」收尾，避免 Promise 悬挂
    resolverRef.current?.(false);
    return new Promise<boolean>((resolve) => {
      resolverRef.current = resolve;
      setOptions(next);
    });
  }, []);

  const settle = useCallback((ok: boolean) => {
    const resolve = resolverRef.current;
    resolverRef.current = null;
    setOptions(null);
    resolve?.(ok);
  }, []);

  const value = useMemo(() => confirm, [confirm]);

  return (
    <ConfirmContext.Provider value={value}>
      {children}
      <ConfirmDialog
        open={options !== null}
        onOpenChange={(open) => {
          if (!open) settle(false);
        }}
        title={options?.title ?? ""}
        description={options?.description}
        confirmText={options?.confirmText}
        cancelText={options?.cancelText}
        tone={options?.tone}
        onConfirm={() => settle(true)}
      >
        {options?.children}
      </ConfirmDialog>
    </ConfirmContext.Provider>
  );
}

/**
 * 读取命令式确认函数
 * @returns 确认函数
 */
export function useConfirm(): ConfirmFn {
  const context = useContext(ConfirmContext);
  if (!context) {
    throw new Error("useConfirm 必须放在 <ConfirmProvider> 内部使用");
  }
  return context;
}
