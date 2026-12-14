import { Timeline } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 时间轴：时间列在左 / 在右、语气节点与进行中状态。 */
export function TimelineDemo() {
  const { t } = useI18n();
  const releaseItems = [
    {
      id: "a",
      time: "09:10",
      title: t("打标签 v0.5.0", "Tag v0.5.0"),
      description: t("从 main 切出 release 分支，锁定依赖版本。", "Cut a release branch from main and pin dependency versions."),
      tone: "success" as const,
    },
    {
      id: "b",
      time: "09:26",
      title: t("构建与类型检查", "Build and type check"),
      description: t("85 个测试文件 / 400 用例全部通过。", "All 85 test files / 400 cases passed."),
      tone: "primary" as const,
    },
    {
      id: "c",
      time: "09:41",
      title: t("预览环境回归", "Preview regression"),
      description: t(
        "1440 / 1024 / 768 / 320 四档宽度零横向溢出。",
        "Zero horizontal overflow at 1440 / 1024 / 768 / 320 widths.",
      ),
    },
    {
      id: "d",
      time: "10:02",
      title: t("灰度 10%", "Canary 10%"),
      description: t("观察 30 分钟，错误率与 P95 均无异常。", "Watched for 30 minutes; error rate and P95 stayed normal."),
      tone: "warning" as const,
    },
  ];

  return (
    <div className="pg-demo-grid w-full max-w-4xl">
      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
          Time start
        </p>
        <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">
          {t("发布记录", "Release log")}
        </h3>
        <Timeline
          className="mt-5"
          items={releaseItems}
          pending={t("等待 CDN 全量生效…", "Waiting for the CDN to take full effect…")}
        />
      </section>

      <div className="flex flex-col gap-4">
        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Time end
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">
            {t("值班交接", "On-call handover")}
          </h3>
          <Timeline
            className="mt-5"
            size="sm"
            timePosition="end"
            items={[
              {
                time: t("周一", "Mon"),
                title: t("接手告警面板", "Take over the alert dashboard"),
                description: t("关注夜间构建队列。", "Watch the overnight build queue."),
              },
              {
                time: t("周三", "Wed"),
                title: t("清理死信任务", "Clean up dead-letter jobs"),
                description: t("共 12 条，均已重放。", "12 in total, all replayed."),
              },
              {
                time: t("周五", "Fri"),
                title: t("交接给下一班", "Hand over to the next shift"),
                tone: "primary",
              },
            ]}
          />
        </section>

        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Reverse
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">
            {t("最新在前 · 出错节点", "Newest first · failing step")}
          </h3>
          <Timeline
            className="mt-5"
            size="sm"
            reverse
            items={[
              { time: "10:12", title: t("回滚成功", "Rollback succeeded"), tone: "success" },
              {
                time: "10:08",
                title: t("健康检查失败", "Health check failed"),
                description: t("3 个实例连续 2 次超时。", "3 instances timed out twice in a row."),
                tone: "danger",
              },
              { time: "10:04", title: t("开始灰度", "Canary started"), tone: "primary" },
            ]}
            pending={t("继续观察 15 分钟", "Keep watching for 15 minutes")}
          />
        </section>
      </div>
    </div>
  );
}
