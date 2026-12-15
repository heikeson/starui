import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

/** 时间轴节点语气 */
export type TimelineTone = "default" | "primary" | "success" | "warning" | "danger";

/** 时间轴节点 */
export interface TimelineItem {
  /** 稳定标识，缺省用索引 */
  id?: string;
  /** 节点标题 */
  title: ReactNode;
  /** 补充说明 */
  description?: ReactNode;
  /** 时间文案，放在左侧或右侧的时间列 */
  time?: ReactNode;
  /** 自定义节点图标，替代圆点 */
  icon?: ReactNode;
  /** 节点语气，默认 default */
  tone?: TimelineTone;
}

/** 时间轴属性 */
export interface TimelineProps
  extends Omit<HTMLAttributes<HTMLOListElement>, "children"> {
  /** 节点列表 */
  items: TimelineItem[];
  /** 时间列位置，默认 start（左侧） */
  timePosition?: "start" | "end";
  /** 尺寸：预设档位或任意 px 字号，默认 md */
  size?: "sm" | "md" | number;
  /** 末尾追加一条进行中的节点 */
  pending?: ReactNode;
  /** 反向排列，用于最新在前 */
  reverse?: boolean;
  /** 无障碍名称，默认「时间轴」 */
  label?: string;
  /**
   * 待办节点的呼吸动画是否播放，默认 true。
   * 传 false 时圆点保持静止；系统要求减弱动效时也会自动静止。
   */
  animated?: boolean;
}

const DOT_TONE: Record<TimelineTone, string> = {
  default: "border-[var(--star-border-strong)] bg-[var(--star-surface)] text-[var(--star-fg-3)]",
  primary: "border-[var(--star-primary)] bg-[var(--star-primary)] text-[var(--star-primary-fg)]",
  success: "border-[var(--star-success)] bg-[var(--star-success)] text-[var(--star-bg)]",
  warning: "border-[var(--star-warning)] bg-[var(--star-warning)] text-[var(--star-bg)]",
  danger: "border-[var(--star-danger)] bg-[var(--star-danger)] text-[var(--star-danger-fg)]",
};

const TIME_WIDTH: Record<"sm" | "md", string> = { sm: "3rem", md: "4.5rem" } as const;

/**
 * 时间轴
 * 时间列 + 轴线 + 内容三段式，时间列可放左或右；节点语气只影响圆点，
 * 文字仍走中性色。`pending` 在末尾追加一个呼吸圆点，表示仍在进行。
 * @param props 节点、时间列位置、尺寸与进行中状态
 * @returns 时间轴列表
 */
export function Timeline({
  items,
  timePosition = "start",
  size = "md",
  pending,
  reverse = false,
  label = "时间轴",
  animated = true,
  className,
  style,
  ...props
}: TimelineProps) {
  const list = reverse ? [...items].reverse() : items;
  const timeFirst = timePosition === "start";
  const preset = typeof size === "number" ? undefined : size;
  const timeWidth =
    typeof size === "number" ? `${Math.round(size * 3)}px` : preset ? TIME_WIDTH[preset] : TIME_WIDTH.md;

  return (
    <ol
      aria-label={label}
      data-star-timeline=""
      data-star-motion=""
      data-size={String(size)}
      data-time-position={timePosition}
      style={typeof size === "number" ? { fontSize: `${size}px`, ...style } : style}
      className={cn("flex w-full list-none flex-col", className)}
      {...props}
    >
      {list.map((item, index) => {
        const last = index === list.length - 1 && !pending;
        const hasIcon = Boolean(item.icon);
        return (
          <li
            key={item.id ?? index}
            data-star-timeline-item=""
            data-tone={item.tone ?? "default"}
            className={cn(
              "grid items-start gap-x-3",
              preset ? (preset === "sm" ? "text-xs" : "text-sm") : undefined,
            )}
            style={{
              gridTemplateColumns: timeFirst
                ? `${timeWidth} 1.25rem minmax(0, 1fr)`
                : `minmax(0, 1fr) 1.25rem ${timeWidth}`,
            }}
          >
            <time
              data-star-timeline-time=""
              className={cn(
                "pt-0.5 leading-5 text-[var(--star-fg-3)] tabular-nums",
                timeFirst ? "order-1 text-right" : "order-3 text-left",
                preset ? (preset === "sm" ? "text-star-2xs" : "text-star-xs") : undefined,
              )}
            >
              {item.time}
            </time>

            <span
              data-star-timeline-axis=""
              className="relative order-2 flex h-full self-stretch justify-center"
              aria-hidden="true"
            >
              {!last || pending ? (
                <span className="absolute bottom-0 top-5 w-px bg-[var(--star-border-strong)]" />
              ) : null}
              <span
                className={cn(
                  "relative z-10 mt-1 grid place-items-center rounded-[var(--star-radius-full)] border-2",
                  hasIcon ? "size-5" : "size-2.5",
                  DOT_TONE[item.tone ?? "default"],
                )}
              >
                {item.icon ? (
                  <span className="grid place-items-center [&>svg]:size-3">{item.icon}</span>
                ) : null}
              </span>
            </span>

            <div
              data-star-timeline-content=""
              className={cn(
                "order-3 min-w-0",
                timeFirst ? "col-start-3" : "col-start-1 row-start-1",
                !last || pending ? "pb-5" : "pb-0",
              )}
            >
              <p className="leading-5 text-[var(--star-fg)]">{item.title}</p>
              {item.description ? (
                <p
                  className={cn(
                    "mt-0.5 leading-relaxed text-[var(--star-fg-2)]",
                    preset ? (preset === "sm" ? "text-star-xs" : "text-xs") : undefined,
                  )}
                >
                  {item.description}
                </p>
              ) : null}
            </div>
          </li>
        );
      })}

      {pending ? (
        <li
          data-star-timeline-item=""
          data-star-timeline-pending=""
          className="grid items-start gap-x-3"
          style={{
            gridTemplateColumns: timeFirst
              ? `${timeWidth} 1.25rem minmax(0, 1fr)`
              : `minmax(0, 1fr) 1.25rem ${timeWidth}`,
          }}
        >
          <span
            data-star-timeline-axis=""
            className="relative col-start-2 flex justify-center"
            aria-hidden="true"
          >
            <span className="absolute -top-5 h-6 w-px bg-[var(--star-border-strong)]" />
            <span
              data-star-motion=""
              data-star-timeline-dot=""
              data-animated={String(animated)}
              className="mt-1 size-2.5 rounded-[var(--star-radius-full)] bg-[var(--star-primary)]/60"
            />
          </span>
          <p
            data-star-timeline-content=""
            className={cn(
              "min-w-0 text-xs text-[var(--star-fg-3)]",
              timeFirst ? "col-start-3" : "col-start-1 row-start-1",
            )}
          >
            {pending}
          </p>
        </li>
      ) : null}
    </ol>
  );
}
