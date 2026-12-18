import type { CSSProperties } from "react";

export const SIDE_CLASS = {
  top: "bottom-full",
  bottom: "top-full",
  left: "right-full",
  right: "left-full",
} as const;

export type PopoverSide = keyof typeof SIDE_CLASS;
export type PopoverAlign = "start" | "center" | "end";

/**
 * 对齐用 CSS `translate` 属性而不是 Tailwind 的 transform：
 * motion 只写 `transform`，两者互不覆盖，居中与碰撞回推可以叠加。
 */
export function alignmentStyle(
  side: PopoverSide,
  align: PopoverAlign,
  shift: { x: number; y: number },
): CSSProperties {
  const offset = `${shift.x}px ${shift.y}px`;
  const vertical = side === "top" || side === "bottom";

  if (vertical) {
    if (align === "start") return { left: 0, translate: offset };
    if (align === "end") return { right: 0, translate: offset };
    return { left: "50%", translate: `calc(-50% + ${shift.x}px) ${shift.y}px` };
  }

  if (align === "start") return { top: 0, translate: offset };
  if (align === "end") return { bottom: 0, translate: offset };
  return { top: "50%", translate: `${shift.x}px calc(-50% + ${shift.y}px)` };
}

/**
 * 缩放入场时以贴近触发器的那条边为原点，避免面板从中心「胀开」。
 * @param side 出现方向
 * @param align 对齐方式
 * @returns CSS transform-origin
 */
export function originFor(side: PopoverSide, align: PopoverAlign): string {
  const cross = align === "start" ? "left" : align === "end" ? "right" : "center";
  if (side === "top" || side === "bottom") {
    return `${cross} ${side === "bottom" ? "top" : "bottom"}`;
  }
  const along = align === "start" ? "top" : align === "end" ? "bottom" : "center";
  return `${side === "left" ? "right" : "left"} ${along}`;
}

