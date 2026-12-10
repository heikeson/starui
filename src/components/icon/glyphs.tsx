/**
 * @file 内部图标字形
 * @description 组件里高频复用的三个字形（关闭 / 勾选 / 箭头）只在这里写一次路径数据。
 * 尺寸、线宽、颜色仍由调用点决定：字形只负责 `viewBox`、描边属性与路径，
 * 因此各组件原先的 `className` 差异不受影响，渲染结果与合并前逐字节一致。
 * 对内不对外：本文件不进 `icon/index.ts`，避免把内部字形变成公开契约。
 * @created 2026-12-09 19:10
 * @updated 2026-12-09 19:10
 */
/** 字形通用属性 */
export interface GlyphProps {
  /** 尺寸与颜色类名，例如 `size-3.5 text-[var(--star-primary)]` */
  className?: string;
  /** 线宽，默认沿用各字形原本的取值 */
  strokeWidth?: number;
}

/** 关闭字形路径 */
const CLOSE_PATH = "m6 6 12 12M18 6 6 18";

/** 勾选字形路径 */
/** 对勾路径：CheckGlyph 与 Checkbox 的描线动画共用同一份数据，避免各写一遍 */
export const CHECK_PATH = "m5 12.5 4.5 4.5L19 7.5";

/** 左箭头字形路径 */
const CHEVRON_LEFT_PATH = "m14.5 6.5-5.5 5.5 5.5 5.5";

/** 右箭头字形路径 */
const CHEVRON_RIGHT_PATH = "m9.5 6.5 5.5 5.5-5.5 5.5";

/**
 * 关闭字形
 * 关闭按钮、清空按钮、灯箱关闭、失败提示共用；线宽落在 1.8–2.2 之间按场景微调。
 * @param props 尺寸类名与线宽
 * @returns 装饰性 SVG
 */
export function CloseGlyph({ className, strokeWidth = 1.8 }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      aria-hidden="true"
      className={className}
    >
      <path d={CLOSE_PATH} strokeLinecap="round" />
    </svg>
  );
}

/**
 * 勾选字形
 * 复选框、代码块复制反馈、下拉选中项共用同一路径；线宽按容器大小调。
 * @param props 尺寸类名与线宽
 * @returns 装饰性 SVG
 */
export function CheckGlyph({ className, strokeWidth = 2 }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      aria-hidden="true"
      className={className}
    >
      <path d={CHECK_PATH} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** 箭头方向 */
export type ChevronDirection = "left" | "right";

/** 箭头字形属性 */
export interface ChevronGlyphProps extends GlyphProps {
  /** 指向哪一侧 */
  direction: ChevronDirection;
}

/**
 * 箭头字形
 * 日历与日程视图的「上/下个月」用它；双箭头只是同一字形并排两份。
 * @param props 方向、尺寸类名与线宽
 * @returns 装饰性 SVG
 */
export function ChevronGlyph({ direction, className, strokeWidth = 1.8 }: ChevronGlyphProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      aria-hidden="true"
      className={className}
    >
      <path
        d={direction === "left" ? CHEVRON_LEFT_PATH : CHEVRON_RIGHT_PATH}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
