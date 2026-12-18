"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "../../lib/cn";
import type {
  ChartDatum,
  ChartLegendPosition,
  ChartSeries,
  ChartVariant,
} from "./chart";

export const DEFAULT_COLORS = [
  "var(--star-primary)",
  "var(--star-info)",
  "var(--star-success)",
  "var(--star-warning)",
  "var(--star-danger)",
  "var(--star-fg-3)",
];

export const AXIS_TICK = { fill: "var(--star-fg-3)", fontSize: 11 };
export const AXIS_LINE = { stroke: "var(--star-border)" };
export const GRID_STROKE = "var(--star-border)";
export const TOOLTIP_STYLE: CSSProperties = {
  background: "var(--star-surface)",
  border: "1px solid var(--star-border)",
  borderRadius: "var(--star-radius-md)",
  boxShadow: "var(--star-shadow-pop)",
  color: "var(--star-fg)",
  fontSize: 12,
  padding: "8px 10px",
};

export interface LegendItem {
  id: string;
  label: string;
  color: string;
}

export function legendItems(
  data: ChartDatum[],
  series: ChartSeries[],
  xKey: string,
  variant: ChartVariant,
  colors: string[],
): LegendItem[] {
  if (variant === "pie") {
    return data.map((row, index) => ({
      id: `${xKey}-${index}`,
      label: String(row[xKey] ?? `分类 ${index + 1}`),
      color: colors[index % colors.length],
    }));
  }

  return series.map((item, index) => ({
    id: item.key,
    label: item.label ?? item.key,
    color: item.color ?? colors[index % colors.length],
  }));
}

export function ChartLegend({
  items,
  position,
}: {
  items: LegendItem[];
  position: ChartLegendPosition;
}) {
  return (
    <ul
      data-star-chart-legend=""
      data-position={position}
      className={cn(
        "flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2",
        position === "right" && "sm:max-w-44 sm:flex-col sm:items-start",
      )}
    >
      {items.map((item) => (
        <li key={item.id} className="flex min-w-0 items-center gap-1.5 text-star-xs text-[var(--star-fg-2)]">
          <span
            aria-hidden="true"
            className="size-2 shrink-0 rounded-full"
            style={{ backgroundColor: item.color }}
          />
          <span className="truncate">{item.label}</span>
        </li>
      ))}
    </ul>
  );
}

export function ChartPlaceholder({
  height,
  loading,
  empty,
}: {
  height: number | string;
  loading: boolean;
  empty?: ReactNode;
}) {
  return (
    <div
      className="grid place-items-center rounded-[var(--star-radius-md)] bg-[var(--star-surface-2)] px-6"
      style={{ height }}
    >
      {loading ? (
        <div className="flex h-full w-full max-w-md flex-col justify-center gap-2" aria-label="图表加载中">
          {[62, 84, 73, 91, 58].map((width, index) => (
            <div
              key={width}
              className="h-2 rounded-full bg-[var(--star-surface-3)]"
              style={{
                width: `${width}%`,
                marginLeft: `${index % 2 ? 12 : 0}%`,
              }}
            />
          ))}
        </div>
      ) : (
        <div className="text-center text-sm text-[var(--star-fg-3)]">{empty ?? "暂无图表数据"}</div>
      )}
    </div>
  );
}

