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
import { useI18n } from "../../i18n";
import { posterArt, qrArt } from "./share-art";

const LINK = "https://blog.example.com/posts/hello-world";
const SRC = qrArt();

/** 分享面板：左海报 / 右链接与渠道，对齐站点「分享海报」弹层。 */
export function SharePanelDemo() {
  const { t, lang } = useI18n();
  const [open, setOpen] = useState(false);
  const [shared, setShared] = useState(false);
  const [mode, setMode] = useState<"list" | "qrcode">("list");
  const poster = posterArt(lang);

  const channels: ShareChannel[] = [
    {
      key: "qq",
      label: t("QQ 好友", "QQ friends"),
      icon: <Icon name="user" size={16} />,
      onClick: () => setShared(true),
      color: "#12b7f5",
    },
    {
      key: "qzone",
      label: t("QQ 空间", "Qzone"),
      icon: <Icon name="star" size={16} />,
      onClick: () => setShared(true),
      color: "#f5c518",
      textColor: "#16181d",
    },
    {
      key: "qr",
      label: t("二维码", "QR code"),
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
          {t("打开分享面板", "Open share panel")}
        </Button>
        <Tag color={shared ? "success" : "default"}>
          {shared ? t("已选择渠道", "Channel selected") : t("等待操作", "Waiting for action")}
        </Tag>
      </div>

      <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
        {t(
          "对齐站点实现：无遮罩、桌面居中双栏（左海报 / 右内容）、窄屏贴底；链接行点击复制，渠道是整宽品牌色按钮，二维码视图只替换右栏。海报与二维码生成都留在宿主。",
          "Mirrors the site: no mask, a centered two-column layout on desktop (poster left, content right) and bottom-anchored on narrow screens; the link row copies on click, channels are full-width brand buttons, and the QR view only replaces the right column. Poster and QR generation both stay in the host.",
        )}
      </p>

      <SharePanel
        open={open}
        onOpenChange={setOpen}
        title={t("分享海报", "Share poster")}
        poster={
          <SharePoster
            status="ready"
            src={poster}
            showDownload={false}
            maxHeight="52dvh"
            label={t("分享海报预览", "Share poster preview")}
          />
        }
        link={mode === "list" ? LINK : undefined}
        onCopy={() => setShared(true)}
        channels={mode === "list" ? channels : []}
        extra={
          mode === "qrcode" ? (
            <div className="flex flex-col items-center gap-3">
              <QRCode status="ready" src={SRC} size="md" value={LINK} />
              <p className="text-center text-xs text-[var(--star-fg-3)]">
                {t("用手机扫码打开当前页面", "Scan with your phone to open this page")}
              </p>
              <Button type="text" size="sm" onClick={() => setMode("list")}>
                {t("返回渠道", "Back to channels")}
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-1.5">
              <span className="text-xs text-[var(--star-fg-3)]">{t("下载海报：", "Download poster:")}</span>
              <SharePosterDownload
                status="ready"
                src={poster}
                fileName="starui-poster.png"
                label={t("点击下载", "Click to download")}
              />
            </div>
          )
        }
      />
    </div>
  );
}
