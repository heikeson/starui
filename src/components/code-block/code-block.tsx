"use client";

import { useMemo, useState, type HTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import { ScrollArea } from "../scroll-area";

/** 代码语言 */
export type CodeLanguage = "tsx" | "ts" | "bash" | "json" | "css";

/** 代码块主题 */
export type CodeBlockTheme = "dark" | "light";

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
  /** 主题，默认 dark */
  theme?: CodeBlockTheme;
  /** 显示行号，默认 true */
  lineNumbers?: boolean;
  /** 长行换行，默认 false */
  wrap?: boolean;
  /** 显示复制按钮，默认 true */
  copyable?: boolean;
  /** 高亮行号（1 起） */
  highlight?: number[];
  /** 最大高度，超出滚动 */
  maxHeight?: string;
  /** 文件名或标题 */
  title?: string;
}

const TOKEN_CLASS: Record<CodeBlockTheme, Record<CodeToken["type"], string>> = {
  dark: {
    plain: "",
    keyword: "text-[var(--star-code-keyword)]",
    string: "text-[var(--star-code-string)]",
    comment: "text-[var(--star-code-comment)] italic",
    number: "text-[var(--star-code-number)]",
    tag: "text-[var(--star-code-tag)]",
  },
  light: {
    plain: "",
    keyword: "text-[var(--star-primary)]",
    string: "text-[var(--star-success)]",
    comment: "text-[var(--star-fg-3)] italic",
    number: "text-[var(--star-warning)]",
    tag: "text-[var(--star-danger)]",
  },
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
  wrap = false,
  copyable = true,
  highlight = [],
  maxHeight = "24rem",
  title,
  ...props
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const lines = useMemo(() => code.replace(/\n$/, "").split("\n"), [code]);
  const highlighted = new Set(highlight);

  async function copy() {
    try {
      await navigator.clipboard?.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      data-code-theme={theme}
      data-language={language}
      className={cn(
        "overflow-hidden rounded-[var(--star-radius-lg)] border shadow-[var(--star-shadow-card)]",
        theme === "dark"
          ? "border-[var(--star-code-border)] bg-[var(--star-code-bg)] text-[var(--star-code-fg)]"
          : "border-[var(--star-border)] bg-[var(--star-surface-2)] text-[var(--star-fg)]",
        className,
      )}
      {...props}
    >
      {title || copyable ? (
        <div className="flex items-center justify-between gap-3 border-b border-current/10 px-4 py-2.5">
          <span
            className={cn(
              "truncate text-xs font-medium",
              theme === "dark" ? "text-[var(--star-code-muted)]" : "opacity-70",
            )}
          >
            {title ?? language}
          </span>
          {copyable ? (
            <button
              type="button"
              onClick={() => void copy()}
              className={cn(
                "rounded-[var(--star-radius-sm)] px-2 py-1 text-xs",
                "transition-[color,background-color,opacity] duration-[var(--star-duration-fast)] ease-[var(--star-ease-standard)]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]",
                theme === "dark"
                  ? "text-[var(--star-code-muted)] hover:bg-[var(--star-code-highlight)] hover:text-[var(--star-code-fg)]"
                  : "opacity-70 hover:bg-[var(--star-surface-3)] hover:opacity-100",
                copied &&
                  (theme === "dark"
                    ? "text-[var(--star-code-string)]"
                    : "text-[var(--star-success)] opacity-100"),
              )}
            >
              <span className="inline-flex items-center gap-1">
                {copied ? (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    aria-hidden="true"
                    className="size-3"
                  >
                    <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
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

      <ScrollArea orientation="both" maxHeight={maxHeight} className="w-full">
        <pre
          className={cn(
            "min-w-full p-4 text-xs leading-6",
            wrap ? "whitespace-pre-wrap break-words" : "whitespace-pre",
          )}
        >
          <code>
            {lines.map((line, lineIndex) => (
              <span
                key={lineIndex}
                data-highlight={highlighted.has(lineIndex + 1) ? "true" : undefined}
                className={cn(
                  "grid grid-cols-[auto_1fr] gap-4 rounded-[var(--star-radius-xs)] px-1",
                  highlighted.has(lineIndex + 1) &&
                    (theme === "dark"
                      ? "bg-[var(--star-code-highlight)]"
                      : "bg-[var(--star-primary)]/10"),
                )}
              >
                {lineNumbers ? (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "select-none text-right tabular-nums",
                      theme === "dark"
                        ? "text-[var(--star-code-muted)] opacity-60"
                        : "opacity-35",
                    )}
                  >
                    {lineIndex + 1}
                  </span>
                ) : null}
                <span>
                  {tokenizeCode(line, language).map((token, tokenIndex) => (
                    <span key={tokenIndex} className={TOKEN_CLASS[theme][token.type]}>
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
  );
}
