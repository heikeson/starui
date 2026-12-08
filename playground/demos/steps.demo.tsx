import { useState } from "react";
import { Button, Steps } from "@heikeson/starui";

const ITEMS = [
  { title: "填写信息", description: "域名与仓库地址" },
  { title: "校验配置", description: "连通性与权限" },
  { title: "首次构建", description: "约 40 秒" },
  { title: "上线", description: "切换流量" },
];

/** 步骤条：可点击推进、出错态与纵向版式。 */
export function StepsDemo() {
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
            <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">部署流程</h3>
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              type="default"
              htmlType="button"
              disabled={current === 0}
              onClick={() => setCurrent((value) => Math.max(0, value - 1))}
            >
              上一步
            </Button>
            <Button
              size="sm"
              type="primary"
              htmlType="button"
              disabled={current === ITEMS.length - 1}
              onClick={() => setCurrent((value) => Math.min(ITEMS.length - 1, value + 1))}
            >
              下一步
            </Button>
            <Button
              size="sm"
              type="dashed"
              htmlType="button"
              onClick={() => setFailed((value) => !value)}
            >
              {failed ? "恢复进行中" : "模拟出错"}
            </Button>
          </div>
        </div>
        <Steps
          className="mt-6"
          items={ITEMS}
          current={current}
          status={failed ? "error" : "process"}
          clickable
          onChange={setCurrent}
        />
      </section>

      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_18rem]">
        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Vertical
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">带说明的纵向步骤</h3>
          <Steps
            className="mt-5"
            direction="vertical"
            items={[
              { title: "解析 Markdown", description: "识别 frontmatter 与自定义容器" },
              { title: "生成静态页面", description: "增量构建命中 82%" },
              { title: "上传 CDN", description: "并发 6，失败重试 2 次" },
              { title: "刷新缓存", description: "等待边缘节点同步完成" },
            ]}
            current={2}
          />
        </section>

        <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Sizes
          </p>
          <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">小号与错误态</h3>
          <Steps
            className="mt-5"
            size="sm"
            direction="vertical"
            items={[
              { title: "读取配置" },
              { title: "写入数据库" },
              { title: "通知订阅者" },
            ]}
            current={1}
            status="error"
          />
        </section>
      </div>
    </div>
  );
}
