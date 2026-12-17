"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { dragDelta, shouldCloseOnDrag, type DragPoint, type DragSide } from "../lib/drag";
import { DURATION } from "../lib/motion";

/** 拖拽收起参数 */
export interface UseDragDismissOptions {
  /** 面板方向 */
  side: DragSide;
  /** 是否启用 */
  enabled: boolean;
  /** 距离阈值（px），默认 96 */
  threshold?: number;
  /** 关闭回调 */
  onDismiss: () => void;
}

/** 拖拽收起返回值 */
export interface DragDismissState {
  /** 当前位移（关闭方向为正） */
  offset: number;
  /** 是否正在拖拽 */
  dragging: boolean;
  /** 本轮打开后是否发生过拖拽；松手后保持为真，用来压住入场动画的重播 */
  dragged: boolean;
  /** 三个指针事件处理器，挂到手柄 / 边缘拖拽带上 */
  handlers: {
    onPointerDown: (event: ReactPointerEvent<HTMLElement>) => void;
    onPointerMove: (event: ReactPointerEvent<HTMLElement>) => void;
    onPointerUp: () => void;
    onPointerCancel: () => void;
  };
  /** 消费「拖拽已把元素移出视口」的标志：为真时直接关闭，不要播退场 */
  consumeSkipExit: () => boolean;
  /** 复位位移与拖拽态 */
  reset: () => void;
}

/**
 * 拖拽收起：把「按下 → 移动 → 松手」与阈值判断收成一个 hook，抽屉与弹层共用。
 * 超过阈值时先顺着方向把面板继续移出，再回调关闭，并留下 skipExit 标志——
 * 这样组件可以直接 close()，不会出现「先弹回原位再滑出去」的假动作。
 * @param options 方向、开关、阈值与关闭回调
 * @returns 位移、拖拽态与事件处理器
 */
export function useDragDismiss({
  side,
  enabled,
  threshold = 96,
  onDismiss,
}: UseDragDismissOptions): DragDismissState {
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [dragged, setDragged] = useState(false);
  const startRef = useRef<DragPoint | null>(null);
  const metricRef = useRef({ delta: 0, time: 0, velocity: 0 });
  const skipExitRef = useRef(false);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    [],
  );

  function onPointerDown(event: ReactPointerEvent<HTMLElement>) {
    if (!enabled) return;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    startRef.current = { x: event.clientX, y: event.clientY };
    metricRef.current = { delta: 0, time: event.timeStamp, velocity: 0 };
    setDragged(true);
    setDragging(true);
    setOffset(0);
  }

  function onPointerMove(event: ReactPointerEvent<HTMLElement>) {
    const start = startRef.current;
    if (!start) return;
    const delta = Math.max(0, dragDelta(side, start, { x: event.clientX, y: event.clientY }));
    const previous = metricRef.current;
    const elapsed = Math.max(1, event.timeStamp - previous.time);
    metricRef.current = {
      delta,
      time: event.timeStamp,
      velocity: (delta - previous.delta) / elapsed,
    };
    setOffset(delta);
  }

  function onPointerUp() {
    if (!startRef.current) return;
    startRef.current = null;
    setDragging(false);

    if (shouldCloseOnDrag(offset, metricRef.current.velocity, threshold)) {
      setOffset(Math.max(offset, 360));
      // 句柄要留痕：120ms 内宿主被卸载时要能取消，否则回调会落到已卸载的组件上
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        skipExitRef.current = true;
        onDismiss();
        setOffset(0);
      }, DURATION.fast);
      return;
    }

    setOffset(0);
  }

  // 这两个函数会被组件的 effect 依赖：引用必须稳定，否则 effect 每次渲染都重跑，
  // 拖拽中的 offset 会被 reset 清掉，表现为「拖一下就回弹/抖」。
  const consumeSkipExit = useCallback((): boolean => {
    const skipped = skipExitRef.current;
    skipExitRef.current = false;
    return skipped;
  }, []);

  const reset = useCallback(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    startRef.current = null;
    setDragged(false);
    setDragging(false);
    setOffset(0);
  }, []);

  return {
    offset,
    dragging,
    dragged,
    handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp },
    consumeSkipExit,
    reset,
  };
}
