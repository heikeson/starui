import { useState } from "react";
import { Button, RouteProgress, Segmented, Tag } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 路由进度条：受控、延迟淡入、收尾补满与上下方向切换。 */
export function RouteProgressDemo() {
  const { t } = useI18n();
  const [active, setActive] = useState(false);
  const [position, setPosition] = useState<"top" | "bottom">("top");

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={() => setActive((value) => !value)}>
          {active ? t("结束导航", "End navigation") : t("开始导航", "Start navigation")}
        </Button>
        <Tag color={active ? "info" : "default"}>{active ? "running" : "idle"}</Tag>
        <Segmented
          size="sm"
          options={[
            { value: "top", label: t("顶部", "Top") },
            { value: "bottom", label: t("底部", "Bottom") },
          ]}
          value={position}
          onValueChange={(value) => setPosition(value as "top" | "bottom")}
        />
      </div>

      <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
        {t(
          "默认贴视口顶部，层级取 `--star-z-progress`（高于吸顶导航），不会被站点头部盖住；切到「底部」才贴视口下沿。条本身 `pointer-events-none` 且 `aria-hidden`，不进读屏也不拦点击；导航在 100ms 内结束就完全不出现，避免预取命中时闪一下。",
          "Defaults to the top of the viewport with z-index from `--star-z-progress` (above sticky navigation), so it is not covered by the site header; switch to Bottom to attach to the bottom edge. The bar itself is `pointer-events-none` and `aria-hidden`, hidden from screen readers and never blocks clicks; if navigation finishes within 100ms it never appears, avoiding a flash on prefetch hits.",
        )}
      </p>

      <span className="text-xs text-[var(--star-fg-3)]">
        position={position} · delay=100 · speed=8000 · tone=primary
      </span>

      <RouteProgress active={active} position={position} />
    </div>
  );
}
