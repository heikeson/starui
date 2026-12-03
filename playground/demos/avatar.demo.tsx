import { Avatar } from "@heikeson/starui";

/** 内置一张离线图片，避免预览依赖外网。 */
const PHOTO =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 96'%3E%3Crect width='96' height='96' fill='%231f6f6b'/%3E%3Ccircle cx='48' cy='38' r='15' fill='%23f7fffe' fill-opacity='0.92'/%3E%3Cpath d='M20 92c4-17 15-26 28-26s24 9 28 26' fill='%23f7fffe' fill-opacity='0.78'/%3E%3C/svg%3E";

/** 头像：图片、尺寸与首字降级。 */
export function AvatarDemo() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end gap-3">
        <Avatar src={PHOTO} alt="星野" size="sm" />
        <Avatar src={PHOTO} alt="星野" size="md" />
        <Avatar src={PHOTO} alt="星野" size="lg" />
        <span className="text-xs text-[var(--star-fg-3)]">sm / md / lg</span>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Avatar alt="林一" />
        <Avatar alt="Ada" size="lg" />
        <Avatar />
        <span className="max-w-[16rem] text-xs leading-relaxed text-[var(--star-fg-3)]">
          无图或图片加载失败时降级为 alt 首字；alt 为空时显示「?」并标 aria-hidden。
        </span>
      </div>
    </div>
  );
}
