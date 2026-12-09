import { useEffect } from "react";

/**
 * 当前有多少个持有者要求锁 `body` 滚动。
 * 放在模块作用域而不是组件里：锁的是同一份 `body`，计数必须全局唯一。
 */
let lockCount = 0;
/** 第一个持有者加锁前的 `body.style.overflow` 原值 */
let originalOverflow = "";
/** 第一个持有者加锁前是否已经有内联样式，用来区分「原本是空串」与「原本没有这个属性」 */
let hadInlineOverflow = false;

/**
 * 锁 `body` 滚动，返回释放函数。
 *
 * 直接用 `body.style.overflow = "hidden"` 再还原，在「同时打开两个浮层」时会把页面永久锁死：
 * 第二个浮层记下的「原值」是第一个浮层写入的 `hidden`，它关闭时又把 `hidden` 还原回去。
 * 这里用引用计数：第一个持有者记下真实原值，最后一个释放时才还原。
 *
 * 释放函数可以重复调用，只有第一次生效，避免调用方在清理逻辑里重复释放把计数减成负数。
 * @returns 释放函数
 */
export function acquireBodyScrollLock(): () => void {
  if (typeof document === "undefined") return () => {};

  const body = document.body;
  if (lockCount === 0) {
    // 只在第一个持有者身上记录原值，后续持有者不覆盖
    originalOverflow = body.style.overflow;
    hadInlineOverflow = body.style.overflow !== "";
    body.style.overflow = "hidden";
  }
  lockCount += 1;

  let released = false;
  return () => {
    if (released) return;
    released = true;
    lockCount = Math.max(0, lockCount - 1);
    if (lockCount > 0) return;
    // 最后一个释放者才还原：原本没有内联样式就清空，不写回空串留下痕迹
    body.style.overflow = hadInlineOverflow ? originalOverflow : "";
  };
}

/**
 * 在 `active` 为真时锁 `body` 滚动，为假或卸载时释放。
 *
 * 全屏遮罩、图片灯箱这类「打开后不该滚页面」的浮层统一用它，
 * 不要各自写 `body.style.overflow`——那样两个浮层同时打开会把页面永久锁死。
 * @param active 是否需要锁滚动
 */
export function useBodyScrollLock(active: boolean): void {
  useEffect(() => {
    if (!active) return;
    return acquireBodyScrollLock();
  }, [active]);
}
