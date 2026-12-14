import { useState } from "react";
import { Button, Steps } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 步骤条：可点击推进、出错态与纵向版式。 */
export function StepsDemo() {
  const { t } = useI18n();
  const items = [
    { title: t("填写信息", "Enter details"), description: t("域名与仓库地址", "Domain and repository URL") },
    { title: t("校验配置", "Validate config"), description: t("连通性与权限", "Connectivity and permissions") },
    { title: t("首次构建", "First build"), description: t("约 40 秒", "About 40s") },
    { title: t("上线", "Go live"), description: t("切换流量", "Switch traffic") },
  ];
  const [current, setCurrent] = useState(1);
  const [failed, setFailed] = useState(false);

  return (
    <div className="flex w-full max-w-4xl flex-col gap-5">
      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
              Horizontal
            </p>
            <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">
              {t("部署流程", "Deployment flow")}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              type="default"
              htmlType="button"
              disabled={current === 0}
              onClick={() => setCurrent((value) => Math.max(0, value - 1))}
            >
              {t("上一步", "Previous")}
            </Button>
            <Button
              size="sm"
              type="primary"
              htmlType="button"
              disabled={current === items.length - 1}
              onClick={() => setCurrent((value) => Math.min(items.length - 1, value + 1))}
            >
              {t("下一步", "Next")}
            </Button>
            <Button
              size="sm"
              type="dashed"
              htmlType="button"
              onClick={() => setFailed((value) => !value)}
            >
              {failed ? t("恢复进行中", "Resume in progress") : t("模拟出错", "Simulate error")}
            </Button>
          </div>
        </div>
        <Steps
          className="mt-6"
          items={items}
          current={current}
          status={failed ? "error" : "process"}
          clickable
          onChange={setCurrent}
        />
      </section>

      <div className="pg-demo-grid">
        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Vertical
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">
            {t("带说明的纵向步骤", "Vertical steps with descriptions")}
          </h3>
          <Steps
            className="mt-5"
            direction="vertical"
            items={[
              { title: t("解析 Markdown", "Parse Markdown"), description: t("识别 frontmatter 与自定义容器", "Detect frontmatter and custom containers") },
              { title: t("生成静态页面", "Generate static pages"), description: t("增量构建命中 82%", "Incremental build cache hit 82%") },
              { title: t("上传 CDN", "Upload to CDN"), description: t("并发 6，失败重试 2 次", "Concurrency 6, 2 retries on failure") },
              { title: t("刷新缓存", "Purge cache"), description: t("等待边缘节点同步完成", "Wait for edge nodes to sync") },
            ]}
            current={2}
          />
        </section>

        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Sizes
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">
            {t("小号与错误态", "Small size and error state")}
          </h3>
          <Steps
            className="mt-5"
            size="sm"
            direction="vertical"
            items={[
              { title: t("读取配置", "Read config") },
              { title: t("写入数据库", "Write database") },
              { title: t("通知订阅者", "Notify subscribers") },
            ]}
            current={1}
            status="error"
          />
        </section>
      </div>
    </div>
  );
}
