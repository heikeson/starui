import { useState } from "react";
import { Button, ConfirmDialog, ConfirmProvider, useConfirm, Tag } from "@heikeson/starui";

function ConfirmPlayground() {
  const confirm = useConfirm();
  const [result, setResult] = useState("等待操作");

  async function runDanger() {
    const ok = await confirm({
      title: "删除这篇草稿？",
      description: "删除后不可恢复，已发布文章不受影响。",
      confirmText: "删除草稿",
      tone: "danger",
      children: (
        <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
          将移除 3 个版本快照与 1 个封面附件。
        </p>
      ),
    });
    setResult(ok ? "已确认删除" : "已取消");
  }

  async function runDefault() {
    const ok = await confirm({
      title: "保存当前修改？",
      description: "保存后会立即同步到预览站。",
      confirmText: "保存",
    });
    setResult(ok ? "已保存" : "未保存");
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={() => void runDefault()}>普通确认</Button>
        <Button variant="danger" onClick={() => void runDanger()}>
          危险确认
        </Button>
        <Tag color={result.startsWith("已") ? "success" : "default"}>{result}</Tag>
      </div>
      <p className="text-xs text-[var(--star-fg-3)]">
        Provider 内只需 `const ok = await confirm(...)`；Esc、遮罩与取消都会解析为 false。
      </p>
    </div>
  );
}

/** 确认弹窗：受控 ConfirmDialog 与 Promise 式 useConfirm。 */
export function ConfirmDialogDemo() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  return (
    <div className="flex flex-col gap-6">
      <ConfirmProvider>
        <ConfirmPlayground />
      </ConfirmProvider>

      <div className="flex flex-wrap items-center gap-2">
        <Button type="default" onClick={() => setOpen(true)}>
          受控 loading 示例
        </Button>
        <span className="text-xs text-[var(--star-fg-3)]">
          提交中禁用两个按钮，适合删除 / 审核等需要等待接口的操作。
        </span>
      </div>

      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="发布这篇文章？"
        description="发布后前台立即可见。"
        confirmText="发布"
        loading={loading}
        onConfirm={() => {
          setLoading(true);
          window.setTimeout(() => {
            setLoading(false);
            setOpen(false);
          }, 900);
        }}
      />
    </div>
  );
}
