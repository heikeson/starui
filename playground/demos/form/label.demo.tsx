import { Input, Label, Switch } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 表单标签：与控件通过 htmlFor 关联，点击标签即聚焦控件。 */
export function LabelDemo() {
  const { t } = useI18n();
  return (
    <div className="pg-demo-grid">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="label-email">{t("邮箱", "Email")}</Label>
        <Input id="label-email" type="email" placeholder="you@example.com" />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="label-password">{t("密码", "Password")}</Label>
        <Input id="label-password" type="password" placeholder={t("至少 8 位", "At least 8 characters")} />
      </div>

      <div className="col-span-full flex items-center justify-between gap-3">
        <Label htmlFor="label-switch" className="text-sm">
          {t("接收新文章通知", "Receive new article notifications")}
        </Label>
        <Switch id="label-switch" defaultChecked />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label size="sm" htmlFor="label-small">{t("小号标签", "Small label")}</Label>
        <Input id="label-small" placeholder="size=sm" />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label optional htmlFor="label-optional">{t("可选字段", "Optional field")}</Label>
        <Input id="label-optional" placeholder={t("optional 标记", "optional mark")} />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label tone="danger" htmlFor="label-danger">{t("危险字段", "Danger field")}</Label>
        <Input id="label-danger" invalid placeholder="tone=danger" />
      </div>

      <p className="col-span-full text-xs text-[var(--star-fg-3)]">
        {t(
          "Label 只负责字重与颜色，关联靠 htmlFor + 控件 id；size / optional / tone 三档可组合。",
          "Label only handles font weight and color; association relies on htmlFor + control id; size / optional / tone can be combined.",
        )}
      </p>
    </div>
  );
}
