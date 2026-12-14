import { cn } from "@heikeson/starui";
import { useI18n } from "../i18n";

/** 预览宽度档位：前三档为像素值，full 为不限宽 */
export type ViewportId = "320" | "768" | "1024" | "full";

interface ViewportSwitchProps {
  value: ViewportId;
  onChange: (value: ViewportId) => void;
}

/** 视口切换：只改预览容器的 max-width，不缩放、不改 iframe */
export function ViewportSwitch({ value, onChange }: ViewportSwitchProps) {
  const { t } = useI18n();
  const options: { value: ViewportId; label: string; title: string }[] = [
    { value: "320", label: "320", title: t("窄屏 320px", "Narrow 320px") },
    { value: "768", label: "768", title: t("平板 768px", "Tablet 768px") },
    { value: "1024", label: "1024", title: t("桌面 1024px", "Desktop 1024px") },
    { value: "full", label: t("全宽", "Full"), title: t("撑满预览区", "Fill preview area") },
  ];

  return (
    <div
      role="group"
      aria-label={t("预览视口宽度", "Preview viewport width")}
      className="hidden items-center gap-0.5 rounded-full border border-[var(--star-border)] bg-[var(--star-surface)] p-0.5 md:flex"
    >
      {options.map((option) => {
        const active = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={active}
            title={option.title}
            className={cn(
              "inline-flex h-7 min-w-8 items-center justify-center rounded-full px-2 text-[11px] font-medium tabular-nums",
              "transition-colors duration-[var(--star-duration)]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
              active
                ? "bg-[var(--star-surface-2)] text-[var(--star-fg)]"
                : "text-[var(--star-fg-3)] hover:text-[var(--star-fg)]",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
