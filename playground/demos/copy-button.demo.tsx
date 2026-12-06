import { CopyButton } from "@heikeson/starui";

const INSTALL = "npm install @heikeson/starui";

/** 复制按钮：成功态 1.6s 后自动复原，失败会明确提示。 */
export function CopyButtonDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <code className="rounded-[var(--star-radius-sm)] border border-[var(--star-border)] bg-[var(--star-surface-2)] px-3 py-2 text-xs text-[var(--star-fg-2)]">
          {INSTALL}
        </code>
        <CopyButton text={INSTALL} label="复制命令" />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <CopyButton
          text="git push origin v0.2.0"
          label="复制发布命令"
          size="md"
          variant="outline"
        />
        <CopyButton
          text="https://ui.spectrumhq.in"
          label="复制参考链接"
          variant="ghost"
        />
        <CopyButton text="pnpm add dayjs" label="复制依赖" type="dashed" duration={2600} />
        <CopyButton text="rm -rf dist" label="危险命令" danger size="sm" />
        <span className="text-xs text-[var(--star-fg-3)]">图标 + 文案三态切换，宽度用 min-w 固定</span>
      </div>
    </div>
  );
}
