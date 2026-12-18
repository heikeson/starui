"use client";

import { forwardRef } from "react";
import { Chart, type ChartProps } from "./chart";

/** 折线图属性 */
export type LineChartProps = Omit<ChartProps, "variant">;

/**
 * 折线图
 * @param props 图表数据与视觉选项
 * @returns 折线图容器
 */
export const LineChart = forwardRef<HTMLDivElement, LineChartProps>(function LineChart(props, ref) {
  return <Chart ref={ref} {...props} variant="line" />;
});

/** 面积图属性 */
export type AreaChartProps = Omit<ChartProps, "variant">;

/**
 * 面积图
 * @param props 图表数据与视觉选项
 * @returns 面积图容器
 */
export const AreaChart = forwardRef<HTMLDivElement, AreaChartProps>(function AreaChart(props, ref) {
  return <Chart ref={ref} {...props} variant="area" />;
});

/** 柱状图属性 */
export type BarChartProps = Omit<ChartProps, "variant">;

/**
 * 柱状图
 * @param props 图表数据与视觉选项
 * @returns 柱状图容器
 */
export const BarChart = forwardRef<HTMLDivElement, BarChartProps>(function BarChart(props, ref) {
  return <Chart ref={ref} {...props} variant="bar" />;
});

/** 饼图属性 */
export type PieChartProps = Omit<ChartProps, "variant">;

/**
 * 饼图
 * @param props 图表数据与视觉选项
 * @returns 饼图容器
 */
export const PieChart = forwardRef<HTMLDivElement, PieChartProps>(function PieChart(props, ref) {
  return <Chart ref={ref} {...props} variant="pie" />;
});

/** 雷达图属性 */
export type RadarChartProps = Omit<ChartProps, "variant">;

/**
 * 雷达图
 * @param props 图表数据与视觉选项
 * @returns 雷达图容器
 */
export const RadarChart = forwardRef<HTMLDivElement, RadarChartProps>(function RadarChart(props, ref) {
  return <Chart ref={ref} {...props} variant="radar" />;
});
