"use client";

/**
 * @file 锚定面板定位
 * @description 触发器上方 / 下方的浮层定位：先同步量一次，再等一帧再量一次（portal 刚挂载时面板内容还没撑开），
 * 之后用 rAF 合并 resize / scroll 的重测，并跳过面板内部滚动。
 * 日期、时间、日期时间、下拉四个弹层共用这一套测量；彼此的业务差异收敛为命名参数：
 * 宽度策略、间隙、自然高度兜底、翻转阈值、可用高度下限与高度上限策略。
 * @created 2026-12-09 19:05
 * @updated 2026-12-09 19:05
 */
import { useLayoutEffect, useState, type RefObject } from "react";
import { clamp } from "../lib/math";

/** 视口尺寸 */
export interface PanelViewport {
  /** 视口宽度（px） */
  width: number;
  /** 视口高度（px） */
  height: number;
}

/** 面板定位结果 */
export interface PanelPosition {
  /** 面板左边缘（px） */
  left: number;
  /** 面板上边缘（px）；用底边锚定时省略 */
  top?: number;
  /** 面板下边缘（px）；只有靠上且用底边锚定时给出 */
  bottom?: number;
  /** 面板宽度（px） */
  width: number;
  /** 面板最大高度（px）；空间足够且按内容策略时可省略 */
  maxHeight?: number;
}

/** 锚定面板参数 */
export interface UseAnchoredPanelOptions {
  /** 面板是否打开；关闭时清空定位，下次打开先隐藏再落位 */
  open: boolean;
  /** 触发器元素 */
  triggerRef: RefObject<HTMLElement | null>;
  /** 面板元素；用于读取自然高度与跳过面板内部滚动 */
  panelRef: RefObject<HTMLElement | null>;
  /** 面板宽度：固定值，或按触发器 / 视口计算；最终会被夹到视口内 */
  width: number | ((context: { trigger: DOMRect; viewport: PanelViewport }) => number);
  /** 与视口边缘的最小距离（px），默认 12 */
  edge?: number;
  /** 触发器与面板之间的间隙（px），默认 4 */
  gap?: number;
  /** 首选方向，默认 auto：下方不够放下内容且上方更宽裕时上翻 */
  placement?: "top" | "bottom" | "auto";
  /** 面板未渲染时的自然高度兜底（px），默认 320 */
  naturalHeight?: number;
  /** 面板高度上限（px）；选择器用它把长列表压到 320 以内 */
  maxHeightCap?: number;
  /** 翻转阈值：可用高度小于它时优先上翻；传 content 表示按内容高度判断，默认 360 */
  flipThreshold?: number | "content";
  /** 可用高度下限（px），默认 120；日历类面板会按自身最小可用尺寸调高 */
  minUsableHeight?: number;
  /**
   * 高度上限策略：
   * - `content`：只在空间不足时给出 maxHeight，避免放得下时外层多一条滚动条（默认）
   * - `cap`：恒定给出上限，供内容会随过滤变化的下拉面板使用
   */
  maxHeightMode?: "content" | "cap";
  /** 靠上放置时的锚定方式：top 计算上边缘（默认），bottom 直接贴触发器上边 */
  anchor?: "top" | "bottom";
  /** 窄屏断点：视口窄于它时改用铺满视口的面板 */
  narrowBreakpoint?: number;
}

/**
 * 计算并跟踪锚定面板的位置
 * @param options 开关、元素引用与几何参数
 * @returns 面板定位；未测量完成时为空
 */
export function useAnchoredPanel({
  open,
  triggerRef,
  panelRef,
  width,
  edge = 12,
  gap = 4,
  placement = "auto",
  naturalHeight = 320,
  maxHeightCap,
  flipThreshold = 360,
  minUsableHeight = 120,
  maxHeightMode = "content",
  anchor = "top",
  narrowBreakpoint,
}: UseAnchoredPanelOptions): PanelPosition | undefined {
  const [position, setPosition] = useState<PanelPosition>();

  useLayoutEffect(() => {
    if (!open) {
      setPosition(undefined);
      return;
    }

    let frame = 0;

    function place() {
      const viewport = { width: window.innerWidth, height: window.innerHeight };

      // 窄屏直接用近全屏面板：日历与时间列挤在触发器下方没有可读空间
      if (narrowBreakpoint && viewport.width < narrowBreakpoint) {
        setPosition({
          left: edge,
          top: edge,
          width: viewport.width - edge * 2,
          maxHeight: viewport.height - edge * 2,
        });
        return;
      }

      const trigger = triggerRef.current?.getBoundingClientRect();
      if (!trigger) return;

      const panelWidth = Math.min(
        typeof width === "number" ? width : width({ trigger, viewport }),
        viewport.width - edge * 2,
      );
      const natural = panelRef.current?.scrollHeight ?? naturalHeight;
      const contentHeight = maxHeightCap ? Math.min(natural, maxHeightCap) : natural;
      const below = viewport.height - trigger.bottom - gap - edge;
      const above = trigger.top - gap - edge;
      const threshold =
        flipThreshold === "content" ? contentHeight : Math.min(contentHeight, flipThreshold);
      const preferAbove =
        placement === "top" || (placement === "auto" && below < threshold && above > below);
      const side = preferAbove ? above : below;
      const available = Math.max(minUsableHeight, side);
      const height = Math.min(contentHeight, available);
      const left = clamp(trigger.left, edge, viewport.width - panelWidth - edge);

      // cap：下拉面板的选项会随搜索变化，高度上限恒定给出，避免打开时面板跟着跳
      const maxHeight =
        maxHeightMode === "cap"
          ? Math.max(minUsableHeight, Math.min(side, maxHeightCap ?? available))
          : contentHeight > available
            ? available
            : undefined;

      if (anchor === "bottom" && preferAbove) {
        setPosition({
          left,
          width: panelWidth,
          maxHeight,
          bottom: viewport.height - trigger.top + gap,
        });
        return;
      }

      const top = preferAbove
        ? trigger.top - gap - height
        : Math.min(trigger.bottom + gap, viewport.height - edge - height);
      setPosition({ left, top: Math.max(edge, top), width: panelWidth, maxHeight });
    }

    function queuePlace() {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        place();
      });
    }

    function handleScroll(event: Event) {
      // 面板自己的滚动不改变锚点，跳过以免每帧重测
      if (event.target instanceof Node && panelRef.current?.contains(event.target)) return;
      queuePlace();
    }

    place();
    // portal 首帧时面板内容尚未撑开，等一帧再量一次拿到真实高度
    const initialFrame = window.requestAnimationFrame(place);
    window.addEventListener("resize", queuePlace);
    window.addEventListener("scroll", handleScroll, true);
    return () => {
      window.cancelAnimationFrame(initialFrame);
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", queuePlace);
      window.removeEventListener("scroll", handleScroll, true);
    };
  }, [
    open,
    triggerRef,
    panelRef,
    width,
    edge,
    gap,
    placement,
    naturalHeight,
    maxHeightCap,
    flipThreshold,
    minUsableHeight,
    maxHeightMode,
    anchor,
    narrowBreakpoint,
  ]);

  return position;
}
