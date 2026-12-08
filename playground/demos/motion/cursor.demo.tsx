import { useState } from "react";
import { Button, Cursor, type CursorSize, type CursorVariant } from "@heikeson/starui";

const VARIANTS: CursorVariant[] = ["dot", "ring", "underline", "crosshair"];
const SIZES: CursorSize[] = ["sm", "md", "lg"];

/** 自定义光标：4 种形态 × 3 档尺寸，可开拖尾与差值混合。 */
export function CursorDemo() {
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
          {on ? "关闭光标" : "开启光标"}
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
          拖尾
        </Button>
        <Button
          size="sm"
          type={difference ? "primary" : "default"}
          onClick={() => setDifference((value) => !value)}
        >
          差值混合
        </Button>
      </div>

      <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
        只叠加装饰层，不隐藏原生光标；触屏与减弱动效下自动不渲染。
      </p>
    </div>
  );
}
