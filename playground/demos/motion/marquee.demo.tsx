import { Marquee } from "@heikeson/starui";

const TAGS = ["设计令牌", "0 依赖", "Tailwind v4", "React 18.2+", "可控动画", "明暗双主题", "CSS 变量"];

/** 跑马灯：内容复制首尾相接，悬停暂停；上排横向、下排反向且关掉渐隐。 */
export function MarqueeDemo() {
  return (
    <div className="flex flex-col gap-5">
      <Marquee gap="0.75rem">
        {TAGS.map((tag) => (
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
        {TAGS.map((tag) => (
          <span key={tag} className="whitespace-nowrap text-lg font-semibold">
            {tag}
          </span>
        ))}
      </Marquee>

      <Marquee speed="slow" repeat={3} gap="1rem">
        {TAGS.map((tag) => (
          <span key={tag} className="whitespace-nowrap text-xs text-[var(--star-fg-3)]">
            {tag} ·
          </span>
        ))}
      </Marquee>
    </div>
  );
}
