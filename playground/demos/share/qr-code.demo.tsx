import { useState } from "react";
import { Button, QRCode, Tag } from "@heikeson/starui";
import { qrArt } from "./share-art";

const SRC = qrArt();
const VALUE = "https://example.com/posts/starui-share";

/** 二维码：四态切换、三档尺寸与兜底槽。 */
export function QRCodeDemo() {
  const [status, setStatus] = useState<"ready" | "loading" | "error">("ready");

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" onClick={() => setStatus("ready")}>
          生成完成
        </Button>
        <Button size="sm" type="default" onClick={() => setStatus("loading")}>
          生成中
        </Button>
        <Button size="sm" type="default" onClick={() => setStatus("error")}>
          生成失败
        </Button>
        <Tag color={status === "ready" ? "success" : status === "loading" ? "info" : "danger"}>
          {status}
        </Tag>
      </div>

      <div className="flex flex-wrap items-start gap-6">
        <QRCode
          status={status}
          src={status === "ready" ? SRC : undefined}
          value={VALUE}
          label="扫码阅读"
          onRetry={() => setStatus("ready")}
        />
        <div className="flex flex-col gap-3">
          <QRCode status="ready" src={SRC} size="sm" frame={false} value={VALUE} />
          <span className="text-xs text-[var(--star-fg-3)]">sm · frame=false</span>
        </div>
        <div className="flex flex-col gap-3">
          <QRCode status="ready" src={SRC} size="lg" value={VALUE} radius="var(--star-radius-lg)" />
          <span className="text-xs text-[var(--star-fg-3)]">lg · 自定义圆角</span>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
        编码仍由宿主的 qrcode 包完成，组件只承载成品图；任何状态都保持同尺寸，生成前后不会塌高。
      </p>
    </div>
  );
}
