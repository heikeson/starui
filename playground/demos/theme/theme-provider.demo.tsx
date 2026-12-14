import { useState } from "react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  STAR_PALETTES,
  ThemeProvider,
} from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 配色自定义：在子树根节点覆盖 --star-* 令牌，作用域内所有组件跟着换色。 */
export function ThemeProviderDemo() {
  const { t } = useI18n();
  const [activeScope, setActiveScope] = useState("violet");

  return (
    <div className="pg-demo-grid">
      <ThemeProvider
        palette="indigo"
        tokens={{
          primary: "#6d5cef",
          "primary-hover": "#5d4bdc",
          "primary-fg": "#ffffff",
          "primary-soft": "#efedff",
          ring: "rgb(109 92 239 / 0.35)",
        }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>{t("预设 + 局部覆盖", "Preset + local overrides")}</CardTitle>
              <Badge variant="primary">palette + tokens</Badge>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 text-sm text-[var(--star-fg-2)]">
            <p>
              {t(
                "palette 选靛蓝，再用 tokens 把主色微调到紫罗兰；覆盖项优先。",
                "Choose indigo via palette, then fine-tune the primary color to violet with tokens; overrides take precedence.",
              )}
            </p>
            <div className="flex gap-2">
              <Button size="sm">{t("主要操作", "Primary action")}</Button>
              <Button size="sm" variant="outline">
                {t("次要", "Secondary")}
              </Button>
            </div>
          </CardContent>
        </Card>
      </ThemeProvider>

      <div className="[grid-column:1/-1]">
        <div className="mb-3 flex flex-wrap gap-2">
          {["violet", "amber", "teal"].map((scope) => (
            <Button
              key={scope}
              size="sm"
              type={activeScope === scope ? "primary" : "default"}
              onClick={() => setActiveScope(scope)}
            >
              {scope}
            </Button>
          ))}
        </div>
        <ThemeProvider
          activeScope={activeScope}
          scopes={[
            { name: "violet", palette: "indigo" },
            { name: "amber", palette: "amber" },
            { name: "teal", palette: "teal" },
          ]}
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>{t("并联主题", "Parallel themes")}</CardTitle>
                <Badge variant="primary">activeScope={activeScope}</Badge>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 text-sm text-[var(--star-fg-2)]">
              <p>
                {t(
                  "scopes 一次注册多套预设，切换 activeScope 只改 data 属性。",
                  "scopes registers multiple presets at once; switching activeScope only changes a data attribute.",
                )}
              </p>
              <div className="flex gap-2">
                <Button size="sm">{t("主要操作", "Primary action")}</Button>
                <Button size="sm" variant="outline">
                  {t("次要", "Secondary")}
                </Button>
              </div>
            </CardContent>
          </Card>
        </ThemeProvider>
      </div>

      <ThemeProvider
        colorScheme="dark"
        tokens={{ primary: "#f59e0b", "primary-hover": "#fbbf24", "primary-fg": "#1c1917" }}
        darkTokens={{ primary: "#fbbf24", "primary-fg": "#1c1917", bg: "#0c0a09" }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>{t("暗色 + 琥珀", "Dark + amber")}</CardTitle>
              <Badge variant="primary">colorScheme</Badge>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 text-sm text-[var(--star-fg-2)]">
            <p>
              {t(
                "colorScheme=\"dark\" 加 .dark 类；darkTokens 只在暗色作用域生效。",
                "colorScheme=\"dark\" adds the .dark class; darkTokens only apply within the dark scope.",
              )}
            </p>
            <div className="flex gap-2">
              <Button size="sm">{t("主要操作", "Primary action")}</Button>
              <Button size="sm" variant="secondary">
                {t("次要", "Secondary")}
              </Button>
            </div>
          </CardContent>
        </Card>
      </ThemeProvider>

      <div className="[grid-column:1/-1]">
        <div className="mb-3 flex items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
              Presets
            </p>
            <p className="mt-1 text-sm font-semibold">{t("内置配色", "Built-in palettes")}</p>
          </div>
          <span className="text-[10px] tabular-nums text-[var(--star-fg-3)]">
            {t(`${STAR_PALETTES.length} 套`, `${STAR_PALETTES.length} palettes`)}
          </span>
        </div>
        <div className="grid gap-2 [grid-template-columns:repeat(auto-fit,minmax(5.5rem,1fr))]">
          {STAR_PALETTES.map((palette) => (
            <ThemeProvider key={palette} palette={palette} className="contents">
              <div className="rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-2.5">
                <span className="grid size-7 place-items-center rounded-[7px] bg-[var(--star-primary)] text-[10px] font-semibold text-[var(--star-primary-fg)]">
                  S
                </span>
                <p className="mt-2 text-xs font-medium">{palette}</p>
                <div className="mt-2 flex gap-1">
                  <span className="h-1.5 w-4 rounded-full bg-[var(--star-primary)]" />
                  <span className="h-1.5 w-4 rounded-full bg-[var(--star-surface-2)]" />
                  <span className="h-1.5 w-4 rounded-full bg-[var(--star-border-strong)]" />
                </div>
              </div>
            </ThemeProvider>
          ))}
        </div>
      </div>
    </div>
  );
}
