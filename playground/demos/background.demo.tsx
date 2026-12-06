import { Background, type BackgroundDensity, type BackgroundFade, type BackgroundPattern } from "@heikeson/starui";

const PATTERNS: BackgroundPattern[] = ["dot", "grid", "ray", "gradient"];
const DENSITIES: BackgroundDensity[] = ["sparse", "medium", "dense"];
const FADES: BackgroundFade[] = ["none", "radial", "linear"];

function Swatch({
  pattern,
  density,
  fade,
}: {
  pattern: BackgroundPattern;
  density: BackgroundDensity;
  fade: BackgroundFade;
}) {
  return (
    <div className="relative flex h-24 items-center justify-center overflow-hidden rounded-[var(--star-radius-sm)] border border-[var(--star-border)] bg-[var(--star-surface)]">
      <Background pattern={pattern} density={density} fade={fade} />
      <span className="relative text-xs font-medium text-[var(--star-fg-2)]">
        {pattern} / {density} / {fade}
      </span>
    </div>
  );
}

/** 背景：4 种图案 × 3 档密度 × 3 种渐隐，纯 CSS。 */
export function BackgroundDemo() {
  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {PATTERNS.map((pattern) => (
          <Swatch key={pattern} pattern={pattern} density="medium" fade="none" />
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {DENSITIES.map((density) => (
          <Swatch key={density} pattern="grid" density={density} fade="none" />
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {FADES.map((fade) => (
          <Swatch key={fade} pattern="dot" density="medium" fade={fade} />
        ))}
      </div>
    </div>
  );
}
