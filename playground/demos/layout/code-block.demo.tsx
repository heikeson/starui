import { useState } from "react";
import {
  CodeBlock,
  type CodeBlockTheme,
  type CodeStyleSelection,
} from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 生成示例代码里的按钮文案 */
function tsxCode(label: string): string {
  return `import { Button } from "@heikeson/starui";

export function Save() {
  return <Button type="primary">${label}</Button>;
}`;
}

const BASH = `npm install @heikeson/starui
npm run verify`;

const JSON_CODE = `{
  "name": "starui",
  "private": false,
  "version": "0.5.0"
}`;

const CSS = `@theme {
  --star-primary: #4f46e5;
  --star-radius-md: 10px;
}`;

/** 生成超长单行示例，用同一句文案重复三次 */
function longLine(clause: string): string {
  return `const message = "${clause.repeat(3)}";`;
}

const CODE_STYLE_OPTIONS = [
  { id: "midnight", label: "午夜", labelEn: "Midnight", tone: "dark" },
  { id: "paper", label: "纸张", labelEn: "Paper", tone: "light" },
  { id: "terminal", label: "终端", labelEn: "Terminal", tone: "dark" },
  { id: "sketch", label: "手绘", labelEn: "Sketch", tone: "light" },
  { id: "github-dark", label: "GitHub 暗", labelEn: "GitHub Dark", tone: "dark" },
  { id: "github-light", label: "GitHub 亮", labelEn: "GitHub Light", tone: "light" },
  { id: "nord", label: "Nord", labelEn: "Nord", tone: "dark" },
  { id: "dracula", label: "Dracula", labelEn: "Dracula", tone: "dark" },
  { id: "solarized-dark", label: "Solarized 暗", labelEn: "Solarized Dark", tone: "dark" },
  { id: "solarized-light", label: "Solarized 亮", labelEn: "Solarized Light", tone: "light" },
  { id: "monokai", label: "Monokai", labelEn: "Monokai", tone: "dark" },
  { id: "rose-pine", label: "Rosé Pine", labelEn: "Rosé Pine", tone: "dark" },
] as const;

const THEME_OPTIONS: Array<{ id: CodeBlockTheme; label: string; labelEn: string }> = [
  { id: "light", label: "亮色", labelEn: "Light" },
  { id: "dark", label: "暗色", labelEn: "Dark" },
  { id: "auto", label: "自动", labelEn: "Auto" },
];

/** 按材质主题映射：手绘走纸片、科技走终端、像素走 Monokai */
const SURFACE_MAP: Record<string, string> = {
  sketch: "sketch",
  tech: "terminal",
  pixel: "monokai",
  brutal: "github-dark",
  neumorphic: "nord",
  organic: "solarized-light",
  plain: "paper",
};

/** 代码块：默认换行、横向滚动、语言、行号 / 复制开关、高亮行、主题模式与代码样式包。 */
export function CodeBlockDemo() {
  const { t, isEn } = useI18n();
  const [themeMode, setThemeMode] = useState<CodeBlockTheme>("auto");
  const [codeStyle, setCodeStyle] = useState<string>("");
  const [mode, setMode] = useState<"manual" | "theme" | "surface">("manual");
  const selectedStyle = codeStyle
    ? CODE_STYLE_OPTIONS.find((option) => option.id === codeStyle)
    : undefined;
  const selection: CodeStyleSelection | undefined =
    mode === "manual"
      ? codeStyle || undefined
      : mode === "theme"
        ? { light: "github-light", dark: "github-dark" }
        : { light: "paper", dark: "midnight", surface: SURFACE_MAP };

  const tsx = tsxCode(t("保存", "Save"));
  const longLineCode = longLine(
    t(
      "这是一条很长的日志，用来演示代码块横向滚动，不会再把右侧内容裁掉。",
      "This is a very long log line, used to demo horizontal scrolling in a code block without clipping the right side.",
    ),
  );
  const modeOptions = [
    { id: "manual", label: t("手动指定", "Manual") },
    { id: "theme", label: t("按亮暗", "By light/dark") },
    { id: "surface", label: t("按材质主题", "By style pack") },
  ];

  return (
    <div className="flex flex-col gap-4">
      <CodeBlock title="save.tsx" code={tsx} highlight={[3]} />
      <div className="pg-demo-grid">
        <CodeBlock title="terminal" code={BASH} language="bash" theme="light" lineNumbers={false} />
        <CodeBlock title="package.json" code={JSON_CODE} language="json" copyable={false} />
      </div>
      <CodeBlock
        title="theme.css"
        code={CSS}
        language="css"
        theme="light"
        wrap
        maxHeight="8rem"
        highlight={[2, 3]}
      />
      <div className="pg-demo-grid">
        <div className="flex min-w-0 flex-col gap-2">
          <p className="text-[11px] font-medium text-[var(--star-fg-2)]">
            {t(
              "默认换行 · 自动高度（maxHeight=false）",
              "Wrap by default · auto height (maxHeight=false)",
            )}
          </p>
          <CodeBlock title="wrapped.ts" code={longLineCode} maxHeight={false} />
        </div>
        <div className="flex min-w-0 flex-col gap-2">
          <p className="text-[11px] font-medium text-[var(--star-fg-2)]">
            {t("wrap=false · 横向延伸 + 6rem 封顶", "wrap=false · horizontal scroll, capped at 6rem")}
          </p>
          <CodeBlock title="scroll.ts" code={longLineCode} wrap={false} maxHeight="6rem" />
        </div>
      </div>
      <div className="pg-demo-grid">
        <div className="flex min-w-0 flex-col gap-2">
          <p className="text-[11px] font-medium text-[var(--star-fg-2)]">
            {t("封顶自动高度 · maxHeight=\"5rem\"", "Capped auto height · maxHeight=\"5rem\"")}
          </p>
          <CodeBlock title="capped.ts" code={longLineCode} maxHeight="5rem" />
        </div>
        <div className="flex min-w-0 flex-col gap-2">
          <p className="text-[11px] font-medium text-[var(--star-fg-2)]">
            {t("短内容 · 不撑满 maxHeight", "Short content · does not fill maxHeight")}
          </p>
          <CodeBlock title="short.ts" code={tsx} maxHeight="14rem" />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[11px] font-medium text-[var(--star-fg-2)]">
            {t("选择方式", "Selection mode")}
          </span>
          <div className="flex flex-wrap items-center gap-1">
            {modeOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={mode === option.id}
                onClick={() => setMode(option.id as typeof mode)}
                className={
                  mode === option.id
                    ? "rounded-[var(--star-radius-full)] bg-[var(--star-fg)] px-2.5 py-1 text-[11px] text-[var(--star-bg)]"
                    : "rounded-[var(--star-radius-full)] border border-[var(--star-border)] px-2.5 py-1 text-[11px] text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]"
                }
              >
                {option.label}
              </button>
            ))}
          </div>
          <span className="text-[11px] text-[var(--star-fg-3)]">
            {mode === "manual"
              ? t("字符串 id，固定一套", "A string id, one fixed set")
              : mode === "theme"
                ? t("亮色 → GitHub 亮，暗色 → GitHub 暗", "Light → GitHub Light, dark → GitHub Dark")
                : t(
                    "材质包命中优先，否则回落到亮暗映射",
                    "Style pack wins when matched, otherwise falls back to the light/dark map",
                  )}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[11px] font-medium text-[var(--star-fg-2)]">
            {t("明暗模式", "Theme mode")}
          </span>
          <div className="flex flex-wrap items-center gap-1">
            {THEME_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={themeMode === option.id}
                onClick={() => setThemeMode(option.id)}
                className={
                  themeMode === option.id
                    ? "rounded-[var(--star-radius-full)] bg-[var(--star-fg)] px-2.5 py-1 text-[11px] text-[var(--star-bg)]"
                    : "rounded-[var(--star-radius-full)] border border-[var(--star-border)] px-2.5 py-1 text-[11px] text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]"
                }
              >
                {isEn ? option.labelEn : option.label}
              </button>
            ))}
          </div>
          <span className="text-[11px] text-[var(--star-fg-3)]">
            {themeMode === "auto"
              ? t("跟随预览站右上角与系统偏好", "Follows the preview site switcher and OS preference")
              : t("固定明暗", "Fixed light/dark")}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[11px] font-medium text-[var(--star-fg-2)]">
            {t("代码样式包", "Code style pack")}
          </span>
          <button
            type="button"
            aria-pressed={codeStyle === ""}
            onClick={() => setCodeStyle("")}
            disabled={mode !== "manual"}
            className={
              mode !== "manual"
                ? "rounded-[var(--star-radius-full)] border border-[var(--star-border)] px-2.5 py-1 text-[11px] text-[var(--star-fg-3)] opacity-50"
                : codeStyle === ""
                ? "rounded-[var(--star-radius-full)] bg-[var(--star-fg)] px-2.5 py-1 text-[11px] text-[var(--star-bg)]"
                : "rounded-[var(--star-radius-full)] border border-[var(--star-border)] px-2.5 py-1 text-[11px] text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]"
            }
          >
            {t("按主题", "By theme")}
          </button>
          {CODE_STYLE_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={codeStyle === option.id}
              onClick={() => setCodeStyle(option.id)}
              disabled={mode !== "manual"}
              title={t(
                option.tone === "dark" ? "暗色样式" : "亮色样式",
                option.tone === "dark" ? "Dark style" : "Light style",
              )}
              className={
                mode !== "manual"
                  ? "rounded-[var(--star-radius-full)] border border-[var(--star-border)] px-2.5 py-1 text-[11px] text-[var(--star-fg-3)] opacity-50"
                  : codeStyle === option.id
                  ? "rounded-[var(--star-radius-full)] bg-[var(--star-fg)] px-2.5 py-1 text-[11px] text-[var(--star-bg)]"
                  : "rounded-[var(--star-radius-full)] border border-[var(--star-border)] px-2.5 py-1 text-[11px] text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]"
              }
            >
              {isEn ? option.labelEn : option.label}
            </button>
          ))}
        </div>
        <CodeBlock
          title={`${
            mode === "manual"
              ? selectedStyle
                ? isEn
                  ? selectedStyle.labelEn
                  : selectedStyle.label
                : t("跟随主题", "Follow theme")
              : mode === "theme"
                ? t("按亮暗", "By light/dark")
                : t("按材质主题", "By style pack")
          }.tsx`}
          code={tsx}
          theme={themeMode}
          codeStyle={selection}
          highlight={[3]}
        />
        <p className="text-[11px] leading-5 text-[var(--star-fg-3)]">
          {t(
            "切换右上角材质包，代码块会自动换用该材质对应的代码样式；未配置的材质回落到",
            "Switch the style pack in the top-right corner and the code block swaps to that material's code style; unmapped materials fall back to",
          )}
          <code className="mx-1 rounded-[var(--star-radius-xs)] bg-[var(--star-surface-2)] px-1">
            light / dark
          </code>
          {t("映射。", "mapping.")}
        </p>
      </div>
    </div>
  );
}
