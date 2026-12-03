import { Input } from "@heikeson/starui";

/** 输入框：常规、密码、校验失败、禁用。 */
export function InputDemo() {
  return (
    <div className="grid gap-4">
      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-[var(--star-fg-2)]">邮箱</span>
        <Input type="email" placeholder="you@example.com" autoComplete="email" />
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-[var(--star-fg-2)]">密码</span>
        <Input type="password" defaultValue="starui-2026" autoComplete="current-password" />
      </label>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-[var(--star-fg-2)]" htmlFor="input-invalid">
          校验失败
        </label>
        <Input
          id="input-invalid"
          invalid
          defaultValue="not-an-email"
          aria-describedby="input-invalid-hint"
        />
        <p id="input-invalid-hint" className="text-xs text-[var(--star-danger)]">
          请输入有效的邮箱地址。
        </p>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-[var(--star-fg-2)]">禁用</span>
        <Input disabled placeholder="不可编辑" />
      </label>
    </div>
  );
}
