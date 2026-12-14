import { memo, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  BUILTIN_STYLE_PACKS,
  STAR_PALETTES,
  STAR_SHAPES,
  ThemeProvider,
  revealOriginOf,
  useStylePacks,
  type RevealOrigin,
  type StarPaletteName,
  type StarShape,
  type StarStylePack,
  type StarSurface,
  cn,
} from "@heikeson/starui";
import { blueprintStylePack } from "../style-packs/blueprint";
import { useI18n } from "../i18n";

/** 预览页支持的配色选择 */
export type PaletteSelection = StarPaletteName | "custom";

interface ThemeStudioProps {
  /** 当前明暗主题，用于让色板预览也显示对应亮暗值 */
  theme: "light" | "dark";
  /** 当前配色 */
  palette: PaletteSelection;
  /** 自定义主色 */
  customAccent: string;
  /** 当前圆角形状预设 */
  shape: StarShape;
  /** 当前表面风格 */
  surface: StarSurface;
  /** 选择预设或自定义 */
  onPaletteChange: (palette: PaletteSelection, origin: RevealOrigin) => void;
  /** 修改自定义主色 */
  onCustomAccentChange: (color: string, origin: RevealOrigin) => void;
  /** 切换圆角形状 */
  onShapeChange: (shape: StarShape) => void;
  /** 切换表面风格 */
  onSurfaceChange: (surface: StarSurface) => void;
  /** 面板是否展开；展开时订阅材质包列表，收起后保持稳定 */
  open: boolean;
  onOpenChange: (open: boolean) => void;
  className?: string;
}

const SHAPE_META: Record<
  StarShape,
  { label: string; labelEn: string; hint: string; preview: string }
> = {
  default: { label: "默认", labelEn: "Default", hint: "7 / 10 / 14", preview: "10px" },
  sharp: { label: "硬朗", labelEn: "Sharp", hint: "3 / 5 / 7", preview: "5px" },
  soft: { label: "柔和", labelEn: "Soft", hint: "10 / 14 / 20", preview: "14px" },
};

const PALETTE_META: Record<
  StarPaletteName,
  { label: string; labelEn: string; hint: string; hintEn: string }
> = {
  teal: { label: "青瓷", labelEn: "Teal", hint: "默认", hintEn: "Default" },
  indigo: { label: "靛蓝", labelEn: "Indigo", hint: "冷静", hintEn: "Calm" },
  amber: { label: "琥珀", labelEn: "Amber", hint: "温暖", hintEn: "Warm" },
  rose: { label: "玫瑰", labelEn: "Rose", hint: "醒目", hintEn: "Bold" },
  forest: { label: "森林", labelEn: "Forest", hint: "自然", hintEn: "Natural" },
  ocean: { label: "海蓝", labelEn: "Ocean", hint: "清爽", hintEn: "Fresh" },
  graphite: { label: "石墨", labelEn: "Graphite", hint: "中性", hintEn: "Neutral" },
};

const HEX_PATTERN = /^#[0-9a-f]{6}$/i;
const EMPTY_PACKS: StarStylePack[] = [];

/** 校验并规范化十六进制颜色 */
export function normalizeAccent(value: string): string | undefined {
  const normalized = value.trim().toLowerCase();
  if (!HEX_PATTERN.test(normalized)) return undefined;
  return normalized;
}

/** 让按钮文字在自定义主色上保持可读 */
function readableOn(hex: string): "black" | "white" {
  const channels = [1, 3, 5].map((offset) => parseInt(hex.slice(offset, offset + 2), 16) / 255);
  const [red, green, blue] = channels.map((channel) =>
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
  ) as [number, number, number];
  const luminance = 0.2126 * red + 0.7152 * green + 0.0722 * blue;
  return luminance > 0.52 ? "black" : "white";
}

/**
 * 由用户主色生成亮暗两套主色令牌。
 * 颜色只来自 color input，且先经正则校验，避免把任意文本写进 style 标签。
 */
export function customAccentCss(value: string): string {
  const color = normalizeAccent(value);
  if (!color) return "";

  return `
:root[data-star-palette="custom"] {
  --star-primary: ${color};
  --star-primary-hover: color-mix(in oklab, ${color} 82%, black);
  --star-primary-fg: ${readableOn(color)};
  --star-primary-soft: color-mix(in oklab, ${color} 13%, var(--star-surface));
  --star-ring: color-mix(in oklab, ${color} 36%, transparent);
  --star-selection: color-mix(in oklab, ${color} 20%, transparent);
}
:root[data-star-palette="custom"].dark {
  --star-primary: color-mix(in oklab, ${color} 68%, white);
  --star-primary-hover: color-mix(in oklab, ${color} 82%, white);
  --star-primary-fg: black;
  --star-primary-soft: color-mix(in oklab, ${color} 22%, var(--star-surface));
  --star-ring: color-mix(in oklab, ${color} 42%, transparent);
  --star-selection: color-mix(in oklab, ${color} 28%, transparent);
}`.trim();
}

/** 把点击或键盘事件换算成径向揭幕的原点（换算逻辑来自库，不在这里再写一份） */
const eventOrigin = revealOriginOf;

/**
 * 配色工作室
 * 每个预设用 ThemeProvider 局部套用，因此色板本身就是真实的令牌预览；
 * 自定义颜色只在 dev 里注入已校验的十六进制值。
 */
export const ThemeStudio = memo(function ThemeStudio({
  theme,
  palette,
  customAccent,
  shape,
  surface,
  onPaletteChange,
  onCustomAccentChange,
  onShapeChange,
  onSurfaceChange,
  open,
  onOpenChange,
  className,
}: ThemeStudioProps) {
  const { isEn, t } = useI18n();
  const surfaceRef = useRef(surface);
  surfaceRef.current = surface;
  const onSurfaceChangeRef = useRef(onSurfaceChange);
  onSurfaceChangeRef.current = onSurfaceChange;
  const { packs, register, unregister } = useStylePacks();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);
  const panelId = useId();
  const [anchor, setAnchor] = useState({ top: 64, right: 16, maxHeight: 560 });
  const active = palette === "custom" ? undefined : PALETTE_META[palette];
  const visiblePacks = open ? packs : EMPTY_PACKS;
  const surfaceOptions = [
    {
      id: "default",
      label: t("默认", "Default"),
      hint: t("描边 + 轻投影", "Border + subtle shadow"),
      pack: undefined,
    },
    ...visiblePacks.map((pack) => ({
      id: pack.id,
      label: localizedPackLabel(pack),
      hint: localizedPackHint(pack),
      pack,
    })),
  ];
  const hasBlueprint = visiblePacks.some((pack) => pack.id === blueprintStylePack.id);

  /**
   * 按当前语言取样式包名称；英文缺失时回落中文名称。
   * @param pack 样式包元数据
   * @returns 当前语言下的名称
   */
  function localizedPackLabel(pack: StarStylePack): string {
    return isEn ? (pack.labelEn ?? pack.label) : pack.label;
  }

  /**
   * 按当前语言取样式包一句话说明；英文或中文说明缺失时回落包 id。
   * @param pack 样式包元数据
   * @returns 当前语言下的说明
   */
  function localizedPackHint(pack: StarStylePack): string {
    if (isEn) return pack.descriptionEn ?? pack.description ?? pack.id;
    return pack.description ?? pack.id;
  }

  function removePack(id: string) {
    unregister(id);
    if (surfaceRef.current === id) onSurfaceChangeRef.current("default");
  }

  function restoreBuiltins() {
    for (const pack of BUILTIN_STYLE_PACKS) register(pack);
  }

  function toggleBlueprint() {
    if (hasBlueprint) removePack(blueprintStylePack.id);
    else register(blueprintStylePack);
  }

  // 打开后聚焦面板，关闭后归还触发器；Esc 在捕获阶段截断，避免同时清空页面搜索。
  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) triggerRef.current?.focus();
      wasOpenRef.current = false;
      return;
    }

    wasOpenRef.current = true;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      onOpenChange(false);
    }

    document.addEventListener("keydown", handleKeyDown, true);
    return () => document.removeEventListener("keydown", handleKeyDown, true);
  }, [onOpenChange, open]);

  // 顶栏带 backdrop-filter，会成为 fixed 的包含块；面板必须 portal 到 body 才能相对视口定位。
  useLayoutEffect(() => {
    if (!open) return;

    function measure() {
      const rect = triggerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const top = rect.bottom + 8;
      setAnchor({
        top,
        right: Math.max(16, window.innerWidth - rect.right),
        // 面板展开样式包列表后会变高；按视口剩余空间限制高度，超出部分在面板内滚动。
        maxHeight: Math.max(240, Math.min(640, window.innerHeight - top - 16)),
      });
    }

    measure();
    panelRef.current?.focus();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [open]);

  function select(next: PaletteSelection, event: React.MouseEvent<HTMLButtonElement>) {
    onPaletteChange(next, eventOrigin(event));
    onOpenChange(false);
  }

  return (
    <div className={cn("relative", className)}>
      <button
        ref={triggerRef}
        type="button"
        aria-label={t("配色方案", "Color palette")}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls={open ? panelId : undefined}
        onClick={() => onOpenChange(!open)}
        className={cn(
          "inline-flex h-8 items-center gap-2 rounded-full border border-[var(--star-border)]",
          "bg-[var(--star-surface)] px-2.5 text-[11px] font-medium text-[var(--star-fg-2)]",
          "transition-[border-color,color,background-color] duration-[var(--star-duration)]",
          "hover:border-[var(--star-border-strong)] hover:text-[var(--star-fg)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
        )}
      >
        {palette === "custom" ? (
          <span
            aria-hidden="true"
            className="size-3 rounded-full border border-black/10"
            style={{ backgroundColor: customAccent }}
          />
        ) : (
          <span
            aria-hidden="true"
            className="size-3 rounded-full bg-[var(--star-primary)] ring-2 ring-[var(--star-primary-soft)]"
          />
        )}
        <span className="hidden md:inline">
          {active ? (isEn ? active.labelEn : active.label) : t("自定义", "Custom")}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "hidden text-[9px] text-[var(--star-fg-3)] transition-transform duration-[var(--star-duration)] md:inline",
            open && "rotate-180",
          )}
        >
          ▾
        </span>
      </button>

      {open
        ? createPortal(
          <>
          <button
            type="button"
            aria-label={t("关闭配色方案", "Close color palette")}
            aria-hidden="true"
            tabIndex={-1}
            className="fixed inset-0 z-40 cursor-default"
            onClick={() => onOpenChange(false)}
          />
          <div
            ref={panelRef}
            id={panelId}
            role="dialog"
            aria-modal="true"
            aria-label={t("配色方案", "Color palette")}
            tabIndex={-1}
            data-star-scroll=""
            onKeyDown={(event) => {
              if (event.key !== "Tab") return;
              const focusable = Array.from(
                event.currentTarget.querySelectorAll<HTMLElement>(
                  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
                ),
              );
              const first = focusable[0];
              const last = focusable[focusable.length - 1];
              if (!first || !last) {
                event.preventDefault();
                return;
              }
              if (
                event.shiftKey &&
                (document.activeElement === first || document.activeElement === event.currentTarget)
              ) {
                event.preventDefault();
                last.focus();
              } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
              }
            }}
            style={
              {
                "--pg-palette-top": `${anchor.top}px`,
                "--pg-palette-right": `${anchor.right}px`,
                "--pg-palette-max-height": `${anchor.maxHeight}px`,
              } as React.CSSProperties
            }
            className={cn(
              "pg-theme-studio fixed inset-x-0 bottom-0 z-50 max-h-[min(88dvh,40rem)] overflow-y-auto",
              "overscroll-contain overflow-x-hidden",
              "rounded-t-[var(--star-radius-lg)] border-t border-[var(--star-border)]",
              "bg-[var(--star-surface)] p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]",
              "text-[var(--star-fg)] shadow-[var(--star-shadow-float)]",
              "sm:inset-x-auto sm:bottom-auto sm:right-[var(--pg-palette-right)] sm:top-[var(--pg-palette-top)] sm:w-[18rem]",
              "sm:max-h-[var(--pg-palette-max-height)] sm:overflow-y-auto sm:rounded-[var(--star-radius-lg)] sm:border sm:p-3 sm:pb-3",
            )}
          >
            <div className="mb-3 flex items-end justify-between gap-2 px-1">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
                  Palette
                </p>
                <p className="mt-1 text-sm font-semibold">
                  {t("选择组件配色", "Choose component palette")}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label={t("关闭", "Close")}
                className="inline-flex size-7 items-center justify-center rounded-full text-[var(--star-fg-3)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
              >
                ×
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {STAR_PALETTES.map((id) => {
                const selected = palette === id;
                const meta = PALETTE_META[id];
                return (
                  <ThemeProvider
                    key={id}
                    palette={id}
                    colorScheme={theme}
                    className="contents"
                  >
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={(event) => select(id, event)}
                      className={cn(
                        "group relative flex items-center gap-2 rounded-[var(--star-radius-sm)] border px-2.5 py-2 text-left",
                        "transition-[border-color,background-color] duration-[var(--star-duration)]",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                        selected
                          ? "border-[var(--star-primary)] bg-[var(--star-primary-soft)]"
                          : "border-[var(--star-border)] bg-[var(--star-surface)] hover:border-[var(--star-border-strong)] hover:bg-[var(--star-surface-2)]",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="grid size-7 shrink-0 place-items-center rounded-[7px] bg-[var(--star-primary)] text-[10px] font-semibold text-[var(--star-primary-fg)]"
                      >
                        S
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-medium">
                          {isEn ? meta.labelEn : meta.label}
                        </span>
                        <span className="block truncate text-[9px] text-[var(--star-fg-3)]">
                          {isEn ? meta.hintEn : meta.hint}
                        </span>
                      </span>
                      {selected ? (
                        <span aria-hidden="true" className="ml-auto text-[10px] text-[var(--star-primary)]">
                          ✓
                        </span>
                      ) : null}
                    </button>
                  </ThemeProvider>
                );
              })}
            </div>

            <div className="mt-3 border-t border-[var(--star-border)] pt-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium">{t("自定义主色", "Custom accent")}</p>
                  <p className="mt-0.5 text-[9px] text-[var(--star-fg-3)]">
                    {t(
                      "自动生成亮暗、hover、soft 与焦点环",
                      "Generates light/dark, hover, soft and focus ring automatically",
                    )}
                  </p>
                </div>
                <div
                  className={cn(
                    "flex items-center gap-2 rounded-[var(--star-radius-sm)] border p-1",
                    palette === "custom"
                      ? "border-[var(--star-primary)] bg-[var(--star-primary-soft)]"
                      : "border-[var(--star-border)]",
                  )}
                >
                  <input
                    type="color"
                    value={customAccent}
                    aria-label={t("自定义主色", "Custom accent")}
                    onChange={(event) => {
                      const color = normalizeAccent(event.target.value);
                      if (!color) return;
                      onCustomAccentChange(color, eventOrigin(event));
                    }}
                    className="size-6 cursor-pointer rounded-[5px] border-0 bg-transparent p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
                  />
                  <code className="pr-1 text-[10px] uppercase tabular-nums text-[var(--star-fg-2)]">
                    {customAccent}
                  </code>
                </div>
              </div>
            </div>

            <div className="mt-3 border-t border-[var(--star-border)] pt-3">
              <div className="px-1">
                <p className="text-xs font-medium">{t("圆角风格", "Corner shape")}</p>
                <p className="mt-0.5 text-[9px] text-[var(--star-fg-3)]">
                  {t(
                    "预设值由样式包维护，也可以用 ThemeProvider 的 design.radius 覆盖",
                    "Presets are maintained by style packs and can be overridden via ThemeProvider's design.radius",
                  )}
                </p>
              </div>
              <div
                role="radiogroup"
                aria-label={t("圆角风格", "Corner shape")}
                className="mt-2 grid grid-cols-3 gap-1.5"
              >
                {STAR_SHAPES.map((id) => {
                  const meta = SHAPE_META[id];
                  const selected = shape === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => onShapeChange(id)}
                      className={cn(
                        "flex flex-col items-start gap-1.5 rounded-[var(--star-radius-sm)] border px-2 py-2 text-left",
                        "transition-[border-color,background-color] duration-[var(--star-duration)]",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                        selected
                          ? "border-[var(--star-primary)] bg-[var(--star-primary-soft)]"
                          : "border-[var(--star-border)] bg-[var(--star-surface)] hover:border-[var(--star-border-strong)] hover:bg-[var(--star-surface-2)]",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="size-6 border border-[var(--star-border-strong)] bg-[var(--star-surface)]"
                        style={{ borderRadius: meta.preview }}
                      />
                      <span className="text-[11px] font-medium">
                        {isEn ? meta.labelEn : meta.label}
                      </span>
                      <span className="text-[9px] tabular-nums text-[var(--star-fg-3)]">
                        {meta.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-3 border-t border-[var(--star-border)] pt-3">
              <div className="px-1">
                <p className="text-xs font-medium">{t("表面风格", "Surface style")}</p>
                <p className="mt-0.5 text-[9px] text-[var(--star-fg-3)]">
                  {t(
                    "样式包绘制纸纹、墨线、网格与角标，并接管对应组件的描边与圆角",
                    "Style packs draw paper, ink, grids and corner marks, and take over component borders and radii",
                  )}
                </p>
              </div>
              <div
                role="radiogroup"
                aria-label={t("表面风格", "Surface style")}
                className="mt-2 grid grid-cols-2 gap-1.5"
              >
                {surfaceOptions.map((option) => {
                  const selected = surfaceRef.current === option.id;
                  const swatchStyle = option.pack
                    ? ({
                        "--pg-swatch-bg":
                          option.pack.design?.colors?.surface ??
                          option.pack.design?.colors?.bg,
                        "--pg-swatch-border":
                          option.pack.design?.colors?.["border-strong"] ??
                          option.pack.design?.colors?.border,
                        "--pg-swatch-primary": option.pack.design?.colors?.primary,
                        "--pg-swatch-accent": option.pack.design?.colors?.warning,
                        "--pg-swatch-text": option.pack.design?.colors?.fg,
                        "--pg-swatch-light": option.pack.design?.vars?.["neu-light"],
                        "--pg-swatch-dark": option.pack.design?.vars?.["neu-dark"],
                      } as React.CSSProperties)
                    : undefined;
                  return (
                    <ThemeProvider
                      key={option.id}
                      surface={option.id}
                      colorScheme={option.pack?.tone === "dark" ? "dark" : undefined}
                      className="contents"
                    >
                      <button
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => onSurfaceChangeRef.current(option.id)}
                        className={cn(
                          "flex items-center gap-2 rounded-[var(--star-radius-sm)] border px-2 py-2 text-left",
                          "transition-[border-color,background-color] duration-[var(--star-duration)]",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                          selected
                            ? "border-[var(--star-primary)] bg-[var(--star-primary-soft)]"
                            : "border-[var(--star-border)] bg-[var(--star-surface)] hover:border-[var(--star-border-strong)] hover:bg-[var(--star-surface-2)]",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          data-surface={option.id}
                          style={swatchStyle}
                          className="pg-surface-swatch size-7 shrink-0"
                        />
                        <span className="min-w-0">
                          <span className="block truncate text-[11px] font-medium">
                            {option.label}
                          </span>
                          <span className="block truncate text-[9px] text-[var(--star-fg-3)]">
                            {option.hint}
                          </span>
                        </span>
                      </button>
                    </ThemeProvider>
                  );
                })}
              </div>
            </div>

            <div className="mt-3 border-t border-[var(--star-border)] pt-3">
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-[var(--star-radius-sm)] px-1 py-1 text-xs font-medium text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)] [&::-webkit-details-marker]:hidden">
                  <span>
                    {t(
                      `样式包管理 · ${packs.length} 个`,
                      `Style packs · ${packs.length}`,
                    )}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[9px] font-normal text-[var(--star-fg-3)] group-open:hidden"
                  >
                    {t("展开", "Expand")}
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden text-[9px] font-normal text-[var(--star-fg-3)] group-open:inline"
                  >
                    {t("收起", "Collapse")}
                  </span>
                </summary>
                <div className="mt-2 space-y-1.5">
                  {packs.length ? (
                    packs.map((pack) => (
                      <div
                        key={pack.id}
                        className="flex min-w-0 items-center gap-2 rounded-[var(--star-radius-sm)] border border-[var(--star-border)] bg-[var(--star-surface)] px-2 py-1.5"
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[11px] font-medium">
                            {localizedPackLabel(pack)}
                          </span>
                          <span className="block truncate font-mono text-[9px] text-[var(--star-fg-3)]">
                            {pack.id} · {pack.builtin ? t("内置", "Built-in") : t("自定义", "Custom")} ·{" "}
                            <span
                              title={
                                pack.tone === "dark"
                                  ? t(
                                      "只提供暗色令牌，亮色模式下仍按暗色渲染",
                                      "Provides dark tokens only; still renders dark in light mode",
                                    )
                                  : pack.tone === "light"
                                    ? t(
                                        "只提供亮色令牌，暗色模式下仍按亮色渲染",
                                        "Provides light tokens only; still renders light in dark mode",
                                      )
                                    : t(
                                        "亮色与暗色各有独立令牌",
                                        "Separate tokens for light and dark",
                                      )
                              }
                              className={
                                pack.tone === "dark"
                                  ? "text-[var(--star-danger)]"
                                  : pack.tone === "light"
                                    ? "text-[var(--star-warning)]"
                                    : "text-[var(--star-success)]"
                              }
                            >
                              {pack.tone === "dark"
                                ? t("暗色专用", "Dark only")
                                : pack.tone === "light"
                                  ? t("亮色专用", "Light only")
                                  : t("亮暗兼得", "Light & dark")}
                            </span>
                          </span>
                        </span>
                        <button
                          type="button"
                          aria-label={t(
                            `移除 ${pack.label} 样式包`,
                            `Remove ${localizedPackLabel(pack)} style pack`,
                          )}
                          onClick={() => removePack(pack.id)}
                          className="inline-flex size-6 shrink-0 items-center justify-center rounded-full text-[var(--star-fg-3)] transition-colors hover:bg-[var(--star-danger-soft)] hover:text-[var(--star-danger)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
                        >
                          ×
                        </button>
                      </div>
                    ))
                  ) : (
                    <p className="px-1 py-2 text-[10px] text-[var(--star-fg-3)]">
                      {t(
                        "当前没有可用样式包，恢复内置后即可继续切换。",
                        "No style packs available; restore built-ins to switch again.",
                      )}
                    </p>
                  )}
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={restoreBuiltins}
                    className="rounded-[var(--star-radius-sm)] border border-[var(--star-border)] px-2 py-1 text-[10px] text-[var(--star-fg-2)] transition-colors hover:border-[var(--star-border-strong)] hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
                  >
                    {t("恢复内置", "Restore built-ins")}
                  </button>
                  <button
                    type="button"
                    onClick={toggleBlueprint}
                    className="rounded-[var(--star-radius-sm)] border border-dashed border-[var(--star-border-strong)] px-2 py-1 text-[10px] text-[var(--star-fg-2)] transition-colors hover:border-[var(--star-info)] hover:bg-[var(--star-info-soft)] hover:text-[var(--star-info)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
                  >
                    {hasBlueprint ? t("移除蓝图包", "Remove blueprint pack") : t("添加蓝图包", "Add blueprint pack")}
                  </button>
                </div>
              </details>
            </div>

            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="text-[9px] text-[var(--star-fg-3)]">
                {active
                  ? t(
                      `当前 · ${active.label}`,
                      `Current · ${active.labelEn}`,
                    )
                  : t("当前 · 自定义", "Current · Custom")}
              </span>
              <button
                type="button"
                onClick={(event) => select("teal", event)}
                className="rounded-[var(--star-radius-sm)] px-2 py-1 text-[10px] text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
              >
                {t("恢复默认配色", "Reset to default palette")}
              </button>
            </div>
          </div>
          </>,
          document.body,
        )
        : null}
    </div>
  );
}, (previous, next) =>
  previous.theme === next.theme &&
  previous.palette === next.palette &&
  previous.customAccent === next.customAccent &&
  previous.shape === next.shape &&
  (!next.open || previous.surface === next.surface) &&
  previous.open === next.open &&
  previous.className === next.className &&
  previous.onPaletteChange === next.onPaletteChange &&
  previous.onCustomAccentChange === next.onCustomAccentChange &&
  previous.onShapeChange === next.onShapeChange &&
  previous.onSurfaceChange === next.onSurfaceChange &&
  previous.onOpenChange === next.onOpenChange,
);
