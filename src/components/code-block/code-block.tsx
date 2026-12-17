"use client";

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type RefObject,
} from "react";
import { cn } from "../../lib/cn";
import { escapeStyleContent } from "../../lib/css-text";
import { ScrollArea } from "../scroll-area";
import { CheckGlyph } from "../icon/glyphs";
import { codeStylePackCss, type CodeStylePack } from "./code-style-pack";
import {
  BUILTIN_CODE_STYLE_PACKS,
  DEFAULT_CODE_STYLE,
} from "./code-style-packs";
import { useOptionalCodeStylePacks } from "./code-style-provider";

/** 代码语言 */
export type CodeLanguage = "tsx" | "ts" | "bash" | "json" | "css";

/** 代码块主题 */
export type CodeBlockTheme = "light" | "dark" | "auto";

/** 解析后的实际主题 */
export type ResolvedCodeBlockTheme = Exclude<CodeBlockTheme, "auto">;

/** 代码样式来源，用于调试与钩子观察 */
export type CodeStyleSource = "explicit" | "surface" | "light" | "dark" | "theme";

/** 代码样式选择：字符串，或按亮暗 / 材质主题映射 */
export type CodeStyleSelection =
  | string
  | {
      /** 亮色宿主下使用的代码样式包 id */
      light?: string;
      /** 暗色宿主下使用的代码样式包 id */
      dark?: string;
      /** 按最近一层 `data-star-surface` 材质包 id 映射，优先级高于亮暗 */
      surface?: Record<string, string>;
    };

function readHostTheme(scope?: Element | null): ResolvedCodeBlockTheme {
  if (typeof document === "undefined") return "light";
  const scoped = scope?.closest(".dark, .light, [data-theme='dark'], [data-theme='light']");
  if (scoped) {
    if (scoped.classList.contains("dark") || scoped.getAttribute("data-theme") === "dark") {
      return "dark";
    }
    if (scoped.classList.contains("light") || scoped.getAttribute("data-theme") === "light") {
      return "light";
    }
  }
  const root = document.documentElement;
  if (root.classList.contains("dark") || root.dataset.theme === "dark") return "dark";
  if (root.classList.contains("light") || root.dataset.theme === "light") return "light";
  if (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }
  return "light";
}

function readHostSurface(scope?: Element | null): string | undefined {
  if (typeof document === "undefined") return undefined;
  const scoped = scope?.closest("[data-star-surface]");
  const value = scoped?.getAttribute("data-star-surface") ?? document.documentElement.dataset.starSurface;
  return value || undefined;
}

function useResolvedCodeTheme(
  theme: CodeBlockTheme,
  scopeRef: RefObject<HTMLDivElement | null>,
): ResolvedCodeBlockTheme {
  const [hostTheme, setHostTheme] = useState<ResolvedCodeBlockTheme>("light");

  // 每次渲染后同步读一次宿主标记：主题类可能由外部直接写在 html 上，
  // 没有可依赖的 prop 变化；setState 带相等判断，不会形成无限更新。
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useLayoutEffect(() => {
    if (theme !== "auto") return;
    const next = readHostTheme(scopeRef.current);
    setHostTheme((current) => (current === next ? current : next));
  });

  useEffect(() => {
    if (theme !== "auto") return;
    const scope = scopeRef.current?.closest(
      ".dark, .light, [data-theme='dark'], [data-theme='light']",
    );
    const sync = () => setHostTheme(readHostTheme(scopeRef.current));
    sync();

    const media =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-color-scheme: dark)")
        : null;
    media?.addEventListener?.("change", sync);

    const observer =
      typeof MutationObserver === "undefined" ? null : new MutationObserver(sync);
    const options: MutationObserverInit = {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    };
    observer?.observe(document.documentElement, options);
    if (scope && scope !== document.documentElement) observer?.observe(scope, options);

    return () => {
      media?.removeEventListener?.("change", sync);
      observer?.disconnect();
    };
  }, [theme, scopeRef]);

  return theme === "auto" ? hostTheme : theme;
}

function useHostSurface(scopeRef: RefObject<HTMLDivElement | null>): string | undefined {
  const [surface, setSurface] = useState<string | undefined>(undefined);

  // 材质包 id 同样可能由外层 data-star-surface 直接改动，理由同上。
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useLayoutEffect(() => {
    const next = readHostSurface(scopeRef.current);
    setSurface((current) => (current === next ? current : next));
  });

  useEffect(() => {
    const sync = () => setSurface(readHostSurface(scopeRef.current));
    const target = scopeRef.current?.closest("[data-star-surface]");
    const observer =
      typeof MutationObserver === "undefined" ? null : new MutationObserver(sync);
    const options: MutationObserverInit = {
      attributes: true,
      attributeFilter: ["data-star-surface"],
    };
    observer?.observe(document.documentElement, options);
    if (target && target !== document.documentElement) observer?.observe(target, options);
    return () => observer?.disconnect();
  }, [scopeRef]);

  return surface;
}

/**
 * 解析代码样式选择
 * 顺序：材质主题映射 > 当前亮暗 > 交给调用方回退到主题默认包。
 * @param selection 字符串或映射对象
 * @param theme 实际亮暗
 * @param surface 最近一层材质包 id
 * @returns 命中的包 id 与来源
 */
export function resolveCodeStyleSelection(
  selection: CodeStyleSelection | undefined,
  theme: ResolvedCodeBlockTheme,
  surface?: string,
): { id?: string; source: CodeStyleSource } {
  if (selection == null || selection === "") return { source: "theme" };
  if (typeof selection === "string") return { id: selection, source: "explicit" };
  const bySurface = surface ? selection.surface?.[surface] : undefined;
  if (bySurface) return { id: bySurface, source: "surface" };
  const byTheme = theme === "light" ? selection.light : selection.dark;
  if (byTheme) return { id: byTheme, source: theme };
  return { source: "theme" };
}

/** 代码片段 */
export interface CodeToken {
  type: "plain" | "keyword" | "string" | "comment" | "number" | "tag";
  value: string;
}

const KEYWORDS: Record<CodeLanguage, string[]> = {
  tsx: [
    "import", "from", "export", "default", "const", "let", "var", "function", "return",
    "if", "else", "for", "while", "interface", "type", "extends", "as", "new", "true",
    "false", "null", "undefined", "async", "await",
  ],
  ts: [
    "import", "from", "export", "default", "const", "let", "var", "function", "return",
    "if", "else", "for", "while", "interface", "type", "extends", "as", "new", "true",
    "false", "null", "undefined", "async", "await",
  ],
  bash: ["git", "npm", "pnpm", "npx", "cd", "ls", "rm", "cp", "mv", "echo", "export", "if", "then", "fi"],
  json: ["true", "false", "null"],
  css: ["@media", "@layer", "@theme", "var", "calc", "color-mix"],
};

/**
 * 轻量分词
 * 只识别注释、字符串、数字与关键字；不追求完整语法树，保证零解析依赖。
 * @param code 源码
 * @param language 语言
 * @returns 分词结果
 */
export function tokenizeCode(code: string, language: CodeLanguage): CodeToken[] {
  const keywords = new Set(KEYWORDS[language]);
  const pattern = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_$][\w$-]*\b)/g;
  const tokens: CodeToken[] = [];
  let cursor = 0;

  for (const match of code.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > cursor) tokens.push({ type: "plain", value: code.slice(cursor, index) });
    const value = match[0];
    let type: CodeToken["type"] = "plain";
    if (value.startsWith("//") || value.startsWith("/*") || value.startsWith("#")) type = "comment";
    else if (/^["'`]/.test(value)) type = "string";
    else if (/^\d/.test(value)) type = "number";
    else if (keywords.has(value)) type = "keyword";
    tokens.push({ type, value });
    cursor = index + value.length;
  }

  if (cursor < code.length) tokens.push({ type: "plain", value: code.slice(cursor) });
  return tokens;
}

/** 代码块属性 */
export interface CodeBlockProps extends HTMLAttributes<HTMLDivElement> {
  /** 源码 */
  code: string;
  /** 语言，默认 tsx */
  language?: CodeLanguage;
  /** 主题，默认 dark；auto 跟随宿主 .dark / data-theme 与系统偏好 */
  theme?: CodeBlockTheme;
  /** 显示行号，默认 true */
  lineNumbers?: boolean;
  /** 长行自动换行，默认 true；传 false 时横向滚动 */
  wrap?: boolean;
  /** 显示复制按钮，默认 true */
  copyable?: boolean;
  /** 高亮行号（1 起） */
  highlight?: number[];
  /**
   * 最大高度，默认 `24rem`；只封顶，内容不足时容器自动收缩，超出才出现纵向滚动条。
   * 传 `false` 表示不封顶，完全按内容自动高度。
   */
  maxHeight?: string | false;
  /** 文件名或标题 */
  title?: string;
  /**
   * 代码样式包 id，或按亮暗 / 材质主题映射：
   * `{ light, dark, surface: { sketch: "sketch" } }`。
   * 优先级：材质主题映射 > 当前亮暗 > 主题默认（paper / midnight）。
   */
  codeStyle?: CodeStyleSelection;
}

const TOKEN_CLASS: Record<CodeToken["type"], string> = {
  plain: "",
  keyword: "text-[var(--star-code-keyword)]",
  string: "text-[var(--star-code-string)]",
  comment: "text-[var(--star-code-comment)] italic",
  number: "text-[var(--star-code-number)]",
  tag: "text-[var(--star-code-tag)]",
};

/**
 * 代码块
 * 内置轻量分词与复制，不依赖 Prism；滚动条复用 ScrollArea。
 * @param props 源码、语言、主题与展示开关
 * @returns 代码块
 */
export function CodeBlock({
  className,
  code,
  language = "tsx",
  theme = "dark",
  lineNumbers = true,
  wrap = true,
  copyable = true,
  highlight = [],
  maxHeight = "24rem",
  title,
  codeStyle,
  ...props
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const scopeRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const lines = useMemo(() => code.replace(/\n$/, "").split("\n"), [code]);
  // 分词结果跟行、语言绑定：每次渲染重新分词会让长代码块的复制态切换也走一遍词法
  const tokenLines = useMemo(
    () => lines.map((line) => tokenizeCode(line, language)),
    [lines, language],
  );

  useEffect(
    () => () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    },
    [],
  );
  const highlighted = new Set(highlight);
  const resolvedTheme = useResolvedCodeTheme(theme, scopeRef);
  const hostSurface = useHostSurface(scopeRef);
  const codeStyleContext = useOptionalCodeStylePacks();
  const availablePacks: CodeStylePack[] =
    codeStyleContext?.packs ?? [...BUILTIN_CODE_STYLE_PACKS];
  const themeStyle = resolvedTheme === "light" ? "paper" : DEFAULT_CODE_STYLE;
  const selection = resolveCodeStyleSelection(codeStyle, resolvedTheme, hostSurface);
  const requestedStyle = selection.id ?? themeStyle;
  const activePack =
    availablePacks.find((pack) => pack.id === requestedStyle) ??
    availablePacks.find((pack) => pack.id === themeStyle) ??
    availablePacks.find((pack) => pack.id === DEFAULT_CODE_STYLE) ??
    availablePacks[0];
  const styleId = activePack?.id ?? DEFAULT_CODE_STYLE;
  const packTheme = activePack?.tone ?? resolvedTheme;
  const injectedCss =
    !codeStyleContext && activePack ? codeStylePackCss(activePack) : "";
  const resolvedMaxHeight = maxHeight === false ? undefined : maxHeight;

  async function copy() {
    try {
      await navigator.clipboard?.writeText(code);
      setCopied(true);
      // 连点复制时先清掉上一个反馈定时器，避免叠加；卸载时由 effect 清理
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => {
        copyTimerRef.current = null;
        setCopied(false);
      }, 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      <div
        ref={scopeRef}
        data-star-code-block=""
        data-star-motion=""
        data-star-code-style={styleId}
        data-code-theme={packTheme}
        data-code-theme-mode={theme}
        data-code-style-source={selection.source}
        data-code-surface={hostSurface}
        data-language={language}
        className={cn(
          "w-full min-w-0 self-start overflow-hidden rounded-[var(--star-code-radius)] border border-[var(--star-code-border)]",
          "bg-[var(--star-code-bg)] text-[var(--star-code-fg)] shadow-[var(--star-code-shadow)]",
          className,
        )}
        {...props}
      >
        {title || copyable ? (
          <div
            data-star-code-toolbar=""
            className="flex items-center justify-between gap-3 border-b border-[var(--star-code-border)] px-4 py-2.5"
          >
            <span
              data-star-code-title=""
              className="min-w-0 flex-1 truncate text-xs font-medium text-[var(--star-code-muted)]"
            >
              {title ?? language}
            </span>
            {copyable ? (
              <button
                type="button"
                data-star-code-copy=""
                data-star-code-copy-button=""
                onClick={() => void copy()}
                className={cn(
                  "shrink-0 whitespace-nowrap rounded-[var(--star-radius-sm)] px-2 py-1 text-xs",
                  "transition-[color,background-color,opacity] duration-[var(--star-duration-fast)] ease-[var(--star-ease-standard)]",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                  "text-[var(--star-code-muted)] hover:bg-[var(--star-code-highlight)] hover:text-[var(--star-code-fg)]",
                  copied && "text-[var(--star-code-string)]",
                )}
              >
                <span className="inline-flex items-center gap-1">
                  {copied ? (
                    <CheckGlyph className="size-3" strokeWidth={2.2} />
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                      className="size-3"
                    >
                      <rect x="8" y="8" width="11" height="11" rx="2" />
                      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
                    </svg>
                  )}
                  {copied ? "已复制" : "复制"}
                </span>
              </button>
            ) : null}
          </div>
        ) : null}

        <ScrollArea
          data-star-code-scroll=""
          orientation={wrap ? "vertical" : "both"}
          maxHeight={resolvedMaxHeight}
          size="thin"
          tabIndex={0}
          className="w-full"
        >
          <pre
            data-star-code-pre=""
            className={cn(
              "min-w-full p-4 text-xs leading-6 [font-family:var(--star-code-font)]",
              wrap
                ? "w-full whitespace-pre-wrap break-words [overflow-wrap:anywhere]"
                : "w-max whitespace-pre",
            )}
          >
            <code data-star-code-content="">
              {tokenLines.map((tokens, lineIndex) => (
                <span
                  key={lineIndex}
                  data-star-code-line=""
                  data-highlight={highlighted.has(lineIndex + 1) ? "true" : undefined}
                  className={cn(
                    "grid grid-cols-[auto_1fr] gap-4 rounded-[var(--star-radius-xs)] px-1",
                    highlighted.has(lineIndex + 1) && "bg-[var(--star-code-highlight)]",
                  )}
                >
                  {lineNumbers ? (
                    <span
                      aria-hidden="true"
                      className="select-none text-right tabular-nums text-[var(--star-code-muted)] opacity-60"
                    >
                      {lineIndex + 1}
                    </span>
                  ) : null}
                  <span
                    className={cn(
                      wrap && "min-w-0 break-words [overflow-wrap:anywhere]",
                    )}
                  >
                    {tokens.map((token, tokenIndex) => (
                      <span key={tokenIndex} className={TOKEN_CLASS[token.type]}>
                        {token.value}
                      </span>
                    ))}
                  </span>
                </span>
              ))}
            </code>
          </pre>
        </ScrollArea>
      </div>
      {injectedCss ? (
        <style
          data-star-code-style-pack={styleId}
          dangerouslySetInnerHTML={{
            __html: escapeStyleContent(injectedCss),
          }}
        />
      ) : null}
    </>
  );
}
