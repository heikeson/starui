import { Marquee } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 跑马灯：内容复制首尾相接，悬停暂停；上排横向、下排反向且关掉渐隐。 */
export function MarqueeDemo() {
  const { t } = useI18n();
  const tags = [
    t("设计令牌", "Design tokens"),
    t("0 依赖", "Zero dependencies"),
    "Tailwind v4",
    "React 18.2+",
    t("可控动画", "Controllable animation"),
    t("明暗双主题", "Light & dark themes"),
    t("CSS 变量", "CSS variables"),
  ];

  return (
    <div className="flex flex-col gap-5">
      <Marquee gap="0.75rem">
        {tags.map((tag) => (
          <span
            key={tag}
            className="whitespace-nowrap rounded-full border border-[var(--star-border)] bg-[var(--star-surface-2)] px-3 py-1 text-xs text-[var(--star-fg-2)]"
          >
            {tag}
          </span>
        ))}
      </Marquee>

      <Marquee duration={30} reverse fade={false} gap="2rem">
        {["01", "02", "03", "04"].map((no) => (
          <span
            key={no}
            className="whitespace-nowrap text-2xl font-semibold tabular-nums text-[var(--star-fg-3)]"
          >
            {no} / 04
          </span>
        ))}
      </Marquee>

      <Marquee speed="fast" variant="gradient" gap="1.25rem">
        {tags.map((tag) => (
          <span key={tag} className="whitespace-nowrap text-lg font-semibold">
            {tag}
          </span>
        ))}
      </Marquee>

      <Marquee speed="slow" repeat={3} gap="1rem">
        {tags.map((tag) => (
          <span key={tag} className="whitespace-nowrap text-xs text-[var(--star-fg-3)]">
            {tag} ·
          </span>
        ))}
      </Marquee>
    </div>
  );
}
