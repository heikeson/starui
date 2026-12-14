import { Button, EmptyState } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 空状态：默认虚线圆 + 自定义图标，配合一个主操作。 */
export function EmptyStateDemo() {
  const { t } = useI18n();
  return (
    <div className="flex flex-col gap-4">
      <EmptyState
        title={t("还没有部署记录", "No deployments yet")}
        description={t(
          "连上仓库后，每次推送都会自动出现在这里。",
          "Once you connect a repository, every push will appear here automatically.",
        )}
        action={<Button size="sm">{t("连接仓库", "Connect repository")}</Button>}
      />
      <EmptyState
        compact
        title={t("没有匹配项", "No matches")}
        description={t("换个关键词试试。", "Try a different keyword.")}
      />
      <EmptyState
        variant="inline"
        title={t("行内空态", "Inline empty state")}
        description={t("适合表格或列表内部。", "Suited for use inside tables or lists.")}
      />
      <EmptyState
        variant="card"
        size="sm"
        title={t("卡片空态", "Card empty state")}
        description={t("带实线边框与卡片阴影。", "With a solid border and card shadow.")}
        action={
          <Button size="sm" type="default">
            {t("新建", "New")}
          </Button>
        }
      />
    </div>
  );
}
