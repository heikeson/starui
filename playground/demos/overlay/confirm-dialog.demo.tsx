import { useState } from "react";
import { Button, ConfirmDialog, ConfirmProvider, useConfirm, Tag } from "@heikeson/starui";
import { useI18n } from "../../i18n";

function ConfirmPlayground() {
  const { t } = useI18n();
  const confirm = useConfirm();
  const [result, setResult] = useState<
    "idle" | "deleted" | "cancelled" | "saved" | "unsaved"
  >("idle");

  const resultText = {
    idle: t("等待操作", "Waiting for action"),
    deleted: t("已确认删除", "Deletion confirmed"),
    cancelled: t("已取消", "Cancelled"),
    saved: t("已保存", "Saved"),
    unsaved: t("未保存", "Not saved"),
  }[result];

  async function runDanger() {
    const ok = await confirm({
      title: t("删除这篇草稿？", "Delete this draft?"),
      description: t(
        "删除后不可恢复，已发布文章不受影响。",
        "This cannot be undone; published articles are unaffected.",
      ),
      confirmText: t("删除草稿", "Delete draft"),
      tone: "danger",
      children: (
        <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
          {t(
            "将移除 3 个版本快照与 1 个封面附件。",
            "This will remove 3 version snapshots and 1 cover attachment.",
          )}
        </p>
      ),
    });
    setResult(ok ? "deleted" : "cancelled");
  }

  async function runDefault() {
    const ok = await confirm({
      title: t("保存当前修改？", "Save current changes?"),
      description: t(
        "保存后会立即同步到预览站。",
        "Changes will sync to the preview site immediately after saving.",
      ),
      confirmText: t("保存", "Save"),
    });
    setResult(ok ? "saved" : "unsaved");
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={() => void runDefault()}>{t("普通确认", "Standard confirm")}</Button>
        <Button variant="danger" onClick={() => void runDanger()}>
          {t("危险确认", "Danger confirm")}
        </Button>
        <Tag color={result === "deleted" || result === "cancelled" || result === "saved" ? "success" : "default"}>
          {resultText}
        </Tag>
      </div>
      <p className="text-xs text-[var(--star-fg-3)]">
        {t(
          "Provider 内只需 `const ok = await confirm(...)`；Esc、遮罩与取消都会解析为 false。",
          "Inside the provider just call `const ok = await confirm(...)`; Esc, backdrop, and cancel all resolve to false.",
        )}
      </p>
    </div>
  );
}

/** 确认弹窗：受控 ConfirmDialog 与 Promise 式 useConfirm。 */
export function ConfirmDialogDemo() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  return (
    <div className="flex flex-col gap-6">
      <ConfirmProvider>
        <ConfirmPlayground />
      </ConfirmProvider>

      <div className="flex flex-wrap items-center gap-2">
        <Button type="default" onClick={() => setOpen(true)}>
          {t("受控 loading 示例", "Controlled loading example")}
        </Button>
        <span className="text-xs text-[var(--star-fg-3)]">
          {t(
            "提交中禁用两个按钮，适合删除 / 审核等需要等待接口的操作。",
            "Disables both buttons while submitting, suited to delete / review actions that wait on an API.",
          )}
        </span>
      </div>

      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title={t("发布这篇文章？", "Publish this article?")}
        description={t(
          "发布后前台立即可见。",
          "Visible on the front end immediately after publishing.",
        )}
        confirmText={t("发布", "Publish")}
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
