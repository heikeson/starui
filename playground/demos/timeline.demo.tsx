import { Timeline } from "@heikeson/starui";

const RELEASE_ITEMS = [
  {
    id: "a",
    time: "09:10",
    title: "打标签 v0.5.0",
    description: "从 main 切出 release 分支，锁定依赖版本。",
    tone: "success" as const,
  },
  {
    id: "b",
    time: "09:26",
    title: "构建与类型检查",
    description: "85 个测试文件 / 400 用例全部通过。",
    tone: "primary" as const,
  },
  {
    id: "c",
    time: "09:41",
    title: "预览环境回归",
    description: "1440 / 1024 / 768 / 320 四档宽度零横向溢出。",
  },
  {
    id: "d",
    time: "10:02",
    title: "灰度 10%",
    description: "观察 30 分钟，错误率与 P95 均无异常。",
    tone: "warning" as const,
  },
];

/** 时间轴：时间列在左 / 在右、语气节点与进行中状态。 */
export function TimelineDemo() {
  return (
    <div className="grid w-full max-w-4xl gap-4 md:grid-cols-2">
      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
          Time start
        </p>
        <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">发布记录</h3>
        <Timeline
          className="mt-5"
          items={RELEASE_ITEMS}
          pending="等待 CDN 全量生效…"
        />
      </section>

      <div className="flex flex-col gap-4">
        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Time end
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">值班交接</h3>
          <Timeline
            className="mt-5"
            size="sm"
            timePosition="end"
            items={[
              { time: "周一", title: "接手告警面板", description: "关注夜间构建队列。" },
              { time: "周三", title: "清理死信任务", description: "共 12 条，均已重放。" },
              { time: "周五", title: "交接给下一班", tone: "primary" },
            ]}
          />
        </section>

        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Reverse
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">最新在前 · 出错节点</h3>
          <Timeline
            className="mt-5"
            size="sm"
            reverse
            items={[
              { time: "10:12", title: "回滚成功", tone: "success" },
              { time: "10:08", title: "健康检查失败", description: "3 个实例连续 2 次超时。", tone: "danger" },
              { time: "10:04", title: "开始灰度", tone: "primary" },
            ]}
            pending="继续观察 15 分钟"
          />
        </section>
      </div>
    </div>
  );
}
