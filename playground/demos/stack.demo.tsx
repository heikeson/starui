import { Button, Stack } from "@heikeson/starui";

function Token({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-[var(--star-radius-sm)] bg-[var(--star-surface-2)] px-2 py-1 font-mono text-[10px] text-[var(--star-fg-3)]">
      {children}
    </span>
  );
}

/** 堆叠布局：方向、间距、对齐、分布与语义元素。 */
export function StackDemo() {
  return (
    <div className="grid w-full gap-4 lg:grid-cols-2">
      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold">纵向堆叠</h3>
          <Token>direction=&quot;column&quot;</Token>
        </div>
        <Stack gap="sm">
          {["收件箱", "待办事项", "已归档"].map((item, index) => (
            <div
              key={item}
              className="flex items-center justify-between gap-3 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface-2)] px-3 py-2.5 text-xs"
            >
              <span className="font-medium">{item}</span>
              <span className="tabular-nums text-[var(--star-fg-3)]">{index + 3}</span>
            </div>
          ))}
        </Stack>
        <div className="mt-4 flex flex-wrap gap-1.5">
          <Token>gap=sm</Token>
          <Token>align=stretch</Token>
        </div>
      </section>

      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold">横向工具行</h3>
          <Token>justify=&quot;between&quot;</Token>
        </div>
        <Stack direction="row" gap="sm" align="center" justify="between" wrap>
          <Stack direction="row" gap="xs" align="center">
            <Button size="sm">保存</Button>
            <Button size="sm" variant="outline">预览</Button>
          </Stack>
          <Stack direction="row" gap="xs" align="center">
            <span className="size-2 rounded-full bg-[var(--star-success)]" />
            <span className="text-[11px] text-[var(--star-fg-3)]">已同步</span>
          </Stack>
        </Stack>

        <div className="mt-5 rounded-[var(--star-radius-md)] bg-[var(--star-surface-2)] p-3">
          <p className="mb-2 text-[10px] uppercase tracking-[0.12em] text-[var(--star-fg-3)]">
            No gap
          </p>
          <Stack direction="row" gap="none" className="overflow-hidden rounded-[var(--star-radius-sm)] border border-[var(--star-border)]">
            {["北", "东", "南", "西"].map((item) => (
              <span
                key={item}
                className="flex-1 border-r border-[var(--star-border)] bg-[var(--star-surface)] py-2 text-center text-xs last:border-r-0"
              >
                {item}
              </span>
            ))}
          </Stack>
        </div>
      </section>

      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 lg:col-span-2">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold">自定义间距与语义容器</h3>
          <Token>as=&quot;nav&quot; · gap=&quot;13px&quot;</Token>
        </div>
        <Stack as="nav" aria-label="自定义间距示例" direction="row" gap="13px" align="center" wrap>
          {["概览", "活动", "成员", "设置"].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              onClick={(event) => event.preventDefault()}
              className="rounded-full border border-[var(--star-border)] px-3 py-1.5 text-xs text-[var(--star-fg-2)] transition-colors hover:border-[var(--star-border-strong)] hover:text-[var(--star-fg)]"
            >
              {item}
            </a>
          ))}
        </Stack>
      </section>
    </div>
  );
}
