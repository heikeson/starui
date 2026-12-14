import { Label, Textarea } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 多行输入：常规、校验失败、自动撑高。 */
export function TextareaDemo() {
  const { t } = useI18n();
  return (
    <div className="grid gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="textarea-bio">{t("个人简介", "Bio")}</Label>
        <Textarea id="textarea-bio" placeholder={t("一句话介绍你自己", "Introduce yourself in one sentence")} rows={3} />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="textarea-invalid">{t("校验失败", "Invalid")}</Label>
        <Textarea
          id="textarea-invalid"
          invalid
          defaultValue={t("太短了", "Too short")}
          aria-describedby="textarea-invalid-hint"
        />
        <p id="textarea-invalid-hint" className="text-xs text-[var(--star-danger)]">
          {t("至少 20 个字符。", "At least 20 characters.")}
        </p>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="textarea-auto">{t("自动撑高", "Auto resize")}</Label>
        <Textarea
          id="textarea-auto"
          autoResize
          rows={2}
          defaultValue={t(
            "内容变多时高度跟着长，不会出现内部滚动条。\n继续输入试试。",
            "Height grows as content increases, without an inner scrollbar.\nKeep typing to try it.",
          )}
        />
      </div>

      <div className="pg-demo-grid-sm">
        <div className="flex flex-col gap-1.5">
          <Label size="sm" htmlFor="textarea-sm">{t("小号", "Small")}</Label>
          <Textarea id="textarea-sm" size="sm" resize="none" placeholder="size=sm" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label size="sm" htmlFor="textarea-lg">{t("大号", "Large")}</Label>
          <Textarea id="textarea-lg" size="lg" resize="both" placeholder="size=lg" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label size="sm" htmlFor="textarea-count">{t("字数", "Character count")}</Label>
          <Textarea id="textarea-count" showCount maxLength={60} defaultValue={t("带字数统计", "With character count")} />
        </div>
      </div>

      <Textarea status="success" defaultValue={t("成功状态", "Success state")} />
      <Textarea status="warning" defaultValue={t("警告状态", "Warning state")} />
    </div>
  );
}
