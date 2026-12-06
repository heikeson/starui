import { cn } from "@heikeson/starui";

/** 主题取值，与 tokens.css 中的 `.dark` 选择器对应 */
export type Theme = "light" | "dark";

/** 主题切换的动画原点，供页面做径向揭幕 */
export interface ThemeOrigin {
  x: number;
  y: number;
}

interface ThemeToggleProps {
  theme: Theme;
  onChange: (theme: Theme, origin: ThemeOrigin) => void;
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
  function select(next: Theme, event: React.MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    // 键盘触发时 click 的坐标是 0，用按钮中心替代，让径向动画仍从控件出发
    const pointer = event.detail > 0 && event.clientX > 0 && event.clientY > 0;
    onChange(next, {
      x: pointer ? event.clientX : rect.left + rect.width / 2,
      y: pointer ? event.clientY : rect.top + rect.height / 2,
    });
  }

  return (
    <div
      role="group"
      aria-label="主题"
      className="relative flex items-center gap-0.5 overflow-hidden rounded-full border border-[var(--star-border)] bg-[var(--star-surface)] p-0.5"
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute bottom-0.5 left-0.5 top-0.5 w-7 rounded-full bg-[var(--star-surface-2)]",
          "transition-transform duration-[var(--star-duration-slow)] ease-[var(--star-ease-out)]",
          "motion-reduce:transition-none",
          theme === "dark" ? "translate-x-[30px]" : "translate-x-0",
        )}
      />
      {OPTIONS.map(({ value, label, Icon }) => {
        const active = theme === value;
        return (
          <button
            key={value}
            type="button"
            onClick={(event) => select(value, event)}
            aria-pressed={active}
            title={label}
            className={cn(
              "relative z-10 inline-flex size-7 items-center justify-center rounded-full",
              "transition-[color,transform] duration-[var(--star-duration-slow)] ease-[var(--star-ease-out)]",
              "motion-reduce:transition-none active:scale-95",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
              active ? "text-[var(--star-fg)]" : "text-[var(--star-fg-3)] hover:text-[var(--star-fg)]",
            )}
          >
            <span
              className={cn(
                "inline-flex transition-[transform,opacity] duration-[var(--star-duration-slow)] ease-[var(--star-ease-out)]",
                "motion-reduce:transition-none",
                active
                  ? "rotate-0 scale-100 opacity-100"
                  : value === "light"
                    ? "-rotate-[18deg] scale-90 opacity-65"
                    : "rotate-[18deg] scale-90 opacity-65",
              )}
            >
              <Icon />
            </span>
            <span className="sr-only">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
