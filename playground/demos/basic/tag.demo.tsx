import { Tag } from "@heikeson/starui";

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
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Tag>soft（默认）</Tag>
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
        <Tag color="#7c3aed">自定义 hex</Tag>
        <Tag variant="outlined" color="#0ea5e9">自定义描边</Tag>
        <Tag shape="rect">矩形</Tag>
        <Tag shape="rect" variant="solid" color="primary" dot>带状态点</Tag>
        <Tag shape="rect" variant="outlined" color="success" dot>在线</Tag>
        <Tag onClick={() => {}}>可点击</Tag>
        <Tag closable onClose={() => {}}>可移除</Tag>
        <Tag variant="solid" color="success" closable onClose={() => {}}>
          上线成功
        </Tag>
        <Tag disabled>禁用</Tag>
      </div>
    </div>
  );
}
