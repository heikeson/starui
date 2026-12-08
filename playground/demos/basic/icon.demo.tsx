import { Icon } from "@heikeson/starui";

const PATH = <path d="M12 3v18M3 12h18" />;

/** 图标：14 / 16 / 18 / 20 / 24 五档尺寸，线宽、语气与旋转。 */
export function IconDemo() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end gap-4">
        {[14, 16, 18, 20, 24].map((size) => (
          <div key={size} className="flex flex-col items-center gap-1 text-[var(--star-fg-2)]">
            <Icon size={size as 14 | 16 | 18 | 20 | 24}>{PATH}</Icon>
            <span className="text-[10px]">{size}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Icon tone="primary" strokeWidth={1.5}>{PATH}</Icon>
        <Icon tone="muted" strokeWidth={1.8}>{PATH}</Icon>
        <Icon tone="danger" strokeWidth={2}>{PATH}</Icon>
        <Icon label="加载中" spin>{PATH}</Icon>
      </div>
    </div>
  );
}
