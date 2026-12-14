import { Avatar } from "@heikeson/starui";
import { useI18n } from "../../i18n";

function avatarArt(from: string, to: string, hair: string, skin: string) {
  const svg = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">',
    "<defs>",
    '<linearGradient id="bg" x1="12" y1="8" x2="84" y2="88" gradientUnits="userSpaceOnUse">',
    `<stop stop-color="${from}"/>`,
    `<stop offset="1" stop-color="${to}"/>`,
    "</linearGradient>",
    "</defs>",
    '<rect width="96" height="96" fill="url(#bg)"/>',
    `<path d="M18 96c3-20 15-30 30-30s27 10 30 30H18Z" fill="${hair}" opacity=".88"/>`,
    `<circle cx="48" cy="41" r="18" fill="${skin}"/>`,
    `<path d="M29 38c1-16 10-24 19-24 12 0 19 8 20 24-7-2-12-8-14-14-5 8-13 13-25 14Z" fill="${hair}"/>`,
    '<circle cx="41" cy="42" r="1.6" fill="#2b2522"/>',
    '<circle cx="55" cy="42" r="1.6" fill="#2b2522"/>',
    '<path d="M43 50c3 2 7 2 10 0" fill="none" stroke="#8e5d51" stroke-width="1.5" stroke-linecap="round"/>',
    "</svg>",
  ].join("");
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const PEOPLE = [
  avatarArt("#d6ebe6", "#8cc9c1", "#274946", "#e7b79f"),
  avatarArt("#e8e1f5", "#b6a6d8", "#39314f", "#d9a98f"),
  avatarArt("#f5e7d8", "#dbb48a", "#503b2f", "#e6b08f"),
  avatarArt("#dbe8f5", "#8eafd2", "#263b50", "#d9a58c"),
  avatarArt("#f3dfe4", "#d7a0b0", "#4b2933", "#e8b49d"),
  avatarArt("#e1efcf", "#a9c978", "#354225", "#deb08d"),
] as const;

const SIZES = [
  { size: "small" as const, label: "32" },
  { size: "middle" as const, label: "40" },
  { size: "large" as const, label: "48" },
  { size: 64, label: "64" },
];

/** 头像：尺寸、形状、状态 / 徽标与组折叠。 */
export function AvatarDemo() {
  const { t } = useI18n();

  return (
    <div className="pg-demo-grid w-full max-w-4xl">
      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
          Size &amp; shape
        </p>
        <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">
          {t("尺寸与形状", "Size & shape")}
        </h3>
        <div className="mt-6 flex flex-wrap items-end gap-6">
          {SIZES.map(({ size, label }, index) => (
            <div key={label} className="flex flex-col items-center gap-2">
              <Avatar
                size={size}
                src={PEOPLE[index]}
                alt={t(`头像 ${label}`, `Avatar ${label}`)}
              />
              <span className="text-[10px] tabular-nums text-[var(--star-fg-3)]">{label}px</span>
            </div>
          ))}
          <div className="flex flex-col items-center gap-2">
            <Avatar size="large" shape="square" src={PEOPLE[4]} alt={t("方形头像", "Square avatar")} />
            <span className="text-[10px] text-[var(--star-fg-3)]">square</span>
          </div>
        </div>
      </section>

      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)]">
        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
          Status
        </p>
        <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">
          {t("状态与槽位", "Status & slots")}
        </h3>
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-5">
          {(["online", "away", "busy", "offline"] as const).map((status, index) => (
            <div key={status} className="flex flex-col items-center gap-2 p-1.5">
              <Avatar
                size="large"
                src={PEOPLE[index + 1]}
                status={status}
                alt={t(`${status} 状态`, `${status} status`)}
              />
              <span className="text-[10px] text-[var(--star-fg-3)]">{status}</span>
            </div>
          ))}
          <div className="flex flex-col items-center gap-2 p-1.5">
            <Avatar
              size="large"
              src={PEOPLE[5]}
              alt={t("会员头像", "Member avatar")}
              badge={
                <span className="rounded-full bg-[var(--star-warning)] px-1.5 py-0.5 text-[9px] font-semibold leading-none text-[var(--star-bg)]">
                  VIP
                </span>
              }
            />
            <span className="text-[10px] text-[var(--star-fg-3)]">badge</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-1.5">
            <Avatar size="large" alt={t("张", "Z")} />
            <span className="text-[10px] text-[var(--star-fg-3)]">fallback</span>
          </div>
        </div>
      </section>

      <section className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-5 shadow-[var(--star-shadow-card)] [grid-column:1/-1]">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
              Group
            </p>
            <h3 className="mt-1 text-sm font-semibold text-[var(--star-fg)]">
              {t("头像组", "Avatar group")}
            </h3>
          </div>
          <span className="text-[11px] text-[var(--star-fg-3)]">gap 10 · maxCount 4</span>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-6">
          <Avatar.Group maxCount={4} gap={10} size="middle">
            {PEOPLE.map((src, index) => (
              <Avatar key={index} src={src} alt={t(`成员 ${index + 1}`, `Member ${index + 1}`)} />
            ))}
          </Avatar.Group>
          <p className="max-w-md text-xs leading-relaxed text-[var(--star-fg-3)]">
            {t(
              "文字超宽时按可用宽度等比缩小；数字尺寸字号按「max(12, 直径 × 0.4)」换算。组内 `size` 只下发给没有显式指定尺寸的成员。",
              "Wide text shrinks proportionally to the available width; numeric sizes compute font size as 「max(12, diameter × 0.4)」. A group's `size` only applies to members without an explicit size.",
            )}
          </p>
        </div>
      </section>
    </div>
  );
}
