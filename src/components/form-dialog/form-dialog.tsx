/**
 * @file 表单弹窗
 * @description 新建 / 编辑表单的统一弹窗容器：标题、说明、可滚动正文与常驻底部操作区。
 *              在 Dialog 之上补默认「取消 / 提交」脚注，避免每个后台表单重复拼按钮与加载态。
 * @created 2026-12-11 10:20
 * @updated 2026-12-11 10:20
 */
"use client";

import { useEffect, type ReactNode } from "react";
import { Button } from "../button";
import { Dialog, type DialogSize } from "../dialog";
import { LoadingButton } from "../loading-button";

/** 表单弹窗属性 */
export interface FormDialogProps {
  /** 是否打开 */
  open: boolean;
  /** 开关变化回调 */
  onOpenChange: (open: boolean) => void;
  /** 标题 */
  title: string;
  /** 说明 */
  description?: string;
  /** 表单内容 */
  children?: ReactNode;
  /** 自定义底部操作区；传了就不再渲染默认按钮 */
  footer?: ReactNode;
  /** 提交回调 */
  onSubmit?: () => void | Promise<void>;
  /** 提交按钮文案，默认「保存」 */
  submitText?: string;
  /** 取消按钮文案，默认「取消」 */
  cancelText?: string;
  /** 提交中按钮文案，默认「提交中…」 */
  loadingText?: string;
  /** 提交中 */
  loading?: boolean;
  /** 禁止提交 */
  submitDisabled?: boolean;
  /** 是否支持 ⌘/Ctrl + Enter 提交，默认 true */
  submitShortcut?: boolean;
  /** 语气：danger 用于删除类表单，默认 default */
  tone?: "default" | "danger";
  /** 面板尺寸：预设档位或任意 px 宽度，默认 md */
  size?: DialogSize;
  /** 面板额外类名 */
  className?: string;
}

/**
 * 表单弹窗
 * @param props 文案、脚注、提交状态与面板尺寸
 * @returns 带默认脚注的弹窗
 */
export function FormDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  onSubmit,
  submitText = "保存",
  cancelText = "取消",
  loadingText = "提交中…",
  loading = false,
  submitDisabled = false,
  submitShortcut = true,
  tone = "default",
  size = "md",
  className,
}: FormDialogProps) {
  useEffect(() => {
    if (!open || !onSubmit || !submitShortcut) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (!(event.metaKey || event.ctrlKey) || event.key !== "Enter") return;
      event.preventDefault();
      if (!loading && !submitDisabled) void onSubmit?.();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [loading, onSubmit, open, submitDisabled, submitShortcut]);

  const resolvedFooter =
    footer ??
    (onSubmit ? (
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
          onClick={() => void onSubmit()}
          disabled={submitDisabled}
          title={submitShortcut ? "⌘/Ctrl + Enter" : undefined}
        >
          {submitText}
        </LoadingButton>
      </>
    ) : undefined);

  return (
    <div data-star-form-dialog="" className="contents">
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
        size={size}
        closeOnBackdrop={!loading}
        dragToClose={!loading}
        footer={resolvedFooter}
        className={className}
      >
        {children}
      </Dialog>
    </div>
  );
}
