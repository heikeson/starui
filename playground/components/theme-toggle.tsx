import { cn } from "@heikeson/starui";

/** 主题取值，与 tokens.css 中的 `.dark` 选择器对应 */
export type Theme = "light" | "dark";

interface ThemeToggleProps {
  theme: Theme;
  onChange: (theme: Theme) => void;
}

/** 亮色图标 */
function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" className="size-3.5">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4" strokeLinecap="round" />
    </svg>
  );
}

/** 暗色图标 */
function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" className="size-3.5">
      <path d="M20 14.4A8.4 8.4 0 0 1 9.6 4a8.4 8.4 0 1 0 10.4 10.4Z" strokeLinejoin="round" />
    </svg>
  );
}

const OPTIONS = [
  { value: "light", label: "亮色", Icon: SunIcon },
  { value: "dark", label: "暗色", Icon: MoonIcon },
] as const;

/** 亮暗切换：写 html.dark，令牌随即生效 */
export function ThemeToggle({ theme, onChange }: ThemeToggleProps) {
  return (
    <div
      role="group"
      aria-label="主题"
      className="flex items-center gap-0.5 rounded-full border border-[var(--star-border)] bg-[var(--star-surface)] p-0.5"
    >
      {OPTIONS.map(({ value, label, Icon }) => {
        const active = theme === value;
        return (
          <button
            key={value}
            type="button"
            onClick={() => onChange(value)}
            aria-pressed={active}
            title={label}
            className={cn(
              "inline-flex size-7 items-center justify-center rounded-full transition-colors duration-[var(--star-duration)]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
              active
                ? "bg-[var(--star-surface-2)] text-[var(--star-fg)]"
                : "text-[var(--star-fg-3)] hover:text-[var(--star-fg)]",
            )}
          >
            <Icon />
            <span className="sr-only">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
