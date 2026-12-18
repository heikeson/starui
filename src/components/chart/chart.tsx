"use client";

import {
  forwardRef,
  useId,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from "react";
import {
  Area,
  AreaChart as RechartsAreaChart,
  Bar,
  BarChart as RechartsBarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart as RechartsLineChart,
  Pie,
  PieChart as RechartsPieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart as RechartsRadarChart,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
  type CurveType,
} from "recharts";
import { useReducedMotion } from "motion/react";
import { cn } from "../../lib/cn";

/** 图表数据行 */
export type ChartDatum = Record<string, string | number | null | undefined>;

/** 图例数值 */
export type ChartValue = string | number | ReadonlyArray<string | number>;

/** 图表形态 */
export type ChartVariant = "line" | "bar" | "area" | "pie" | "radar";

/** 图例位置 */
export type ChartLegendPosition = "top" | "bottom" | "right";

/** 折线与面积曲线的插值方式 */
export type ChartCurve = CurveType;

/** 刻度格式化函数 */
export type ChartTickFormatter = (value: string | number, index: number) => string;

/** 提示框数值格式化函数 */
export type ChartValueFormatter = (value: ChartValue, name: string) => ReactNode;

/** 数据系列 */
export interface ChartSeries {
  /** 数据行中的字段名 */
  key: string;
  /** 图例展示名，默认使用 key */
  label?: string;
  /** 系列颜色，默认按内置令牌色轮取色 */
  color?: string;
  /** 堆叠分组；同组系列会相加 */
  stackId?: string;
}

/** 图表属性 */
export interface ChartProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** 数据行 */
  data: ChartDatum[];
  /** 数据系列；pie 只取第一个系列作为数值 */
  series: ChartSeries[];
  /** 图表形态，默认 line */
  variant?: ChartVariant;
  /** 类目字段，默认 name */
  xKey?: string;
  /** 图表高度，数字按像素处理，默认 300 */
  height?: number | string;
  /** 标题槽位 */
  title?: ReactNode;
  /** 标题下方说明 */
  description?: ReactNode;
  /** 是否显示图例，默认 true */
  legend?: boolean;
  /** 图例位置，默认 bottom */
  legendPosition?: ChartLegendPosition;
  /** 自定义色轮，按顺序覆盖系列与饼图扇区 */
  colors?: string[];
  /** 是否显示网格，默认 true */
  grid?: boolean;
  /** 是否显示提示框，默认 true */
  tooltip?: boolean;
  /** 是否显示 X 轴，默认 true */
  xAxis?: boolean;
  /** 是否显示 Y 轴，默认 true */
  yAxis?: boolean;
  /** 系列是否堆叠，适用于面积 / 柱状，默认 false */
  stacked?: boolean;
  /** 折线 / 面积曲线类型，默认 monotone */
  curve?: ChartCurve;
  /** 折线 / 面积是否显示数据点，默认 false */
  dot?: boolean;
  /** 面积填充不透明度，默认 0.22 */
  areaOpacity?: number;
  /** 柱体圆角，默认 6 */
  barRadius?: number;
  /** 柱状图是否横向排列，仅 bar 生效，默认 false */
  horizontal?: boolean;
  /** 饼图是否使用环形，仅 pie 生效，默认 false */
  donut?: boolean;
  /** 环形内半径，仅 donut 生效，默认 56 */
  innerRadius?: number;
  /** X 轴刻度格式化 */
  xTickFormatter?: ChartTickFormatter;
  /** Y 轴刻度格式化 */
  yTickFormatter?: ChartTickFormatter;
  /** 提示框数值格式化 */
  valueFormatter?: ChartValueFormatter;
  /** 数据为空时的内容 */
  empty?: ReactNode;
  /** 加载态占位 */
  loading?: boolean;
  /** 是否播放入场与布局动画，默认 true */
  animate?: boolean;
  /** 无障碍名称；未填时取字符串标题 */
  ariaLabel?: string;
}

import {
  AXIS_LINE,
  AXIS_TICK,
  ChartLegend,
  ChartPlaceholder,
  DEFAULT_COLORS,
  GRID_STROKE,
  legendItems,
  TOOLTIP_STYLE,
} from "./chart-parts";

export { AreaChart, BarChart, LineChart, PieChart, RadarChart } from "./chart-variants";
export type {
  AreaChartProps,
  BarChartProps,
  LineChartProps,
  PieChartProps,
  RadarChartProps,
} from "./chart-variants";

/**
 * 图表
 * Recharts 负责坐标、比例尺与 tooltip；外层统一令牌、标题、图例、空态与加载态。
 * 折线、面积、柱状、饼环与雷达共用一套数据 / 系列 API，降低切换图表形态的成本。
 * @param props 数据、系列、图表形态与视觉选项
 * @returns 图表容器
 */
export const Chart = forwardRef<HTMLDivElement, ChartProps>(function Chart(
  {
    className,
    data,
    series,
    variant = "line",
    xKey = "name",
    height = 300,
    title,
    description,
    legend = true,
    legendPosition = "bottom",
    colors = DEFAULT_COLORS,
    grid = true,
    tooltip = true,
    xAxis = true,
    yAxis = true,
    stacked = false,
    curve = "monotone",
    dot = false,
    areaOpacity = 0.22,
    barRadius = 6,
    horizontal = false,
    donut = false,
    innerRadius = 56,
    xTickFormatter,
    yTickFormatter,
    valueFormatter,
    empty,
    loading = false,
    animate = true,
    ariaLabel,
    style,
    children,
    ...props
  },
  ref,
) {
  const reduce = useReducedMotion();
  const gradientId = useId().replace(/:/g, "");
  const resolvedColors = colors.length ? colors : DEFAULT_COLORS;
  const resolvedSeries = series.map((item, index) => ({
    ...item,
    color: item.color ?? resolvedColors[index % resolvedColors.length],
  }));
  const items = legendItems(data, resolvedSeries, xKey, variant, resolvedColors);
  const showPlaceholder = loading || data.length === 0;
  const moved = animate && !reduce;
  const horizontalBar = horizontal && variant === "bar";
  const label =
    ariaLabel ?? (typeof title === "string" ? title : typeof children === "string" ? children : "图表");

  const tooltipNode = tooltip ? (
    <RechartsTooltip
      cursor={{ fill: "var(--star-primary-soft)", stroke: "var(--star-border)" }}
      contentStyle={TOOLTIP_STYLE}
      itemStyle={{ color: "var(--star-fg)" }}
      labelStyle={{ color: "var(--star-fg-2)", marginBottom: 4 }}
      formatter={
        valueFormatter
          ? (value, name) => valueFormatter(value as ChartValue, String(name ?? ""))
          : undefined
      }
    />
  ) : null;

  const axes = (
    <>
      {grid ? (
        <CartesianGrid
          stroke={GRID_STROKE}
          strokeDasharray="4 4"
          strokeOpacity={0.55}
          vertical={horizontalBar}
          horizontal={!horizontalBar}
        />
      ) : null}
      {xAxis ? (
        <XAxis
          dataKey={horizontalBar ? undefined : xKey}
          type={horizontalBar ? "number" : "category"}
          tickLine={false}
          axisLine={AXIS_LINE}
          tick={AXIS_TICK}
          tickMargin={8}
          minTickGap={12}
          tickFormatter={xTickFormatter}
        />
      ) : null}
      {yAxis ? (
        <YAxis
          dataKey={horizontalBar ? xKey : undefined}
          type={horizontalBar ? "category" : "number"}
          width={horizontalBar ? 72 : 44}
          tickLine={false}
          axisLine={false}
          tick={AXIS_TICK}
          tickMargin={8}
          tickFormatter={yTickFormatter}
        />
      ) : null}
    </>
  );

  let chartNode: ReactNode;

  if (variant === "pie") {
    const valueKey = resolvedSeries[0]?.key ?? "value";
    chartNode = (
      <RechartsPieChart margin={{ top: 8, right: 8, bottom: 8, left: 8 }}>
        <Pie
          data={data}
          dataKey={valueKey}
          nameKey={xKey}
          innerRadius={donut ? innerRadius : 0}
          outerRadius="72%"
          paddingAngle={donut ? 3 : 1}
          stroke="var(--star-surface)"
          strokeWidth={2}
          isAnimationActive={moved}
        >
          {data.map((row, index) => (
            <Cell
              key={`${String(row[xKey])}-${index}`}
              fill={resolvedColors[index % resolvedColors.length]}
            />
          ))}
        </Pie>
        {tooltipNode}
      </RechartsPieChart>
    );
  } else if (variant === "radar") {
    chartNode = (
      <RechartsRadarChart data={data} margin={{ top: 16, right: 24, bottom: 8, left: 24 }}>
        {grid ? <PolarGrid stroke={GRID_STROKE} strokeOpacity={0.6} /> : null}
        <PolarAngleAxis dataKey={xKey} tick={AXIS_TICK} />
        <PolarRadiusAxis tick={AXIS_TICK} axisLine={false} tickCount={4} />
        {resolvedSeries.map((item) => (
          <Radar
            key={item.key}
            dataKey={item.key}
            name={item.label ?? item.key}
            stroke={item.color}
            fill={item.color}
            fillOpacity={areaOpacity}
            strokeWidth={2}
            isAnimationActive={moved}
          />
        ))}
        {tooltipNode}
      </RechartsRadarChart>
    );
  } else if (variant === "bar") {
    chartNode = (
      <RechartsBarChart
        data={data}
        layout={horizontal ? "vertical" : "horizontal"}
        margin={{ top: 8, right: 16, bottom: 4, left: 0 }}
        barCategoryGap="28%"
        barGap={4}
      >
        {axes}
        {resolvedSeries.map((item) => (
          <Bar
            key={item.key}
            dataKey={item.key}
            name={item.label ?? item.key}
            fill={item.color}
            radius={
              horizontal
                ? [0, barRadius, barRadius, 0]
                : [barRadius, barRadius, 0, 0]
            }
            stackId={stacked ? item.stackId ?? "stack" : item.stackId}
            isAnimationActive={moved}
          />
        ))}
        {tooltipNode}
      </RechartsBarChart>
    );
  } else if (variant === "area") {
    chartNode = (
      <RechartsAreaChart data={data} margin={{ top: 8, right: 16, bottom: 4, left: 0 }}>
        <defs>
          {resolvedSeries.map((item, index) => (
            <linearGradient
              key={item.key}
              id={`${gradientId}-area-${index}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor={item.color} stopOpacity={0.85} />
              <stop offset="100%" stopColor={item.color} stopOpacity={0.08} />
            </linearGradient>
          ))}
        </defs>
        {axes}
        {resolvedSeries.map((item, index) => (
          <Area
            key={item.key}
            dataKey={item.key}
            name={item.label ?? item.key}
            type={curve}
            stroke={item.color}
            strokeWidth={2}
            fill={`url(#${gradientId}-area-${index})`}
            fillOpacity={1}
            stackId={stacked ? item.stackId ?? "stack" : item.stackId}
            dot={dot}
            activeDot={{ r: 4, stroke: "var(--star-surface)", strokeWidth: 2 }}
            isAnimationActive={moved}
          />
        ))}
        {tooltipNode}
      </RechartsAreaChart>
    );
  } else {
    chartNode = (
      <RechartsLineChart data={data} margin={{ top: 8, right: 16, bottom: 4, left: 0 }}>
        {axes}
        {resolvedSeries.map((item) => (
          <Line
            key={item.key}
            dataKey={item.key}
            name={item.label ?? item.key}
            type={curve}
            stroke={item.color}
            strokeWidth={2}
            dot={dot}
            activeDot={{ r: 4, stroke: "var(--star-surface)", strokeWidth: 2 }}
            isAnimationActive={moved}
          />
        ))}
        {tooltipNode}
      </RechartsLineChart>
    );
  }

  const legendNode =
    legend && items.length ? <ChartLegend items={items} position={legendPosition} /> : null;

  return (
    <div
      ref={ref}
      data-star-chart=""
      data-variant={variant}
      data-loading={String(loading)}
      role="img"
      aria-label={label}
      aria-busy={loading || undefined}
      className={cn(
        "flex min-w-0 flex-col gap-4 rounded-[var(--star-radius-lg)] border border-[var(--star-border)]",
        "bg-[var(--star-surface)] p-4 text-[var(--star-fg)] shadow-[var(--star-shadow-card)] sm:p-5",
        className,
      )}
      style={style}
      {...props}
    >
      {title || description ? (
        <header className="flex min-w-0 flex-col gap-1">
          {title ? <h3 className="text-sm font-semibold">{title}</h3> : null}
          {description ? (
            <p className="text-star-xs leading-relaxed text-[var(--star-fg-3)]">{description}</p>
          ) : null}
        </header>
      ) : null}

      <div
        className={cn(
          "flex min-w-0 gap-3",
          legendPosition === "right" ? "flex-col sm:flex-row sm:items-start" : "flex-col",
        )}
      >
        {legendPosition === "top" && legendNode ? (
          <div className="shrink-0">{legendNode}</div>
        ) : null}

        <div
          className={cn(
            "w-full min-w-0",
            legendPosition === "right" && "sm:flex-1",
          )}
          style={{ height }}
        >
          {showPlaceholder ? (
            <ChartPlaceholder height="100%" loading={loading} empty={empty} />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              {chartNode as ReactElement}
            </ResponsiveContainer>
          )}
        </div>

        {legendPosition === "right" && legendNode ? (
          <div className="shrink-0">{legendNode}</div>
        ) : null}
        {legendPosition === "bottom" && legendNode ? (
          <div className="shrink-0">{legendNode}</div>
        ) : null}
      </div>

      {children}
    </div>
  );
});
