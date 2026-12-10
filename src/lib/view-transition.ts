/**
 * @file View Transition 仲裁
 * @description 主题揭幕与材质替换都可能调用 `document.startViewTransition`，
 * 但浏览器同一时间只允许一个根快照过渡。这里统一管理「后发接管、旧收尾不误删」
 * 与临时 DOM 钩子的清理，避免两套实现抢同一组 `::view-transition-*` 伪元素。
 * @created 2026-12-11
 * @updated 2026-12-11
 */

import { flushSync } from "react-dom";

/** 浏览器 View Transition 返回的最小结构 */
export interface ViewTransitionLike {
  /** 过渡结束；浏览器跳过动画时也会 resolve */
  finished: Promise<void>;
}

/** 浏览器 View Transition API 的最小类型；DOM lib 已有正式声明，这里只收窄返回结构 */
type ViewTransitionDocument = Document & {
  startViewTransition: (callback: () => void) => ViewTransitionLike;
};

/** 运行一次 View Transition 的参数 */
export interface RunViewTransitionOptions {
  /** 在新旧快照之间同步提交 DOM 与 React 状态 */
  apply: () => void;
  /** 过渡开始前写入的临时钩子；返回收尾函数 */
  prepare?: () => () => void;
  /** 过渡类别；供 Hook 区分材质切换与主题揭幕 */
  kind?: "theme" | "surface";
}

/** 当前活跃的过渡；只允许最后一个负责收尾 */
let running: {
  transition: ViewTransitionLike;
  cleanup?: () => void;
  kind?: "theme" | "surface";
} | null = null;
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) listener();
}

/**
 * 订阅 View Transition 活跃状态，供 React 的 useSyncExternalStore 使用。
 * @param listener 状态变化回调
 * @returns 取消订阅函数
 */
export function subscribeViewTransition(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/**
 * 读取当前是否有过渡在运行。
 * @param kind 可选类别；省略时任一过渡都算
 * @returns 有活跃过渡时为 true
 */
export function isViewTransitionRunning(kind?: "theme" | "surface"): boolean {
  return Boolean(running && (!kind || running.kind === kind));
}

/**
 * 丢弃当前过渡的临时状态。
 * 只在测试或整页宿主被替换时使用，不进入公开包入口。
 */
export function resetViewTransition(): void {
  running?.cleanup?.();
  running = null;
  emit();
}

/**
 * 判断当前环境是否支持 View Transition API。
 * @returns 支持时为 true
 */
export function supportsViewTransition(): boolean {
  if (typeof document === "undefined") return false;
  return typeof (document as Partial<ViewTransitionDocument>).startViewTransition === "function";
}

/**
 * 用 View Transition 包住一次同步更新。
 *
 * `apply` 必须同步写入新状态；React 更新会在 `flushSync` 内压进新快照。
 * 浏览器不支持 API 时直接执行 `apply`，不留下临时钩子。
 * 后发过渡会接管活跃状态，先前过渡的 `finally` 不会清理新过渡的属性。
 * @param options 更新回调与可选的临时钩子
 * @returns 本次是否启动了 View Transition
 */
export function runViewTransition({
  apply,
  prepare,
  kind,
}: RunViewTransitionOptions): boolean {
  if (!supportsViewTransition()) {
    apply();
    return false;
  }

  // 后发过渡先清掉上一次的临时钩子；被跳过的旧过渡不再重复清理新状态。
  running?.cleanup?.();
  running = null;
  const cleanup = prepare?.();
  const startViewTransition = (document as Partial<ViewTransitionDocument>)
    .startViewTransition;
  if (!startViewTransition) {
    cleanup?.();
    apply();
    return false;
  }

  let transition: ViewTransitionLike;
  try {
    transition = startViewTransition.call(document, () => {
      flushSync(apply);
    });
  } catch (error) {
    cleanup?.();
    apply();
    throw error;
  }

  running = { transition, cleanup, kind };
  emit();
  void transition.finished
    .catch(() => {})
    .finally(() => {
      if (running?.transition !== transition) return;
      running = null;
      cleanup?.();
      emit();
    });
  return true;
}
