"use client";

import {
  useEffect,
  useId,
  useRef,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { useControllableState, useDragDismiss, useVisualViewportFit } from "../../hooks";
import { cn } from "../../lib/cn";
import { dragTransform, type DragSide } from "../../lib/drag";
import { DURATION, EXIT_MARGIN } from "../../lib/motion";
import { CloseGlyph } from "../icon/glyphs";

/** 抽屉方向 */
export type DrawerSide = DragSide;

/** 抽屉模式：浮层覆盖，或压进布局里推开内容 */
export type DrawerMode = "overlay" | "push";

/** 抽屉预设尺寸 */
export type DrawerSize = "sm" | "md" | "lg" | "full";

/** 退场时长：与 base/overlays.css 的 star-drawer-*-out（--star-duration-instant）同源 */
const EXIT_MS = DURATION.instant + EXIT_MARGIN;

/** 尺寸默认值：左右有宽度上限，上下给一个可预期的默认高度 */
const DEFAULT_SIZE: Record<DrawerSide, string> = {
  left: "20rem",
  right: "20rem",
  top: "18rem",
  bottom: "18rem",
};

const PRESET_SIZE: Record<DrawerSize, { horizontal: string; vertical: string }> = {
  sm: { horizontal: "16rem", vertical: "14rem" },
  md: { horizontal: "20rem", vertical: "18rem" },
  lg: { horizontal: "28rem", vertical: "24rem" },
  full: { horizontal: "90vw", vertical: "90dvh" },
};

function resolveSize(size: DrawerProps["size"], side: DrawerSide) {
  if (!size) return DEFAULT_SIZE[side];
  if (size in PRESET_SIZE) {
    const preset = PRESET_SIZE[size as DrawerSize];
    return side === "left" || side === "right" ? preset.horizontal : preset.vertical;
  }
  return size;
}

/** 抽屉属性 */
export interface DrawerProps {
  /** 受控展开态 */
  open?: boolean;
  /** 非受控初始态 */
  defaultOpen?: boolean;
  /** 展开态变化回调 */
  onOpenChange?: (open: boolean) => void;
  /** 从哪一侧出来，默认 bottom */
  side?: DrawerSide;
  /** 覆盖式还是挤压式，默认 overlay */
  mode?: DrawerMode;
  /** 是否显示遮罩，默认 true */
  mask?: boolean;
  /** 点击面板外是否收起，默认 true */
  closeOnBackdrop?: boolean;
  /** 是否允许 Esc 收起，默认 true */
  closeOnEscape?: boolean;
  /** 预设尺寸或任意宽度 / 高度，默认 md */
  size?: DrawerSize | (string & {});
  /** 标题，建议填：抽屉需要一个可访问名称 */
  title?: string;
  /** 描述 */
  description?: string;
  /** 右上角关闭按钮，默认 true */
  showClose?: boolean;
  /** 固定底部操作区 */
  footer?: ReactNode;
  /** 是否允许拖动手柄 / 边缘收起，默认 true */
  dragToClose?: boolean;
  /** 拖拽关闭的距离阈值（px），默认 96 */
  dragThreshold?: number;
  /** 是否播放入场 / 退场动画，默认 true */
  animated?: boolean;
  /** 面板额外类名 */
  className?: string;
  /** 抽屉内容 */
  children?: ReactNode;
}

interface DrawerSectionsProps {
  titleId: string;
  descriptionId: string;
  title?: string;
  description?: string;
  showClose?: boolean;
  onClose: () => void;
  footer?: ReactNode;
  children?: ReactNode;
}

/**
 * 抽屉三段结构：固定头部、可滚动正文、固定底部。
 * overlay 与 push 两种模式共用同一套内容骨架，避免两套细节走样。
 */
function DrawerSections({
  titleId,
  descriptionId,
  title,
  description,
  showClose,
  onClose,
  footer,
  children,
}: DrawerSectionsProps) {
  return (
    <>
      {title || description || showClose ? (
        <header className="relative shrink-0 border-b border-[var(--star-border)] px-5 py-4 pr-14">
          {title ? (
            <h2 id={titleId} className="text-base font-semibold">
              {title}
            </h2>
          ) : null}
          {description ? (
            <p id={descriptionId} className="mt-1 text-sm text-[var(--star-fg-2)]">
              {description}
            </p>
          ) : null}

          {showClose ? (
            <button
              type="button"
              aria-label="关闭"
              data-star-drawer-close=""
              onClick={onClose}
              className={cn(
                "absolute right-3 top-3 inline-flex size-8 touch-manipulation items-center justify-center rounded-[var(--star-radius-sm)]",
                "text-[var(--star-fg-3)] transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
                "hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                "max-sm:right-2 max-sm:top-2 max-sm:size-10",
              )}
            >
              <CloseGlyph className="size-4" />
            </button>
          ) : null}
        </header>
      ) : null}

      <div
        data-star-scroll=""
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4 [scrollbar-gutter:stable] max-sm:pb-[calc(1rem+env(safe-area-inset-bottom))]"
      >
        {children}
      </div>

      {footer ? (
        <footer
          className={cn(
            "flex shrink-0 items-center justify-end gap-2 border-t border-[var(--star-border)] px-5 py-3",
            "max-sm:pb-[calc(0.75rem+env(safe-area-inset-bottom))]",
          )}
        >
          {footer}
        </footer>
      ) : null}
    </>
  );
}

/**
 * 抽屉
 * `overlay` 用原生 `<dialog>` + `showModal`：焦点陷阱、Esc、遮罩都由浏览器负责；
 * `push` 不占 top layer，而是插进文档流把相邻内容挤开（宽度 / 高度过渡，内层尺寸固定不抖动）。
 * 四个方向都能拖拽收起：上下用手柄，左右用内侧一条 12px 的拖拽带。
 * @param props 方向、模式、遮罩、尺寸与内容
 * @returns 抽屉元素
 */
export function Drawer({
  open,
  defaultOpen = false,
  onOpenChange,
  side = "bottom",
  mode = "overlay",
  mask = true,
  closeOnBackdrop = true,
  closeOnEscape = true,
  size,
  title,
  description,
  showClose = true,
  footer,
  dragToClose = true,
  dragThreshold = 96,
  animated = true,
  className,
  children,
}: DrawerProps) {
  const [isOpen, setIsOpen] = useControllableState({
    value: open,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });
  const ref = useRef<HTMLDialogElement>(null);
  const pushRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const titleId = `${baseId}-drawer-title`;
  const descriptionId = `${baseId}-drawer-description`;
  const resolvedSize = resolveSize(size, side);

  // 软键盘适配：overlay 展开期间把可视视口高度与上偏移写进 --star-vvh / --star-vvt；
  // push 模式跟着文档流走，没有固定定位问题，ref 为空时钩子自动不生效
  useVisualViewportFit(ref, isOpen);
  const dragEnabled = dragToClose && mode === "overlay";
  const { offset, dragging, dragged, handlers, consumeSkipExit, reset } = useDragDismiss({
    side,
    enabled: dragEnabled,
    threshold: dragThreshold,
    onDismiss: () => setIsOpen(false),
  });

  // 原生 dialog 的 open 状态同步；关闭时等退场动画结束再 close()
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (isOpen) {
      if (!el.open) el.showModal();
      return;
    }

    reset();
    if (!el.open) return;
    if (!animated || consumeSkipExit()) {
      el.close();
      return;
    }

    const timer = window.setTimeout(() => el.close(), EXIT_MS);
    return () => window.clearTimeout(timer);
  }, [isOpen, animated, mode, reset, consumeSkipExit]);

  // Esc 关闭：jsdom 不会派发原生 cancel，这里统一挂一层键盘监听，真实浏览器也不会重复关闭
  useEffect(() => {
    if (!isOpen || !closeOnEscape) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setIsOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeOnEscape, setIsOpen]);

  // 浏览器主动关闭（Esc 的默认行为、表单提交等）时回写状态
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    function handleClose() {
      setIsOpen(false);
    }
    el.addEventListener("close", handleClose);
    return () => el.removeEventListener("close", handleClose);
  }, [setIsOpen]);

  // 挤压模式没有焦点陷阱，展开时把焦点落到面板上，键盘用户不必从头 Tab
  useEffect(() => {
    if (mode !== "push" || !isOpen) return;
    pushRef.current?.focus();
  }, [mode, isOpen]);

  const sections = (
    <DrawerSections
      titleId={titleId}
      descriptionId={descriptionId}
      title={title}
      description={description}
      showClose={showClose}
      onClose={() => setIsOpen(false)}
      footer={footer}
    >
      {children}
    </DrawerSections>
  );

  // 挤压模式：不在 top layer，跟着宿主布局走，用宽度 / 高度过渡推开邻居
  if (mode === "push") {
    const horizontal = side === "left" || side === "right";
    return (
      <div
        data-star-drawer-push=""
        data-star-motion=""
        data-side={side}
        data-open={String(isOpen)}
        data-animated={String(animated)}
        role="region"
        tabIndex={-1}
        aria-label={title ?? "抽屉"}
        aria-hidden={isOpen ? undefined : true}
        {...{ inert: isOpen ? undefined : true }}
        style={{ "--star-drawer-size": resolvedSize } as CSSProperties}
        className={cn(
          "shrink-0 overflow-hidden outline-none",
          !isOpen && "pointer-events-none",
          className,
        )}
        ref={pushRef}
      >
        <div
          className={cn(
            "flex h-full w-full flex-col border-[var(--star-border)] bg-[var(--star-surface)]",
            horizontal ? "border-r" : "border-b",
          )}
          style={{
            [horizontal ? "minWidth" : "minHeight"]: resolvedSize,
          }}
        >
          {sections}
        </div>
      </div>
    );
  }

  // 上下用手柄，左右用内侧拖拽带：都不与正文滚动抢手势
  const vertical = side === "top" || side === "bottom";
  const grabber = dragEnabled && vertical ? (
    <div
      data-star-drawer-grabber=""
      aria-hidden="true"
      {...handlers}
      className="flex h-6 shrink-0 cursor-grab touch-none items-center justify-center active:cursor-grabbing"
    >
      <span className="h-1 w-10 rounded-full bg-[var(--star-border-strong)]" />
    </div>
  ) : null;

  const dragBand = dragEnabled && !vertical ? (
    <div
      data-star-drawer-dragband=""
      aria-hidden="true"
      {...handlers}
      className={cn(
        "absolute inset-y-0 z-10 w-3 touch-none",
        side === "left" ? "right-0 cursor-col-resize" : "left-0 cursor-col-resize",
      )}
    />
  ) : null;

  const dragStyle = dragged
    ? {
        transform: dragTransform(side, offset),
        transition: dragging || !animated
          ? "none"
          : "transform var(--star-duration-fast) var(--star-ease-out)",
      }
    : null;

  return (
    <dialog
      ref={ref}
      aria-labelledby={title ? titleId : undefined}
      aria-describedby={description ? descriptionId : undefined}
      // 没有 title 时也要有名称，否则读屏只播报「对话框」（push 分支已有同样兜底）
      aria-label={title ? undefined : "抽屉"}
      data-star-drawer=""
      data-star-motion=""
      data-side={side}
      data-mask={String(mask)}
      data-state={isOpen ? "open" : "closed"}
      data-animated={String(animated)}
      data-dragging={String(dragging)}
      data-dragged={String(dragged)}
      onCancel={(event) => {
        if (!closeOnEscape) {
          event.preventDefault();
          return;
        }
        event.preventDefault();
        setIsOpen(false);
      }}
      onClick={(event) => {
        if (!closeOnBackdrop) return;
        if (event.target === ref.current) setIsOpen(false);
      }}
      className={cn(
        "m-0 h-[var(--star-vvh,100dvh)] max-h-none w-screen max-w-none overflow-hidden border-0 bg-transparent p-0",
        "mt-[var(--star-vvt,0px)]",
        "backdrop:bg-transparent",
      )}
    >
      {/* 遮罩层：只压暗，不参与模糊或页面位移 */}
      <div
        data-star-mask=""
        data-star-motion=""
        data-visible={String(mask)}
        aria-hidden="true"
        onClick={() => {
          if (closeOnBackdrop) setIsOpen(false);
        }}
        className="z-0"
      />

      <div
        data-star-drawer-panel=""
        data-star-motion=""
        onClick={(event) => event.stopPropagation()}
        style={{ "--star-drawer-size": resolvedSize, ...dragStyle } as CSSProperties}
        className={cn(
          "absolute z-10 flex flex-col overflow-hidden bg-[var(--star-surface)] text-[var(--star-fg)]",
          "shadow-[var(--star-shadow-float)]",
          side === "bottom" &&
            "inset-x-0 bottom-0 max-h-[min(85dvh,var(--star-vvh,85dvh))] rounded-t-[var(--star-radius-lg)] border-t border-[var(--star-border)]",
          side === "top" &&
            "inset-x-0 top-0 max-h-[min(85dvh,var(--star-vvh,85dvh))] rounded-b-[var(--star-radius-lg)] border-b border-[var(--star-border)]",
          side === "left" &&
            "inset-y-0 left-0 w-[var(--star-drawer-size)] max-w-[90vw] rounded-r-[var(--star-radius-lg)] border-r border-[var(--star-border)]",
          side === "right" &&
            "inset-y-0 right-0 w-[var(--star-drawer-size)] max-w-[90vw] rounded-l-[var(--star-radius-lg)] border-l border-[var(--star-border)]",
          className,
        )}
      >
        {side === "bottom" ? grabber : null}
        {sections}
        {side === "top" ? grabber : null}
        {dragBand}
      </div>
    </dialog>
  );
}

/**
 * 抽屉关闭按钮：放在 footer 或 children 里，通过 onClick 由使用方控制
 * @param props 原生按钮属性
 * @returns 关闭按钮
 */
export function DrawerClose({
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex h-[var(--star-control-h-md)] touch-manipulation items-center justify-center rounded-[var(--star-radius-sm)]",
        "bg-[var(--star-surface-2)] px-4 text-sm font-medium text-[var(--star-fg)]",
        "transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)]",
        "hover:bg-[var(--star-surface-3)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
        className,
      )}
      {...props}
    />
  );
}

/** 抽屉容器（push 模式放在 flex 布局里用） */
export type DrawerContainerProps = HTMLAttributes<HTMLDivElement>;
