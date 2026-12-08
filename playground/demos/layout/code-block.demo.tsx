import { useState } from "react";
import {
  CodeBlock,
  type CodeBlockTheme,
  type CodeStyleSelection,
} from "@heikeson/starui";

const TSX = `import { Button } from "@heikeson/starui";

export function Save() {
  return <Button type="primary">保存</Button>;
}`;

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

const LONG_LINE = `const message = "${"这是一条很长的日志，用来演示代码块横向滚动，不会再把右侧内容裁掉。".repeat(3)}";`;

const CODE_STYLE_OPTIONS = [
  { id: "midnight", label: "午夜", tone: "暗" },
  { id: "paper", label: "纸张", tone: "亮" },
  { id: "terminal", label: "终端", tone: "暗" },
  { id: "sketch", label: "手绘", tone: "亮" },
  { id: "github-dark", label: "GitHub 暗", tone: "暗" },
  { id: "github-light", label: "GitHub 亮", tone: "亮" },
  { id: "nord", label: "Nord", tone: "暗" },
  { id: "dracula", label: "Dracula", tone: "暗" },
  { id: "solarized-dark", label: "Solarized 暗", tone: "暗" },
  { id: "solarized-light", label: "Solarized 亮", tone: "亮" },
  { id: "monokai", label: "Monokai", tone: "暗" },
  { id: "rose-pine", label: "Rosé Pine", tone: "暗" },
] as const;

const THEME_OPTIONS: Array<{ id: CodeBlockTheme; label: string }> = [
  { id: "light", label: "亮色" },
  { id: "dark", label: "暗色" },
  { id: "auto", label: "自动" },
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

  return (
    <div className="flex flex-col gap-4">
      <CodeBlock title="save.tsx" code={TSX} highlight={[3]} />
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
            默认换行 · 自动高度（maxHeight=false）
          </p>
          <CodeBlock title="wrapped.ts" code={LONG_LINE} maxHeight={false} />
        </div>
        <div className="flex min-w-0 flex-col gap-2">
          <p className="text-[11px] font-medium text-[var(--star-fg-2)]">
            wrap=false · 横向延伸 + 6rem 封顶
          </p>
          <CodeBlock title="scroll.ts" code={LONG_LINE} wrap={false} maxHeight="6rem" />
        </div>
      </div>
      <div className="pg-demo-grid">
        <div className="flex min-w-0 flex-col gap-2">
          <p className="text-[11px] font-medium text-[var(--star-fg-2)]">
            封顶自动高度 · maxHeight=&quot;5rem&quot;
          </p>
          <CodeBlock title="capped.ts" code={LONG_LINE} maxHeight="5rem" />
        </div>
        <div className="flex min-w-0 flex-col gap-2">
          <p className="text-[11px] font-medium text-[var(--star-fg-2)]">
            短内容 · 不撑满 maxHeight
          </p>
          <CodeBlock title="short.ts" code={TSX} maxHeight="14rem" />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[11px] font-medium text-[var(--star-fg-2)]">
            选择方式
          </span>
          <div className="flex flex-wrap items-center gap-1">
            {[
              { id: "manual", label: "手动指定" },
              { id: "theme", label: "按亮暗" },
              { id: "surface", label: "按材质主题" },
            ].map((option) => (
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
              ? "字符串 id，固定一套"
              : mode === "theme"
                ? "亮色 → GitHub 亮，暗色 → GitHub 暗"
                : "材质包命中优先，否则回落到亮暗映射"}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[11px] font-medium text-[var(--star-fg-2)]">
            明暗模式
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
                {option.label}
              </button>
            ))}
          </div>
          <span className="text-[11px] text-[var(--star-fg-3)]">
            {themeMode === "auto" ? "跟随预览站右上角与系统偏好" : "固定明暗"}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[11px] font-medium text-[var(--star-fg-2)]">
            代码样式包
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
            按主题
          </button>
          {CODE_STYLE_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={codeStyle === option.id}
              onClick={() => setCodeStyle(option.id)}
              disabled={mode !== "manual"}
              title={`${option.tone}色样式`}
              className={
                mode !== "manual"
                  ? "rounded-[var(--star-radius-full)] border border-[var(--star-border)] px-2.5 py-1 text-[11px] text-[var(--star-fg-3)] opacity-50"
                  : codeStyle === option.id
                  ? "rounded-[var(--star-radius-full)] bg-[var(--star-fg)] px-2.5 py-1 text-[11px] text-[var(--star-bg)]"
                  : "rounded-[var(--star-radius-full)] border border-[var(--star-border)] px-2.5 py-1 text-[11px] text-[var(--star-fg-2)] transition-colors hover:bg-[var(--star-surface-2)] hover:text-[var(--star-fg)]"
              }
            >
              {option.label}
            </button>
          ))}
        </div>
        <CodeBlock
          title={`${
            mode === "manual"
              ? selectedStyle?.label ?? "跟随主题"
              : mode === "theme"
                ? "按亮暗"
                : "按材质主题"
          }.tsx`}
          code={TSX}
          theme={themeMode}
          codeStyle={selection}
          highlight={[3]}
        />
        <p className="text-[11px] leading-5 text-[var(--star-fg-3)]">
          切换右上角材质包，代码块会自动换用该材质对应的代码样式；未配置的材质回落到
          <code className="mx-1 rounded-[var(--star-radius-xs)] bg-[var(--star-surface-2)] px-1">
            light / dark
          </code>
          映射。
        </p>
      </div>
    </div>
  );
}
