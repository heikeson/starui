import { useState } from "react";
import { Button, Cursor, type CursorSize, type CursorVariant } from "@heikeson/starui";
import { useI18n } from "../../i18n";

const VARIANTS: CursorVariant[] = ["dot", "ring", "underline", "crosshair"];
const SIZES: CursorSize[] = ["sm", "md", "lg"];

/** 自定义光标：4 种形态 × 3 档尺寸，可开拖尾与差值混合。 */
export function CursorDemo() {
  const { t } = useI18n();
  const [on, setOn] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("ring");
  const [size, setSize] = useState<CursorSize>("md");
  const [trail, setTrail] = useState(false);
  const [difference, setDifference] = useState(false);

  return (
    <div className="flex flex-col gap-5">
      {on ? (
        <Cursor
          variant={variant}
          size={size}
          trail={trail ? "on" : "off"}
          blendMode={difference ? "difference" : "normal"}
        />
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" type={on ? "primary" : "default"} onClick={() => setOn((value) => !value)}>
          {on ? t("关闭光标", "Disable cursor") : t("开启光标", "Enable cursor")}
        </Button>
        {VARIANTS.map((item) => (
          <Button
            key={item}
            size="sm"
            type={variant === item ? "primary" : "default"}
            onClick={() => setVariant(item)}
          >
            {item}
          </Button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {SIZES.map((item) => (
          <Button
            key={item}
            size="sm"
            type={size === item ? "primary" : "default"}
            onClick={() => setSize(item)}
          >
            {item}
          </Button>
        ))}
        <Button size="sm" type={trail ? "primary" : "default"} onClick={() => setTrail((value) => !value)}>
          {t("拖尾", "Trail")}
        </Button>
        <Button
          size="sm"
          type={difference ? "primary" : "default"}
          onClick={() => setDifference((value) => !value)}
        >
          {t("差值混合", "Difference blend")}
        </Button>
      </div>

      <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
        {t(
          "只叠加装饰层，不隐藏原生光标；触屏与减弱动效下自动不渲染。",
          "Only adds a decorative layer without hiding the native cursor; automatically not rendered on touch devices or with reduced motion.",
        )}
      </p>
    </div>
  );
}
