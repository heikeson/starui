import { useEffect, type RefObject } from "react";

/**
 * 软键盘适配的可视视口变量名与标记：
 * `--star-vvh` 是可视视口高度（键盘弹出后真正可见的区域），`--star-vvt` 是它的上偏移；
 * 全屏浮层容器用 `height: var(--star-vvh, 100dvh)` + `margin-top: var(--star-vvt, 0)`
 * 消费，键盘弹出时居中面板自动上移、贴底面板自动抬到键盘上方。
 */
const VAR_HEIGHT = "--star-vvh";
const VAR_OFFSET = "--star-vvt";

/**
 * 在 `active` 为真时跟踪 `window.visualViewport`，把可视视口高度与上偏移写入目标元素。
 *
 * 为什么不用 `100dvh` 兜底就够：`dvh` 只响应地址栏伸缩，键盘弹出时布局视口不变，
 * 固定定位的浮层容器仍按整屏布局，底部面板与固定 footer 会被压在键盘下面（iOS 尤甚）。
 * 浏览器无 `visualViewport`（桌面 / jsdom）或键盘未弹出（可视区盖满布局视口）时不写变量，
 * 元素保持 `var(--star-vvh, 100dvh)` 的回退值，行为与不挂此钩子完全一致。
 *
 * 变量写在传入元素上而不是 `:root`：多个浮层的开关互不污染，卸载即清理。
 * @param ref 目标元素引用（通常是浮层的全屏 `<dialog>` 容器）
 * @param active 是否需要跟踪（浮层展开时传 true，收起即停）
 */
export function useVisualViewportFit(ref: RefObject<HTMLElement | null>, active: boolean): void {
  useEffect(() => {
    if (!active) return;
    const element = ref.current;
    const viewport = typeof window === "undefined" ? undefined : window.visualViewport;
    if (!element || !viewport) return;

    const apply = () => {
      // 四舍五入到整像素，避免小数像素随滚动高频重写样式
      const height = Math.round(viewport.height);
      const offsetTop = Math.round(viewport.offsetTop);
      // 可视区盖满布局视口 = 键盘已收起，不写变量让回退值生效
      if (height >= window.innerHeight && offsetTop <= 0) {
        element.style.removeProperty(VAR_HEIGHT);
        element.style.removeProperty(VAR_OFFSET);
        return;
      }
      element.style.setProperty(VAR_HEIGHT, `${height}px`);
      element.style.setProperty(VAR_OFFSET, `${offsetTop}px`);
    };

    apply();
    viewport.addEventListener("resize", apply);
    viewport.addEventListener("scroll", apply);
    window.addEventListener("resize", apply);
    return () => {
      viewport.removeEventListener("resize", apply);
      viewport.removeEventListener("scroll", apply);
      window.removeEventListener("resize", apply);
      element.style.removeProperty(VAR_HEIGHT);
      element.style.removeProperty(VAR_OFFSET);
    };
  }, [ref, active]);
}
