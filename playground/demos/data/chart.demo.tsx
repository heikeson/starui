import {
  AreaChart,
  BarChart,
  Grid,
  LineChart,
  PieChart,
  RadarChart,
  type ChartDatum,
} from "@heikeson/starui";

const WEEKLY: ChartDatum[] = [
  { day: "周一", visits: 820, signups: 156 },
  { day: "周二", visits: 1130, signups: 208 },
  { day: "周三", visits: 980, signups: 184 },
  { day: "周四", visits: 1420, signups: 262 },
  { day: "周五", visits: 1680, signups: 318 },
  { day: "周六", visits: 1260, signups: 231 },
  { day: "周日", visits: 1510, signups: 287 },
];

const MONTHLY: ChartDatum[] = [
  { month: "7月", revenue: 42, cost: 26 },
  { month: "8月", revenue: 48, cost: 29 },
  { month: "9月", revenue: 51, cost: 31 },
  { month: "10月", revenue: 57, cost: 34 },
  { month: "11月", revenue: 64, cost: 37 },
  { month: "12月", revenue: 72, cost: 41 },
];

const CHANNELS: ChartDatum[] = [
  { channel: "自然搜索", share: 38 },
  { channel: "内容社区", share: 27 },
  { channel: "邮件召回", share: 19 },
  { channel: "付费投放", share: 16 },
];

const TEAM: ChartDatum[] = [
  { skill: "交付", frontend: 88, backend: 76 },
  { skill: "质量", frontend: 92, backend: 84 },
  { skill: "性能", frontend: 86, backend: 91 },
  { skill: "协作", frontend: 94, backend: 82 },
  { skill: "创新", frontend: 79, backend: 72 },
];

const TASKS: ChartDatum[] = [
  { team: "设计", done: 18 },
  { team: "前端", done: 31 },
  { team: "后端", done: 26 },
  { team: "测试", done: 15 },
];

/** 图表族：折线、面积、柱状、饼环与雷达共用一套系列 API。 */
export function ChartDemo() {
  return (
    <Grid minColumnWidth="22rem" gap="1rem" className="w-full">
      <LineChart
        data={WEEKLY}
        series={[
          { key: "visits", label: "访问" },
          { key: "signups", label: "注册" },
        ]}
        xKey="day"
        title="本周访问与注册"
        description="折线图 · 双系列 · 数据点提示"
        height={220}
        dot
        valueFormatter={(value) => Number(value).toLocaleString("zh-CN")}
      />

      <AreaChart
        data={MONTHLY}
        series={[
          { key: "revenue", label: "收入" },
          { key: "cost", label: "成本" },
        ]}
        xKey="month"
        title="收入与成本"
        description="面积图 · 渐变填充 · 万元"
        height={220}
        valueFormatter={(value) => `¥${value} 万`}
      />

      <BarChart
        data={TASKS}
        series={[{ key: "done", label: "已完成任务" }]}
        xKey="team"
        title="各团队本周完成量"
        description="柱状图 · 单系列 · 圆角柱体"
        height={220}
        barRadius={8}
      />

      <BarChart
        data={TASKS}
        series={[{ key: "done", label: "已完成任务" }]}
        xKey="team"
        title="横向柱状图"
        description="横向布局 · 适合较长的类目名"
        height={220}
        horizontal
        legend={false}
      />

      <PieChart
        data={CHANNELS}
        series={[{ key: "share", label: "占比" }]}
        xKey="channel"
        title="流量来源"
        description="环形图 · 分类图例 · 百分比提示"
        height={220}
        donut
        innerRadius={52}
        valueFormatter={(value) => `${value}%`}
      />

      <RadarChart
        data={TEAM}
        series={[
          { key: "frontend", label: "前端组" },
          { key: "backend", label: "后端组" },
        ]}
        xKey="skill"
        title="团队能力画像"
        description="雷达图 · 多维对比 · 令牌色轮"
        height={220}
        legendPosition="right"
      />
    </Grid>
  );
}
