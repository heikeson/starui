import {
  AreaChart,
  BarChart,
  Grid,
  LineChart,
  PieChart,
  RadarChart,
  type ChartDatum,
} from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 图表族：折线、面积、柱状、饼环与雷达共用一套系列 API。 */
export function ChartDemo() {
  const { t } = useI18n();
  const weekly: ChartDatum[] = [
    { day: t("周一", "Mon"), visits: 820, signups: 156 },
    { day: t("周二", "Tue"), visits: 1130, signups: 208 },
    { day: t("周三", "Wed"), visits: 980, signups: 184 },
    { day: t("周四", "Thu"), visits: 1420, signups: 262 },
    { day: t("周五", "Fri"), visits: 1680, signups: 318 },
    { day: t("周六", "Sat"), visits: 1260, signups: 231 },
    { day: t("周日", "Sun"), visits: 1510, signups: 287 },
  ];

  const monthly: ChartDatum[] = [
    { month: t("7月", "Jul"), revenue: 42, cost: 26 },
    { month: t("8月", "Aug"), revenue: 48, cost: 29 },
    { month: t("9月", "Sep"), revenue: 51, cost: 31 },
    { month: t("10月", "Oct"), revenue: 57, cost: 34 },
    { month: t("11月", "Nov"), revenue: 64, cost: 37 },
    { month: t("12月", "Dec"), revenue: 72, cost: 41 },
  ];

  const channels: ChartDatum[] = [
    { channel: t("自然搜索", "Organic search"), share: 38 },
    { channel: t("内容社区", "Content community"), share: 27 },
    { channel: t("邮件召回", "Email recall"), share: 19 },
    { channel: t("付费投放", "Paid ads"), share: 16 },
  ];

  const team: ChartDatum[] = [
    { skill: t("交付", "Delivery"), frontend: 88, backend: 76 },
    { skill: t("质量", "Quality"), frontend: 92, backend: 84 },
    { skill: t("性能", "Performance"), frontend: 86, backend: 91 },
    { skill: t("协作", "Collaboration"), frontend: 94, backend: 82 },
    { skill: t("创新", "Innovation"), frontend: 79, backend: 72 },
  ];

  const tasks: ChartDatum[] = [
    { team: t("设计", "Design"), done: 18 },
    { team: t("前端", "Frontend"), done: 31 },
    { team: t("后端", "Backend"), done: 26 },
    { team: t("测试", "QA"), done: 15 },
  ];

  return (
    <Grid minColumnWidth="22rem" gap="1rem" className="w-full">
      <LineChart
        data={weekly}
        series={[
          { key: "visits", label: t("访问", "Visits") },
          { key: "signups", label: t("注册", "Signups") },
        ]}
        xKey="day"
        title={t("本周访问与注册", "Visits and signups this week")}
        description={t("折线图 · 双系列 · 数据点提示", "Line chart · two series · data point tooltips")}
        height={220}
        dot
        valueFormatter={(value) => Number(value).toLocaleString("zh-CN")}
      />

      <AreaChart
        data={monthly}
        series={[
          { key: "revenue", label: t("收入", "Revenue") },
          { key: "cost", label: t("成本", "Cost") },
        ]}
        xKey="month"
        title={t("收入与成本", "Revenue and cost")}
        description={t("面积图 · 渐变填充 · 万元", "Area chart · gradient fill · CNY 10k units")}
        height={220}
        valueFormatter={(value) => t(`¥${value} 万`, `¥${value}k`)}
      />

      <BarChart
        data={tasks}
        series={[{ key: "done", label: t("已完成任务", "Tasks done") }]}
        xKey="team"
        title={t("各团队本周完成量", "Tasks completed per team this week")}
        description={t("柱状图 · 单系列 · 圆角柱体", "Bar chart · single series · rounded bars")}
        height={220}
        barRadius={8}
      />

      <BarChart
        data={tasks}
        series={[{ key: "done", label: t("已完成任务", "Tasks done") }]}
        xKey="team"
        title={t("横向柱状图", "Horizontal bar chart")}
        description={t("横向布局 · 适合较长的类目名", "Horizontal layout · great for long category names")}
        height={220}
        horizontal
        legend={false}
      />

      <PieChart
        data={channels}
        series={[{ key: "share", label: t("占比", "Share") }]}
        xKey="channel"
        title={t("流量来源", "Traffic sources")}
        description={t("环形图 · 分类图例 · 百分比提示", "Donut chart · category legend · percentage tooltips")}
        height={220}
        donut
        innerRadius={52}
        valueFormatter={(value) => `${value}%`}
      />

      <RadarChart
        data={team}
        series={[
          { key: "frontend", label: t("前端组", "Frontend team") },
          { key: "backend", label: t("后端组", "Backend team") },
        ]}
        xKey="skill"
        title={t("团队能力画像", "Team capability profile")}
        description={t("雷达图 · 多维对比 · 令牌色轮", "Radar chart · multi-axis comparison · token color wheel")}
        height={220}
        legendPosition="right"
      />
    </Grid>
  );
}
