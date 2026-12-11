import { useState } from "react";
import { Button, SharePoster, Tag } from "@heikeson/starui";
import { posterArt } from "./share-art";

const SRC = posterArt();

/** 分享海报：三态预览、比例一致与下载入口。 */
export function SharePosterDemo() {
  const [status, setStatus] = useState<"idle" | "rendering" | "ready" | "error">("ready");

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" onClick={() => setStatus("ready")}>
          生成完成
        </Button>
        <Button size="sm" type="default" onClick={() => setStatus("rendering")}>
          生成中
        </Button>
        <Button size="sm" type="default" onClick={() => setStatus("error")}>
          生成失败
        </Button>
        <Tag color={status === "ready" ? "success" : status === "error" ? "danger" : "info"}>
          {status}
        </Tag>
      </div>

      <div className="pg-demo-grid-sm">
        <SharePoster
          status={status}
          src={status === "ready" ? SRC : undefined}
          fileName="starui-poster.png"
          downloadLabel="下载海报"
          retry={<span>海报生成失败，换个尺寸再试</span>}
        />
        <div className="flex flex-col gap-2">
          <span className="text-xs text-[var(--star-fg-3)]">1:1 比例 · 回调式下载</span>
          <SharePoster
            status={status}
            src={status === "ready" ? SRC : undefined}
            aspect={1}
            maxHeight="40dvh"
            onDownload={() => undefined}
            downloadLabel="保存到相册"
          />
        </div>
      </div>

      <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
        画布绘制、文案排版与水印都留在宿主；组件的比例必须与产物一致，否则用户会以为生成错了。
      </p>
    </div>
  );
}
