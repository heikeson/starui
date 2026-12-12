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
import { cn } from "../../lib/cn";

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
  /** 点击遮罩是否关闭，默认 true；提交中一律不响应 */
  closeOnBackdrop?: boolean;
  /** 窄屏下拉是否关闭，默认 true；提交中一律禁用 */
  dragToClose?: boolean;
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
  closeOnBackdrop = true,
  dragToClose = true,
  loading = false,
  confirmDisabled = false,
  onConfirm,
}: ConfirmDialogProps) {

  return (
    <div data-star-confirm-dialog="" className="contents">
      <Dialog
        open={open}
        onOpenChange={(next) => {
          // 提交中不接受遮罩 / Esc / 关闭键，避免请求已发出但弹窗先消失
          if (!next && loading) return;
          onOpenChange(next);
        }}
        showClose={false}
        size="sm"
        ariaLabel={title}
        tone={tone}
        role={tone === "danger" ? "alertdialog" : "dialog"}
        closeOnBackdrop={closeOnBackdrop && !loading}
        dragToClose={dragToClose && !loading}
        className={cn(
          "[&>[data-star-dialog-footer]]:border-t-0 [&>[data-star-dialog-footer]]:px-6 [&>[data-star-dialog-footer]]:pt-1 [&>[data-star-dialog-footer]]:pb-5",
          "[&>[data-star-scroll]]:px-6 [&>[data-star-scroll]]:py-5",
        )}
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={loading}
              className="min-w-20"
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
              className="min-w-20"
            >
              {confirmText}
            </LoadingButton>
          </>
        }
      >
        {/* 内容区：图标与标题 / 描述 / 补充内容为单一分组，不留空带 */}
        <div data-star-confirm-dialog-lead="" className="flex items-start gap-3.5">
          {icon !== false ? (
            <span
              data-star-confirm-dialog-icon=""
              data-tone={tone}
              className={
                tone === "danger"
                  ? "mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-[var(--star-radius-md)] bg-[var(--star-danger-soft)] text-[var(--star-danger)]"
                  : "mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-[var(--star-radius-md)] bg-[var(--star-primary-soft)] text-[var(--star-primary)]"
              }
            >
              {icon ?? <Icon name={tone === "danger" ? "alert" : "info"} size={20} />}
            </span>
          ) : null}
          <div className="min-w-0 flex-1 pt-0.5">
            <h2 className="text-base font-semibold leading-6 tracking-[-0.01em] text-[var(--star-fg)]">
              {title}
            </h2>
            {description ? (
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--star-fg-2)]">{description}</p>
            ) : null}
            {children ? (
              <div className="mt-3.5 text-sm leading-relaxed text-[var(--star-fg-2)]">{children}</div>
            ) : null}
          </div>
        </div>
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
  /** 点击遮罩是否关闭，默认 true */
  closeOnBackdrop?: boolean;
  /** 窄屏下拉是否关闭，默认 true */
  dragToClose?: boolean;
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
  /** 关闭退场动画期间冻结上一份内容，避免面板闪成空壳 */
  const lastOptionsRef = useRef<ConfirmOptions | null>(null);

  const confirm = useCallback<ConfirmFn>((next) => {
    // 同一时刻只保留一个请求，后到者先把前一个按「取消」收尾，避免 Promise 悬挂
    resolverRef.current?.(false);
    lastOptionsRef.current = next;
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

  // 打开中用当前请求；关闭退场时沿用上一份内容
  const shown = options ?? lastOptionsRef.current;

  const value = useMemo(() => confirm, [confirm]);

  return (
    <ConfirmContext.Provider value={value}>
      {children}
      <ConfirmDialog
        open={options !== null}
        onOpenChange={(open) => {
          if (!open) settle(false);
        }}
        title={shown?.title ?? ""}
        description={shown?.description}
        confirmText={shown?.confirmText}
        cancelText={shown?.cancelText}
        tone={shown?.tone}
        closeOnBackdrop={shown?.closeOnBackdrop ?? true}
        dragToClose={shown?.dragToClose ?? true}
        onConfirm={() => settle(true)}
      >
        {shown?.children}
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
