import { Avatar } from "@heikeson/starui";

const BASE = "https://i.pravatar.cc/96?img=";

/** 头像：三档预设 + 任意像素、圆 / 方、图标占位、文字缩放，组内叠放并折叠 +N。 */
export function AvatarDemo() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <div className="flex items-end gap-3">
        <Avatar size="small" src={`${BASE}12`} alt="小号 32" />
        <Avatar size="middle" src={`${BASE}32`} alt="中号 40" />
        <Avatar size="large" src={`${BASE}45`} alt="大号 48" />
        <Avatar size={64} src={`${BASE}8`} alt="自定义 64" />
        <Avatar size="middle" shape="square" src={`${BASE}20`} alt="方形" />
      </div>

      <div className="flex items-end gap-3">
        <Avatar size="large" alt="张" />
        <Avatar size={64} alt="欧阳" />
        <Avatar size="large" status="online" src={`${BASE}15`} alt="在线" />
        <Avatar size="large" status="away" src={`${BASE}25`} alt="离开" />
        <Avatar size="large" status="busy" src={`${BASE}35`} alt="忙碌" />
        <Avatar
          size="large"
          badge={<span className="rounded-full bg-[var(--star-warning)] px-1 text-[9px] font-medium text-[var(--star-warning-fg)]">VIP</span>}
          src={`${BASE}48`}
          alt="会员"
        />
        <Avatar
          size="large"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-5">
              <circle cx="12" cy="8.5" r="3.5" />
              <path d="M4.5 20c1.2-3.4 4-5 7.5-5s6.3 1.6 7.5 5" strokeLinecap="round" />
            </svg>
          }
        />
      </div>

      <Avatar.Group maxCount={3} gap={10}>
        <Avatar src={`${BASE}5`} alt="成员 1" />
        <Avatar src={`${BASE}8`} alt="成员 2" />
        <Avatar src={`${BASE}20`} alt="成员 3" />
        <Avatar src={`${BASE}33`} alt="成员 4" />
        <Avatar src={`${BASE}45`} alt="成员 5" />
      </Avatar.Group>

      <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
        数字尺寸的字号按「max(12, 直径 × 0.4)」换算；右下角可挂 status 或自定义 badge；组内的 size 只下发给没写 size 的成员。
      </p>
    </div>
  );
}
