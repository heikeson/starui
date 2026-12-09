"use client";

import {
  createContext,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type HTMLMotionProps,
} from "motion/react";
import { cn } from "../../lib/cn";
import { SPRING_POP, EASE_IN_FAST, REDUCED_FADE } from "../../lib/motion";

interface PopoverContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerId: string;
  contentId: string;
  trigger: "click" | "hover" | "focus";
  arrow: boolean;
  size: "sm" | "md";
}

const PopoverContext = createContext<PopoverContextValue | null>(null);

/**
 * 读取气泡上下文
 * @returns 展开态与 id
 */
function usePopover(): PopoverContextValue {
  const ctx = useContext(PopoverContext);
  if (!ctx) throw new Error("Popover 子组件必须放在 <Popover> 内部使用");
  return ctx;
}

/** 气泡属性 */
export interface PopoverProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** 受控展开态 */
  open?: boolean;
  /** 非受控初始态 */
  defaultOpen?: boolean;
  /** 展开态变化回调 */
  onOpenChange?: (open: boolean) => void;
  /** 触发方式，默认 click */
  trigger?: "click" | "hover" | "focus";
  /** 箭头 */
  arrow?: boolean;
  /** 内容尺寸 */
  size?: "sm" | "md";
  /** 气泡内容 */
  children: ReactNode;
}

/**
 * 气泡
 * 内容用绝对定位锚在触发器旁，不做碰撞计算；Esc 与点击外部关闭。
 * @param props 受控值、默认值与回调
 * @returns 容器元素
 */
export function Popover({
  open,
  defaultOpen = false,
  onOpenChange,
  trigger = "click",
  arrow = true,
  size = "md",
  className,
  children,
  ...props
}: PopoverProps) {
  const [internal, setInternal] = useState(defaultOpen);
  const baseId = useId();
  const current = open ?? internal;

  function setOpen(next: boolean) {
    if (open === undefined) setInternal(next);
    onOpenChange?.(next);
  }

  return (
    <PopoverContext.Provider
      value={{
        open: current,
        setOpen,
        triggerId: `${baseId}-trigger`,
        contentId: `${baseId}-content`,
        trigger,
        arrow,
        size,
      }}
    >
      <div className={cn("relative inline-block", className)} {...props}>
        {children}
      </div>
    </PopoverContext.Provider>
  );
}

/** 气泡触发器属性 */
export type PopoverTriggerProps = ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * 气泡触发器
 * @param props 原生按钮属性
 * @returns 触发按钮
 */
export function PopoverTrigger({ className, onClick, onMouseEnter, onMouseLeave, onFocus, onBlur, ...props }: PopoverTriggerProps) {
  const { open, setOpen, triggerId, contentId, trigger } = usePopover();

  return (
    <button
      id={triggerId}
      type="button"
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-controls={open ? contentId : undefined}
      data-state={open ? "open" : "closed"}
      data-star-motion=""
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented && trigger === "click") setOpen(!open);
      }}
      onMouseEnter={(event) => {
        onMouseEnter?.(event);
        if (trigger === "hover") setOpen(true);
      }}
      onMouseLeave={(event) => {
        onMouseLeave?.(event);
        if (trigger === "hover") setOpen(false);
      }}
      onFocus={(event) => {
        onFocus?.(event);
        if (trigger === "focus") setOpen(true);
      }}
      onBlur={(event) => {
        onBlur?.(event);
        if (trigger === "focus") setOpen(false);
      }}
      className={cn(
        "inline-flex h-9 items-center justify-center gap-2 rounded-[var(--star-radius-sm)] px-3 text-sm font-medium",
        "border border-[var(--star-border-strong)] text-[var(--star-fg)]",
        "transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)] hover:bg-[var(--star-surface-2)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
        className,
      )}
      {...props}
    />
  );
}

const SIDE_CLASS = {
  top: "bottom-full mb-2",
  bottom: "top-full mt-2",
  left: "right-full mr-2",
  right: "left-full ml-2",
} as const;

const ALIGN_CLASS = {
  // 上下方向用水平对齐
  "top:start": "left-0",
  "top:center": "left-1/2 -translate-x-1/2",
  "top:end": "right-0",
  "bottom:start": "left-0",
  "bottom:center": "left-1/2 -translate-x-1/2",
  "bottom:end": "right-0",
  // 左右方向用垂直对齐
  "left:start": "top-0",
  "left:center": "top-1/2 -translate-y-1/2",
  "left:end": "bottom-0",
  "right:start": "top-0",
  "right:center": "top-1/2 -translate-y-1/2",
  "right:end": "bottom-0",
} as const;

/** 气泡内容属性 */
export interface PopoverContentProps extends HTMLAttributes<HTMLDivElement> {
  /** 出现方向，默认 bottom */
  side?: keyof typeof SIDE_CLASS;
  /** 对齐方式，默认 center */
  align?: "start" | "center" | "end";
  /** 是否播放入场 / 退场动画，默认 true */
  animated?: boolean;
  /** 与触发器的距离（px），默认 8 */
  offset?: number;
  /** 距视口边缘的最小留白（px），默认 12；用于窄屏自动回推 */
  collisionPadding?: number;
}

/**
 * 气泡内容
 * 展开时把焦点移入内容区，Esc 与点击外部都会关闭。
 * 进场用弹簧（从触发器一侧推出来），退场走短曲线——弹性只留在「出现」上，
 * 消失时干脆收住，不会拖泥带水。
 * @param props 方向、对齐、动画开关与原生 div 属性
 * @returns 内容容器（退场动画结束后由 AnimatePresence 卸载）
 */
export function PopoverContent({
  className,
  children,
  side = "bottom",
  align = "center",
  animated = true,
  offset = 8,
  collisionPadding = 12,
  style,
  ...props
}: PopoverContentProps) {
  const { open, setOpen, triggerId, contentId, arrow, size } = usePopover();
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [collisionShift, setCollisionShift] = useState({ x: 0, y: 0 });
  const collisionShiftRef = useRef(collisionShift);
  collisionShiftRef.current = collisionShift;

  useLayoutEffect(() => {
    if (!open) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    if (!rect.width && !rect.height) return;

    const padding = Math.max(0, collisionPadding);
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const currentShift = collisionShiftRef.current;
    const layoutWidth = node.offsetWidth || rect.width;
    const layoutHeight = node.offsetHeight || rect.height;
    const centerX = rect.left + rect.width / 2 - currentShift.x;
    const centerY = rect.top + rect.height / 2 - currentShift.y;
    const baseLeft = centerX - layoutWidth / 2;
    const baseRight = centerX + layoutWidth / 2;
    const baseTop = centerY - layoutHeight / 2;
    const baseBottom = centerY + layoutHeight / 2;
    let x = 0;
    let y = 0;
    if (baseLeft < padding) x = padding - baseLeft;
    else if (baseRight > viewportWidth - padding) {
      x = viewportWidth - padding - baseRight;
    }
    if (baseTop < padding) y = padding - baseTop;
    else if (baseBottom > viewportHeight - padding) {
      y = viewportHeight - padding - baseBottom;
    }
    setCollisionShift((current) =>
      current.x === x && current.y === y ? current : { x, y },
    );
  }, [align, collisionPadding, offset, open, side, size]);

  useEffect(() => {
    if (!open) return;
    ref.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById(triggerId)?.focus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (ref.current?.contains(target)) return;
      if (document.getElementById(triggerId)?.contains(target)) return;
      setOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open, setOpen, triggerId]);

  // 从触发器那一侧推出来：bottom 面板先在下方 4px，再升到原位
  const lift = side === "bottom" ? -4 : side === "top" ? 4 : 0;

  const classes = cn(
    // 窄屏不超出视口：宽度取 18rem 与「屏宽 − 1.5rem」的较小值
    "absolute z-40 w-max max-w-[min(18rem,calc(100vw-1.5rem))] focus-visible:outline-none",
    SIDE_CLASS[side],
    ALIGN_CLASS[`${side}:${align}`],
    className,
  );
  const offsetStyle =
    side === "top"
      ? { marginBottom: offset }
      : side === "bottom"
        ? { marginTop: offset }
        : side === "left"
          ? { marginRight: offset }
          : { marginLeft: offset };
  const collisionStyle = {
    translate: `${collisionShift.x}px ${collisionShift.y}px`,
  };
  const body = (
    <div
      data-star-motion=""
      data-star-popover-body=""
      className={cn(
        "relative rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] text-[var(--star-fg)] shadow-[var(--star-shadow-pop)]",
        size === "sm" ? "p-2 text-xs" : "p-3 text-sm",
      )}
    >
      <div
        data-star-scroll=""
        data-star-popover-scroll=""
        className="max-h-[min(24rem,calc(100dvh-2rem))] overflow-y-auto [scrollbar-gutter:stable]"
      >
        {children}
      </div>
      {arrow ? (
        <span
          aria-hidden="true"
          data-star-popover-arrow=""
          className={cn(
            "absolute size-2 rotate-45 border-[var(--star-border)] bg-[var(--star-surface)]",
            side === "top" && "bottom-[-5px] left-1/2 -translate-x-1/2 border-b border-r",
            side === "bottom" && "left-1/2 top-[-5px] -translate-x-1/2 border-l border-t",
            side === "left" && "right-[-5px] top-1/2 -translate-y-1/2 border-r border-t",
            side === "right" && "left-[-5px] top-1/2 -translate-y-1/2 border-b border-l",
          )}
        />
      ) : null}
    </div>
  );

  // 关动画时直接挂载 / 卸载，不进 AnimatePresence，避免多一帧的残留
  if (!animated) {
    if (!open) return null;
    return (
      <div
        ref={ref}
        id={contentId}
        role="dialog"
        tabIndex={-1}
        data-star-popover=""
        data-state="open"
        data-animated="false"
        style={{ ...offsetStyle, ...style, ...collisionStyle }}
        className={classes}
        {...props}
      >
        {body}
      </div>
    );
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={ref}
          key="content"
          id={contentId}
          role="dialog"
          tabIndex={-1}
          data-star-popover=""
          data-state={open ? "open" : "closed"}
          data-animated="true"
          style={{ ...offsetStyle, ...style, ...collisionStyle }}
          className={classes}
          /* 减弱动效时只留淡入淡出：状态变化仍然可读，但不做位移与缩放 */
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: lift }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
          exit={
            reduce
              ? { opacity: 0, transition: REDUCED_FADE }
              : // 退场不做反向位移；同时立刻断开指针事件，避免「已经在关还能点」的黏滞感
                { opacity: 0, scale: 0.99, pointerEvents: "none", transition: EASE_IN_FAST }
          }
          transition={reduce ? REDUCED_FADE : SPRING_POP}
          {...(props as HTMLMotionProps<"div">)}
        >
          {body}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/** 气泡关闭按钮属性 */
export type PopoverCloseProps = ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * 气泡关闭按钮
 * @param props 原生按钮属性
 * @returns 关闭按钮
 */
export function PopoverClose({ className, onClick, ...props }: PopoverCloseProps) {
  const { setOpen, triggerId } = usePopover();

  return (
    <button
      type="button"
      data-star-motion=""
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          setOpen(false);
          document.getElementById(triggerId)?.focus();
        }
      }}
      className={cn(
        "inline-flex h-8 items-center justify-center rounded-[var(--star-radius-sm)] px-2.5 text-sm",
        "text-[var(--star-fg-2)] transition-colors duration-[var(--star-duration)] ease-[var(--star-ease-standard)] hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
        className,
      )}
      {...props}
    />
  );
}
