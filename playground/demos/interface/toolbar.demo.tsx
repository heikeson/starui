import { Badge, Button, Icon, Input, Toolbar } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 工具栏：横向滚动、换行与纵向操作列。 */
export function ToolbarDemo() {
  const { t } = useI18n();
  const navItems = [
    t("概览", "Overview"),
    t("活动", "Activity"),
    t("成员", "Members"),
    t("账单", "Billing"),
    t("日志", "Logs"),
    t("设置", "Settings"),
  ];
  return (
    <div className="flex w-full flex-col gap-4">
      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold">{t("表格操作条", "Table action bar")}</h3>
            <p className="mt-1 text-[11px] text-[var(--star-fg-3)]">
              {t(
                "空间不足时横向滚动，焦点仍可逐个到达。",
                "Scrolls horizontally when space is tight, and every item remains reachable by focus.",
              )}
            </p>
          </div>
          <Badge variant="primary">surface</Badge>
        </div>
        <Toolbar variant="surface" label={t("表格操作", "Table actions")}>
          <Button size="sm">{t("新增", "Add")}</Button>
          <Button size="sm" variant="outline">{t("导入", "Import")}</Button>
          <Button size="sm" variant="outline">{t("导出", "Export")}</Button>
          <span aria-hidden="true" className="h-5 w-px shrink-0 bg-[var(--star-border)]" />
          <Input
            size="sm"
            placeholder={t("搜索记录", "Search records")}
            aria-label={t("搜索记录", "Search records")}
            className="w-40"
          />
          <span aria-hidden="true" className="h-5 w-px shrink-0 bg-[var(--star-border)]" />
          <Button size="sm" variant="ghost">{t("批量编辑", "Bulk edit")}</Button>
          <Button size="sm" variant="ghost">{t("归档", "Archive")}</Button>
          <div className="ml-auto flex shrink-0 items-center gap-2 pl-2">
            <Badge variant="neutral">{t("12 条", "12 items")}</Badge>
            <Button size="icon" aria-label={t("刷新", "Refresh")}>
              <Icon size={14}>
                <path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5" />
              </Icon>
            </Button>
          </div>
        </Toolbar>
      </section>

      <div className="pg-demo-grid">
        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold">{t("窄容器滚动", "Narrow container scroll")}</h3>
            <span className="font-mono text-[10px] text-[var(--star-fg-3)]">scrollable</span>
          </div>
          <div className="max-w-[17rem] rounded-[var(--star-radius-md)] border border-dashed border-[var(--star-border-strong)] p-1">
            <Toolbar variant="soft" size="sm" label={t("窄容器工具栏", "Narrow container toolbar")}>
              {navItems.map((item) => (
                <Button key={item} size="sm" variant="ghost" className="shrink-0">
                  {item}
                </Button>
              ))}
            </Toolbar>
          </div>
        </section>

        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold">{t("纵向操作", "Vertical actions")}</h3>
            <span className="font-mono text-[10px] text-[var(--star-fg-3)]">vertical</span>
          </div>
          <Toolbar orientation="vertical" variant="surface" label={t("纵向操作", "Vertical actions")} className="w-36">
            <Button size="sm" variant="ghost">{t("重命名", "Rename")}</Button>
            <Button size="sm" variant="ghost">{t("移动", "Move")}</Button>
            <Button size="sm" variant="ghost">{t("分享", "Share")}</Button>
            <span aria-hidden="true" className="my-1 h-px w-full bg-[var(--star-border)]" />
            <Button size="sm" variant="ghost" className="text-[var(--star-danger)]">
              {t("删除", "Delete")}
            </Button>
          </Toolbar>
        </section>
      </div>

      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold">{t("换行模式", "Wrap mode")}</h3>
          <span className="font-mono text-[10px] text-[var(--star-fg-3)]">wrap</span>
        </div>
        <Toolbar wrap variant="soft" size="sm" label={t("换行工具栏", "Wrapping toolbar")}>
          {Array.from({ length: 10 }, (_, index) => (
            <Button key={index} size="sm" variant="outline">
              {t(`操作 ${index + 1}`, `Action ${index + 1}`)}
            </Button>
          ))}
        </Toolbar>
      </section>
    </div>
  );
}
