"use client";

import { forwardRef, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Button, type ButtonProps } from "../button";
import { Tooltip } from "../tooltip";

/** 图标按钮尺寸：30 / 38 / 44，移动端命中区由外层内边距补足 */
export type IconButtonSize = "sm" | "md" | "lg";

/** 图标按钮外形 */
export type IconButtonShape = "square" | "circle";

/** 图标按钮属性 */
export interface IconButtonProps
  extends Omit<
    ButtonProps,
    "children" | "size" | "icon" | "block" | "fullWidth" | "radius"
  > {
  /** 图标内容，建议传单个 svg */
  icon: ReactNode;
  /** 无障碍名称；同时作为默认提示文案 */
  label: string;
  /** 尺寸，默认 md；传数字按 px 宽高自定义 */
  size?: IconButtonSize | number;
  /** 外形：圆角方形 / 正圆，默认 square */
  shape?: IconButtonShape;
  /** 悬停提示；传 false 关闭，传内容替换默认的 label */
  tooltip?: ReactNode | false;
  /** 提示出现方向，默认 top */
  tooltipSide?: "top" | "bottom" | "left" | "right";
  /** 右上角角标：数字或短文本（如未读数）；传 0 / 空不渲染 */
  badge?: ReactNode;
}

const BOX: Record<IconButtonSize, number> = { sm: 30, md: 38, lg: 44 };
const TEXT_SIZE: Record<IconButtonSize, string> = {
  sm: "text-star-base",
  md: "text-sm",
  lg: "text-base",
};

/**
 * 图标按钮
 * 只放图标的按钮必须有可读名称：`label` 同时写进 `aria-label` 和默认提示，
 * 避免出现只有图标的裸按钮。尺寸用内联宽高覆盖，图标随字号等比缩放。
 * @param props 图标、名称、尺寸与外形
 * @returns 图标按钮，带可选提示
 */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButton(
    {
      icon,
      label,
      size = "md",
      shape = "square",
      tooltip,
      tooltipSide = "top",
      badge,
      className,
      style,
      type = "default",
      disabled,
      ...props
    },
    ref,
  ) {
    const presetSize = typeof size === "number" ? "md" : size;
    const box = typeof size === "number" ? size : BOX[presetSize];
    const button = (
      <Button
        ref={ref}
        type={type}
        data-star-icon-button=""
        size="icon"
        aria-label={label}
        disabled={disabled}
        className={cn("relative shrink-0 p-0", TEXT_SIZE[presetSize], className)}
        style={{
          width: box,
          height: box,
          borderRadius:
            shape === "circle" ? "var(--star-radius-full)" : "var(--star-radius-sm)",
          ...style,
        }}
        {...props}
      >
        <span
          aria-hidden="true"
          className="grid place-items-center leading-none [&>svg]:size-[1.15em]"
        >
          {icon}
        </span>
      </Button>
    );

    // 角标移出按钮本体：材质包会给按钮加 overflow:hidden / 层叠上下文（玻璃层），
    // 放在按钮内的角标会被裁切或被玻璃层盖住；外层相对容器承载它，按钮外观零改动
    const content = badge ? (
      <span className="relative inline-flex shrink-0">
        {button}
        <span
          aria-hidden="true"
          className="absolute -right-1 -top-1 z-10 grid min-w-4 place-items-center rounded-full bg-[var(--star-danger)] px-1 text-star-2xs font-medium leading-4 text-[var(--star-danger-fg)]"
        >
          {badge}
        </span>
      </span>
    ) : (
      button
    );

    if (tooltip === false) return content;
    return (
      <Tooltip content={tooltip ?? label} side={tooltipSide}>
        {content}
      </Tooltip>
    );
  },
);
