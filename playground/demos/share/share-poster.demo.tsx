import { useState } from "react";
import { Button, SharePoster, Tag } from "@heikeson/starui";
import { useI18n } from "../../i18n";
import { posterArt } from "./share-art";

/** 分享海报：三态预览、比例一致与下载入口。 */
export function SharePosterDemo() {
  const { t, lang } = useI18n();
  const [status, setStatus] = useState<"idle" | "rendering" | "ready" | "error">("ready");
  const src = posterArt(lang);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" onClick={() => setStatus("ready")}>
          {t("生成完成", "Generated")}
        </Button>
        <Button size="sm" type="default" onClick={() => setStatus("rendering")}>
          {t("生成中", "Generating")}
        </Button>
        <Button size="sm" type="default" onClick={() => setStatus("error")}>
          {t("生成失败", "Failed")}
        </Button>
        <Tag color={status === "ready" ? "success" : status === "error" ? "danger" : "info"}>
          {status}
        </Tag>
      </div>

      <div className="pg-demo-grid-sm">
        <SharePoster
          status={status}
          src={status === "ready" ? src : undefined}
          fileName="starui-poster.png"
          downloadLabel={t("下载海报", "Download poster")}
          retry={<span>{t("海报生成失败，换个尺寸再试", "Poster generation failed, try another size")}</span>}
        />
        <div className="flex flex-col gap-2">
          <span className="text-xs text-[var(--star-fg-3)]">
            {t("1:1 比例 · 回调式下载", "1:1 ratio · callback download")}
          </span>
          <SharePoster
            status={status}
            src={status === "ready" ? src : undefined}
            aspect={1}
            maxHeight="40dvh"
            onDownload={() => undefined}
            downloadLabel={t("保存到相册", "Save to album")}
          />
        </div>
      </div>

      <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
        {t(
          "画布绘制、文案排版与水印都留在宿主；组件的比例必须与产物一致，否则用户会以为生成错了。",
          "Canvas drawing, text layout and watermarks all stay in the host; the component ratio must match the output, otherwise users think generation went wrong.",
        )}
      </p>
    </div>
  );
}
