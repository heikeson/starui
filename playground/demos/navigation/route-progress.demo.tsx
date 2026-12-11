import { useState } from "react";
import { Button, RouteProgress, Segmented, Tag } from "@heikeson/starui";

/** 路由进度条：受控、延迟淡入、收尾补满与上下方向切换。 */
export function RouteProgressDemo() {
  const [active, setActive] = useState(false);
  const [position, setPosition] = useState<"top" | "bottom">("top");

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={() => setActive((value) => !value)}>
          {active ? "结束导航" : "开始导航"}
        </Button>
        <Tag color={active ? "info" : "default"}>{active ? "running" : "idle"}</Tag>
        <Segmented
          size="sm"
          options={[
            { value: "top", label: "顶部" },
            { value: "bottom", label: "底部" },
          ]}
          value={position}
          onValueChange={(value) => setPosition(value as "top" | "bottom")}
        />
      </div>

      <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
        默认贴视口顶部，层级取 `--star-z-progress`（高于吸顶导航），不会被站点头部盖住；
        切到「底部」才贴视口下沿。条本身 `pointer-events-none` 且 `aria-hidden`，
        不进读屏也不拦点击；导航在 100ms 内结束就完全不出现，避免预取命中时闪一下。
      </p>

      <span className="text-xs text-[var(--star-fg-3)]">
        position={position} · delay=100 · speed=8000 · tone=primary
      </span>

      <RouteProgress active={active} position={position} />
    </div>
  );
}
