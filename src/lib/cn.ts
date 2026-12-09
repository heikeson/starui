import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * 字号令牌类名要单独登记到 font-size 族。
 * tailwind-merge 不认识 `--text-star-*` 这类自定义键，默认会把 `text-star-xs` 当成颜色，
 * 一旦同一元素还有 `text-[var(--star-fg-2)]`，后者的颜色族会把字号类判为冲突并丢掉。
 * 这里只登记三档字号键名；`text-star-primary` 这类颜色键仍走默认规则。
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["star-2xs", "star-xs", "star-base"] }],
    },
  },
});

/**
 * 合并类名：clsx 处理条件值，tailwind-merge 消解同族冲突（后者覆盖前者）。
 * @param inputs 任意类名输入
 * @returns 合并后的 className
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
