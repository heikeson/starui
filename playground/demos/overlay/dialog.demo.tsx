import { useState } from "react";
import { Button, Dialog, DialogClose, Select, Switch } from "@heikeson/starui";
import type { DialogProps } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 弹层：原生 dialog + showModal；固定头尾、正文滚动，窄屏贴底成抽屉。 */
export function DialogDemo() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [animated, setAnimated] = useState(true);
  const [size, setSize] = useState<NonNullable<DialogProps["size"]>>("md");
  const [tone, setTone] = useState<NonNullable<DialogProps["tone"]>>("danger");
  const [centered, setCentered] = useState(true);

  const records = [
    t("deploy-20261205-0931 · 成功 · 2m 14s", "deploy-20261205-0931 · Success · 2m 14s"),
    t("deploy-20261204-2210 · 成功 · 1m 58s", "deploy-20261204-2210 · Success · 1m 58s"),
    t(
      "deploy-20261204-1502 · 失败 · 构建缓存缺失",
      "deploy-20261204-1502 · Failed · Missing build cache",
    ),
    t("deploy-20261203-2044 · 成功 · 3m 02s", "deploy-20261203-2044 · Success · 3m 02s"),
    t("deploy-20261203-1140 · 成功 · 1m 47s", "deploy-20261203-1140 · Success · 1m 47s"),
    t("deploy-20261202-1815 · 成功 · 2m 31s", "deploy-20261202-1815 · Success · 2m 31s"),
    t("deploy-20261202-0922 · 成功 · 1m 52s", "deploy-20261202-0922 · Success · 1m 52s"),
    t("deploy-20261201-1640 · 失败 · 镜像拉取超时", "deploy-20261201-1640 · Failed · Image pull timeout"),
    t("deploy-20261201-1008 · 成功 · 2m 05s", "deploy-20261201-1008 · Success · 2m 05s"),
    t("deploy-20261130-2134 · 成功 · 1m 39s", "deploy-20261130-2134 · Success · 1m 39s"),
    t("deploy-20261130-1412 · 失败 · 环境变量缺失", "deploy-20261130-1412 · Failed · Missing environment variable"),
    t("deploy-20261129-1926 · 成功 · 2m 48s", "deploy-20261129-1926 · Success · 2m 48s"),
  ];

  const branches = [
    { value: "main", label: t("main · 生产", "main · Production") },
    { value: "release", label: t("release · 预发布", "release · Staging") },
    { value: "hotfix", label: t("hotfix · 紧急修复", "hotfix · Hotfix") },
  ];

  const rollbackWindows = [
    { value: "7", label: t("7 天", "7 days") },
    { value: "30", label: t("30 天", "30 days") },
    { value: "90", label: t("90 天", "90 days") },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={() => setOpen(true)}>{t("打开弹层", "Open dialog")}</Button>
        <span className="flex items-center gap-2 text-xs text-[var(--star-fg-2)]">
          <Switch
            size="sm"
            checked={animated}
            onCheckedChange={setAnimated}
            aria-label={t("播放动画", "Play animation")}
          />
          {t(
            `动画 ${animated ? "开" : "关"}（animated=${String(animated)}）`,
            `Animation ${animated ? "on" : "off"} (animated=${String(animated)})`,
          )}
        </span>
        <span className="flex items-center gap-2 text-xs text-[var(--star-fg-2)]">
          <Switch
            size="sm"
            checked={centered}
            onCheckedChange={setCentered}
            aria-label={t("垂直居中", "Vertically centered")}
          />
          {t(
            `居中 ${centered ? "开" : "关"}`,
            `Centered ${centered ? "on" : "off"}`,
          )}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {(["sm", "md", "lg", "full"] as const).map((item) => (
          <Button key={item} size="sm" type={size === item ? "primary" : "default"} onClick={() => setSize(item)}>
            {item}
          </Button>
        ))}
        <Button size="sm" type={tone === "danger" ? "primary" : "default"} onClick={() => setTone(tone === "danger" ? "default" : "danger")}>
          tone={tone}
        </Button>
      </div>
      <span className="text-xs text-[var(--star-fg-3)]">
        {t(
          "Esc、点击遮罩、右上角 × 均可关闭；关闭时先播退场再 close()，遮罩与面板一起淡出。",
          "Esc, clicking the backdrop, or the top-right × all close it; closing plays an exit animation before close(), with backdrop and panel fading out together.",
        )}
      </span>

      <Dialog
        open={open}
        onOpenChange={setOpen}
        animated={animated}
        size={size}
        tone={tone}
        centered={centered}
        title={t("删除这个项目？", "Delete this project?")}
        description={t(
          "删除后 30 天内可在回收站恢复，之后不可找回。",
          "It can be restored from the trash within 30 days; after that it is gone for good.",
        )}
        footer={
          <>
            <DialogClose onClick={() => setOpen(false)}>{t("取消", "Cancel")}</DialogClose>
            <Button variant="danger" onClick={() => setOpen(false)}>
              {t("确认删除", "Confirm delete")}
            </Button>
          </>
        }
      >
        <div className="rounded-[var(--star-radius-sm)] border border-[var(--star-danger)] bg-[var(--star-danger-soft)] p-3 text-xs leading-relaxed text-[var(--star-danger)]">
          {t(
            "将同时移除 12 条部署记录与全部构建缓存。",
            "This will also remove 12 deployment records and all build caches.",
          )}
        </div>

        <p className="mt-4 text-xs font-medium text-[var(--star-fg-2)]">
          {t("受影响的部署记录", "Affected deployments")}
        </p>
        <ul className="mt-2 flex flex-col gap-1.5 text-xs leading-relaxed text-[var(--star-fg-2)]">
          {records.map((record) => (
            <li
              key={record}
              className="rounded-[6px] border border-[var(--star-border)] bg-[var(--star-surface-2)] px-2.5 py-1.5 font-mono"
            >
              {record}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs leading-relaxed text-[var(--star-fg-3)]">
          {t(
            "正文可以继续滚，标题与底部按钮保持不动：长表单里「取消 / 确认」永远在拇指区。",
            "The body scrolls while the title and footer stay fixed: in long forms, Cancel / Confirm are always within thumb reach.",
          )}
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <div className="flex min-w-[11rem] flex-1 flex-col gap-1">
            <span className="text-xs font-medium text-[var(--star-fg-2)]">
              {t("部署分支 · portal 挂到当前 dialog", "Deploy branch · portal inside dialog")}
            </span>
            <Select
              popup="portal"
              className="w-full"
              options={branches}
              defaultValue="main"
              label={t("部署分支", "Deploy branch")}
            />
          </div>
          <div className="flex min-w-[11rem] flex-1 flex-col gap-1">
            <span className="text-xs font-medium text-[var(--star-fg-2)]">
              {t("回滚窗口 · inline 自动翻转限高", "Rollback window · inline auto-flip")}
            </span>
            <Select
              className="w-full"
              options={rollbackWindows}
              defaultValue="30"
              label={t("回滚窗口", "Rollback window")}
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
}
