import { useState } from "react";
import {
  Button,
  Icon,
  QRCode,
  SharePanel,
  SharePoster,
  SharePosterDownload,
  Tag,
  type ShareChannel,
} from "@heikeson/starui";
import { posterArt, qrArt } from "./share-art";

const LINK = "https://blog.example.com/posts/hello-world";
const POSTER = posterArt();
const SRC = qrArt();

/** 分享面板：左海报 / 右链接与渠道，对齐站点「分享海报」弹层。 */
export function SharePanelDemo() {
  const [open, setOpen] = useState(false);
  const [shared, setShared] = useState(false);
  const [mode, setMode] = useState<"list" | "qrcode">("list");

  const channels: ShareChannel[] = [
    {
      key: "qq",
      label: "QQ 好友",
      icon: <Icon name="user" size={16} />,
      onClick: () => setShared(true),
      color: "#12b7f5",
    },
    {
      key: "qzone",
      label: "QQ 空间",
      icon: <Icon name="star" size={16} />,
      onClick: () => setShared(true),
      color: "#f5c518",
      textColor: "#16181d",
    },
    {
      key: "qr",
      label: "二维码",
      icon: <Icon name="menu" size={16} />,
      onClick: () => setMode("qrcode"),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          onClick={() => {
            setMode("list");
            setOpen(true);
          }}
        >
          打开分享面板
        </Button>
        <Tag color={shared ? "success" : "default"}>{shared ? "已选择渠道" : "等待操作"}</Tag>
      </div>

      <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
        对齐站点实现：无遮罩、桌面居中双栏（左海报 / 右内容）、窄屏贴底；链接行点击复制，
        渠道是整宽品牌色按钮，二维码视图只替换右栏。海报与二维码生成都留在宿主。
      </p>

      <SharePanel
        open={open}
        onOpenChange={setOpen}
        title="分享海报"
        poster={
          <SharePoster
            status="ready"
            src={POSTER}
            showDownload={false}
            maxHeight="52dvh"
            label="分享海报预览"
          />
        }
        link={mode === "list" ? LINK : undefined}
        onCopy={() => setShared(true)}
        channels={mode === "list" ? channels : []}
        extra={
          mode === "qrcode" ? (
            <div className="flex flex-col items-center gap-3">
              <QRCode status="ready" src={SRC} size="md" value={LINK} />
              <p className="text-center text-xs text-[var(--star-fg-3)]">用手机扫码打开当前页面</p>
              <Button type="text" size="sm" onClick={() => setMode("list")}>
                返回渠道
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-1.5">
              <span className="text-xs text-[var(--star-fg-3)]">下载海报：</span>
              <SharePosterDownload
                status="ready"
                src={POSTER}
                fileName="starui-poster.png"
                label="点击下载"
              />
            </div>
          )
        }
      />
    </div>
  );
}
