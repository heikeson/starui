import { useState } from "react";
import { Switch, Upload } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 上传区：拖拽或点击选文件，只负责「选择与列表」，真正的上传由使用方在 onFiles 里做。 */
export function UploadDemo() {
  const { t } = useI18n();
  const [names, setNames] = useState<string[]>([]);
  const [feedback, setFeedback] = useState(true);

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <div className="flex flex-col gap-2 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
        <label className="flex items-center gap-2 text-xs text-[var(--star-fg-2)]">
          <Switch checked={feedback} onCheckedChange={setFeedback} />
          {t("拖拽放大 · animated（默认 false）", "Scale on drag · animated (default false)")}
        </label>
        <Upload
          animated={feedback}
          hint={t(
            "把文件拖进来试试；打开开关后整块会放大 1.01",
            "Try dragging files here; when enabled the whole area scales to 1.01",
          )}
          onFiles={(files) => setNames(files.map((file) => file.name))}
        />
      </div>

      <Upload
        accept="image/*,.pdf"
        maxSize={2}
        maxCount={4}
        listType="picture"
        beforeUpload={(file) => file.size > 1024}
        status="uploading"
        hint={t("最多 2 MB；支持拖拽", "Up to 2 MB; drag and drop supported")}
        onFiles={(files) => setNames(files.map((file) => file.name))}
      />
      <Upload
        disabled
        status="disabled"
        title={t("禁用状态", "Disabled state")}
        hint={t("disabled 优先于 status", "disabled takes precedence over status")}
      />
      <Upload
        status="success"
        title={t("成功状态", "Success state")}
        hint={t("上传完成后由使用方切换 status", "The consumer switches status after upload completes")}
      />
      <Upload
        status="error"
        title={t("错误状态", "Error state")}
        hint={t("校验失败时切换 status", "Switch status when validation fails")}
      />
      {names.length ? (
        <p className="text-xs text-[var(--star-fg-3)]">
          {t("已选：", "Selected: ")}
          {names.join(t("、", ", "))}
        </p>
      ) : null}
    </div>
  );
}
