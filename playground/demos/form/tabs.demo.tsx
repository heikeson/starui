import { Tabs, TabsContent, TabsList, TabsTrigger } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 标签页：选中指示条滑动切换，方向键同样可用；面板用 hidden 保留状态。 */
export function TabsDemo() {
  const { t } = useI18n();
  return (
    <div className="flex flex-col gap-6">
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">{t("概览", "Overview")}</TabsTrigger>
          <TabsTrigger value="activity">{t("活动", "Activity")}</TabsTrigger>
          <TabsTrigger value="settings">{t("设置", "Settings")}</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="rounded-[var(--star-radius-sm)] bg-[var(--star-surface-2)] p-3">
          <dl className="pg-demo-grid-sm text-sm">
            <div>
              <dt className="text-xs text-[var(--star-fg-3)]">{t("组件", "Components")}</dt>
              <dd className="font-medium tabular-nums">14</dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--star-fg-3)]">{t("测试", "Tests")}</dt>
              <dd className="font-medium tabular-nums">5</dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--star-fg-3)]">{t("令牌", "Tokens")}</dt>
              <dd className="font-medium tabular-nums">--star-*</dd>
            </div>
          </dl>
        </TabsContent>

        <TabsContent value="activity" className="text-sm leading-relaxed text-[var(--star-fg-2)]">
          {t(
            "面板未选中时只是 hidden，不会卸载，输入内容与滚动位置都能保留。",
            "Unselected panels are only hidden, not unmounted, so input and scroll position are preserved.",
          )}
        </TabsContent>

        <TabsContent value="settings" className="text-sm leading-relaxed text-[var(--star-fg-2)]">
          {t("用 ", "Use ")}
          <code className="rounded bg-[var(--star-surface-2)] px-1">value</code> +{" "}
          <code className="rounded bg-[var(--star-surface-2)] px-1">onValueChange</code>
          {t(" 即可切到受控模式。", " to switch to controlled mode.")}
        </TabsContent>
      </Tabs>

      <div className="flex flex-col gap-2">
        <p className="text-xs text-[var(--star-fg-3)]">
          {t(
            "多标签：窄屏（320）下占满宽度并横向滚动，滚动条为 4px 细条",
            "Many tabs: fills width and scrolls horizontally on narrow screens (320), with a 4px thin scrollbar",
          )}
        </p>
        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">{t("全部", "All")}</TabsTrigger>
            <TabsTrigger value="draft">{t("草稿", "Drafts")}</TabsTrigger>
            <TabsTrigger value="review">{t("待审核", "In review")}</TabsTrigger>
            <TabsTrigger value="published">{t("已发布", "Published")}</TabsTrigger>
            <TabsTrigger value="archived">{t("已归档", "Archived")}</TabsTrigger>
          </TabsList>
          <TabsContent value="all" className="text-sm text-[var(--star-fg-2)]">
            {t("共 128 条", "128 items in total")}
          </TabsContent>
          <TabsContent value="draft" className="text-sm text-[var(--star-fg-2)]">
            {t("草稿 12 条", "12 drafts")}
          </TabsContent>
          <TabsContent value="review" className="text-sm text-[var(--star-fg-2)]">
            {t("待审核 5 条", "5 in review")}
          </TabsContent>
          <TabsContent value="published" className="text-sm text-[var(--star-fg-2)]">
            {t("已发布 108 条", "108 published")}
          </TabsContent>
          <TabsContent value="archived" className="text-sm text-[var(--star-fg-2)]">
            {t("已归档 3 条", "3 archived")}
          </TabsContent>
        </Tabs>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-xs text-[var(--star-fg-3)]">
          <code className="rounded bg-[var(--star-surface-2)] px-1">animated=&#123;false&#125;</code>
          {t("：不渲染指示条，选中项直接换底色", ": no indicator is rendered; the selected item just changes background")}
        </p>
        <Tabs defaultValue="day" animated={false}>
          <TabsList>
            <TabsTrigger value="day">{t("日", "Day")}</TabsTrigger>
            <TabsTrigger value="week">{t("周", "Week")}</TabsTrigger>
            <TabsTrigger value="month">{t("月", "Month")}</TabsTrigger>
          </TabsList>
          <TabsContent value="day" className="text-sm text-[var(--star-fg-2)]">
            {t("按日统计", "Daily stats")}
          </TabsContent>
          <TabsContent value="week" className="text-sm text-[var(--star-fg-2)]">
            {t("按周统计", "Weekly stats")}
          </TabsContent>
          <TabsContent value="month" className="text-sm text-[var(--star-fg-2)]">
            {t("按月统计", "Monthly stats")}
          </TabsContent>
        </Tabs>
      </div>

      <div className="pg-demo-grid">
        <Tabs defaultValue="a" variant="line" size="sm">
          <TabsList>
            <TabsTrigger value="a">line</TabsTrigger>
            <TabsTrigger value="b">{t("小号", "Small")}</TabsTrigger>
          </TabsList>
          <TabsContent value="a" className="text-xs text-[var(--star-fg-2)]">{t("line 外观", "line look")}</TabsContent>
          <TabsContent value="b" className="text-xs text-[var(--star-fg-2)]">size=sm</TabsContent>
        </Tabs>
        <Tabs defaultValue="a" variant="card" size="lg">
          <TabsList>
            <TabsTrigger value="a">card</TabsTrigger>
            <TabsTrigger value="b">{t("大号", "Large")}</TabsTrigger>
          </TabsList>
          <TabsContent value="a" className="text-xs text-[var(--star-fg-2)]">{t("card 外观", "card look")}</TabsContent>
          <TabsContent value="b" className="text-xs text-[var(--star-fg-2)]">size=lg</TabsContent>
        </Tabs>
        <Tabs defaultValue="a" orientation="vertical">
          <TabsList>
            <TabsTrigger value="a">{t("纵向", "Vertical")}</TabsTrigger>
            <TabsTrigger value="b">{t("导航", "Navigation")}</TabsTrigger>
          </TabsList>
          <TabsContent value="a" className="text-xs text-[var(--star-fg-2)]">orientation=vertical</TabsContent>
          <TabsContent value="b" className="text-xs text-[var(--star-fg-2)]">
            {t("方向键上下切换", "Arrow keys switch up and down")}
          </TabsContent>
        </Tabs>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-xs text-[var(--star-fg-3)]">
          {t(
            "纵向 Tabs 限高后，标签栏与面板各自内部滚动",
            "With vertical Tabs height-limited, the tab list and panels scroll independently",
          )}
        </p>
        <Tabs defaultValue="tab-1" orientation="vertical" className="h-40">
          <TabsList className="w-28">
            {Array.from({ length: 8 }, (_, index) => (
              <TabsTrigger key={index} value={`tab-${index + 1}`}>
                {t(`标签 ${index + 1}`, `Tab ${index + 1}`)}
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsContent value="tab-1" className="text-xs leading-relaxed text-[var(--star-fg-2)]">
            {t(
              "面板内容也会在自身区域内滚动。纵向标签栏使用 4px 细滚动条，方向键仍可切换。",
              "Panel content also scrolls within its own area. The vertical tab list uses a 4px thin scrollbar and arrow keys still switch tabs.",
            )}
          </TabsContent>
          {Array.from({ length: 7 }, (_, index) => (
            <TabsContent
              key={index}
              value={`tab-${index + 2}`}
              className="text-xs leading-relaxed text-[var(--star-fg-2)]"
            >
              {t(
                `第 ${index + 2} 个面板。内容超过高度时在面板内部滚动，不会撑开外层布局。`,
                `Panel ${index + 2}. Content scrolls inside the panel when it exceeds the height, without stretching the outer layout.`,
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}
