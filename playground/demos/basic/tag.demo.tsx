import { Tag } from "@heikeson/starui";
import { useI18n } from "../../i18n";

const COLORS = [
  "primary",
  "success",
  "warning",
  "danger",
  "info",
  "violet",
  "pink",
  "teal",
  "orange",
  "lime",
  "amber",
  "slate",
] as const;

/** 标签：4 外观 × 3 尺寸（24/32/40）× 13 色板，另可点击、关闭、禁用。 */
export function TagDemo() {
  const { t } = useI18n();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Tag>{t("soft（默认）", "soft (default)")}</Tag>
        <Tag variant="solid" color="primary">solid</Tag>
        <Tag variant="outlined" color="success">outlined</Tag>
        <Tag variant="dashed" color="warning">dashed</Tag>
        <Tag variant="soft" color="danger">soft danger</Tag>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Tag size="small">small 24</Tag>
        <Tag size="medium">medium 32</Tag>
        <Tag size="large">large 40</Tag>
        <Tag size={30}>size=30</Tag>
        <Tag size={36} variant="outlined" color="primary">
          size=36
        </Tag>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {COLORS.map((color) => (
          <Tag key={color} color={color}>
            {color}
          </Tag>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Tag color="#7c3aed">{t("自定义 hex", "Custom hex")}</Tag>
        <Tag variant="outlined" color="#0ea5e9">{t("自定义描边", "Custom outline")}</Tag>
        <Tag shape="rect">{t("矩形", "Rect")}</Tag>
        <Tag shape="rect" variant="solid" color="primary" dot>{t("带状态点", "With dot")}</Tag>
        <Tag shape="rect" variant="outlined" color="success" dot>{t("在线", "Online")}</Tag>
        <Tag onClick={() => {}}>{t("可点击", "Clickable")}</Tag>
        <Tag closable onClose={() => {}}>{t("可移除", "Closable")}</Tag>
        <Tag variant="solid" color="success" closable onClose={() => {}}>
          {t("上线成功", "Deployed")}
        </Tag>
        <Tag disabled>{t("禁用", "Disabled")}</Tag>
      </div>
    </div>
  );
}
