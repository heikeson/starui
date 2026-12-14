import { useState } from "react";
import { Progress } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 进度条：可拖动调节，附静态读数。 */
export function ProgressDemo() {
  const { t } = useI18n();
  const [value, setValue] = useState(42);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-xs text-[var(--star-fg-2)]">
          <span>{t("上传进度", "Upload progress")}</span>
          <span className="tabular-nums">{value}%</span>
        </div>
        <Progress value={value} label={t("上传进度", "Upload progress")} />
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(event) => setValue(Number(event.target.value))}
          aria-label={t("调整上传进度", "Adjust upload progress")}
          className="mt-1 w-full accent-[var(--star-primary)]"
        />
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-[var(--star-fg-3)]">{t("配额 24%", "Quota 24%")}</span>
          <Progress value={24} label={t("配额使用 24%", "Quota usage 24%")} />
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-[var(--star-fg-3)]">{t("配额已满", "Quota full")}</span>
          <Progress value={100} label={t("配额已满", "Quota full")} />
        </div>
      </div>

      <div className="pg-demo-grid-sm">
        <div className="flex flex-col gap-3">
          <Progress
            value={36}
            size="sm"
            tone="success"
            showInfo
            label={t("小号成功", "Small success")}
          />
          <Progress
            value={58}
            size="md"
            tone="warning"
            wave
            showInfo
            label={t("中号警告", "Medium warning")}
          />
          <Progress
            value={82}
            size="lg"
            tone="danger"
            showInfo
            label={t("大号危险", "Large danger")}
          />
          <Progress
            value={64}
            tone="primary"
            duration={800}
            showInfo
            infoFormat={(current, max) => `${current} / ${max}`}
            label={t("自定义读数", "Custom readout")}
          />
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <Progress
            variant="circle"
            value={72}
            size="sm"
            showInfo
            label={t("圆环小号", "Circle small")}
          />
          <Progress
            variant="circle"
            value={72}
            size="md"
            tone="success"
            showInfo
            label={t("圆环中号", "Circle medium")}
          />
          <Progress
            variant="circle"
            value={72}
            size="lg"
            tone="warning"
            showInfo
            label={t("圆环大号", "Circle large")}
          />
        </div>
      </div>
    </div>
  );
}
