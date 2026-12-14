import { Badge, Card, CardContent, CodeBlock, PageHeader } from "@heikeson/starui";
import { useI18n } from "../i18n";

interface GuidePageProps {
  /** 跳到某个组件详情 */
  onNavigate: (id: string) => void;
}

const installCode = `# 任选一种
npm install @heikeson/starui
pnpm add @heikeson/starui
yarn add @heikeson/starui
bun add @heikeson/starui`;

const tailwindCss = `/* app/globals.css —— 已有 Tailwind v4 */
@import "tailwindcss";
@import "@heikeson/starui/styles.css";

/* 相对当前 CSS 文件；让 Tailwind 扫描库产物 */
@source "../node_modules/@heikeson/starui/dist";`;

const standaloneCss = `/* app/globals.css —— 没有 Tailwind */
@import "@heikeson/starui/styles.standalone.css";`;

const tailwindSetup = `# Vite
npm i -D tailwindcss @tailwindcss/vite

# Next.js / PostCSS
npm i -D tailwindcss @tailwindcss/postcss

# 换包管理器：pnpm add -D … / yarn add -D … / bun add -d …`;

const usageCode = `import { Button, Card, CardContent, Switch } from "@heikeson/starui";

export function Demo() {
  return (
    <Card>
      <CardContent className="flex flex-col gap-4">
        <Switch aria-label="自动保存" defaultChecked />
        <Button>保存</Button>
      </CardContent>
    </Card>
  );
}`;

const treeShakeCode = `// 只引单个组件：不会带入 Chart / 日期组件 / 样式包代码
import { Button } from "@heikeson/starui/button";
import { Chart } from "@heikeson/starui/chart";
import { Calendar } from "@heikeson/starui/calendar";`;

const themeCode = `import { ThemeProvider } from "@heikeson/starui";

export function App() {
  return (
    <ThemeProvider palette="indigo" colorScheme="dark">
      <YourApp />
    </ThemeProvider>
  );
}`;

const tokenCode = `/* 只覆盖变量，不改库源码 */
:root {
  --star-primary: #2f6a8f;
  --star-primary-hover: #255a7a;
  --star-radius-md: 12px;
}`;

const stylePackCode = `import { StylePackProvider, sketchStylePack } from "@heikeson/starui";
import "@heikeson/starui/styles.standalone.css";

export function App() {
  return (
    <StylePackProvider packs={[sketchStylePack]}>
      <ThemeProvider surface="sketch">
        <YourApp />
      </ThemeProvider>
    </StylePackProvider>
  );
}`;

const toastCode = `import { ToastProvider, useToast } from "@heikeson/starui";

function Save() {
  const { toast } = useToast();
  return (
    <Button onClick={() => toast({ title: "已保存", variant: "success" })}>
      保存
    </Button>
  );
}

export function App() {
  return (
    <ToastProvider position="bottom-right">
      <Save />
    </ToastProvider>
  );
}`;

function skillPromptFor(url: string, lang: "zh" | "en") {
  if (lang === "en") {
    return `Help me build a form page with save feedback using StarUI. First read the components, style entries and token conventions at ${url}.`;
  }
  return `帮我用 StarUI 写一个带保存反馈的表单页面，先阅读 ${url} 里的组件、样式入口和令牌约定。`;
}

const checklist = [
  {
    zh: "组件有结构没样式：检查是否引入了样式入口；用 styles.css 时确认 @source 指向 node_modules/@heikeson/starui/dist。",
    en: "Component renders without styles: make sure a style entry is imported; with styles.css confirm @source points to node_modules/@heikeson/starui/dist.",
  },
  {
    zh: '暗色不生效：给 html 加 dark 类，或使用 ThemeProvider 的 colorScheme="dark"。',
    en: 'Dark mode not applied: add the dark class to html or use ThemeProvider\'s colorScheme="dark".',
  },
  {
    zh: "两种样式入口不要同时引入；standalone 入口不需要 Tailwind，也不需要 @source。",
    en: "Do not import both style entries at once; the standalone entry needs neither Tailwind nor @source.",
  },
  {
    zh: "弹层被裁切：父级有 overflow: hidden 或 transform 时，优先使用已 portal 的选择器、菜单或对话框。",
    en: "Overlays get clipped: when a parent has overflow: hidden or transform, prefer the portaled select, menu or dialog.",
  },
  {
    zh: "动效不播放：系统开启「减弱动态效果」时组件会主动降级，这是预期行为。",
    en: "Animations do not play: components intentionally degrade when the system enables reduced motion.",
  },
] as const;

/**
 * 预览站「安装与使用」：给首次接入者一条完整路径。
 * 内容与 README 的安装、样式入口、按需引入、主题与技能入口保持一致。
 * @param props 组件详情跳转回调
 * @returns 指南页面
 */
export function GuidePage({ onNavigate }: GuidePageProps) {
  const { lang, t } = useI18n();
  const skillUrl = new URL("skill.md", document.baseURI).href;

  return (
    <article className="pg-page flex flex-col gap-8">
      <PageHeader
        size="lg"
        headingLevel={1}
        breadcrumbs={
          <span className="rounded-full border border-[var(--star-border)] px-2.5 py-1">
            StarUI / {t("安装与使用", "Install & usage")}
          </span>
        }
        title={t("安装、接入与第一条组件", "Install, set up and your first component")}
        description={t(
          "先安装包，再二选一选择样式入口。已有 Tailwind v4 用 styles.css；没有 Tailwind 用 styles.standalone.css，安装后即可渲染。",
          "Install the package, then pick one of two style entries. With Tailwind v4 use styles.css; without Tailwind use styles.standalone.css and it renders right away.",
        )}
        actions={
          <button
            type="button"
            onClick={() => onNavigate("button")}
            className="inline-flex h-8 items-center rounded-[var(--star-radius-sm)] bg-[var(--star-fg)] px-3 text-xs font-medium text-[var(--star-bg)] transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
          >
            {t("看第一个组件", "See the first component")}
          </button>
        }
        meta={
          <>
            <Badge variant="success">React ≥ 18.2</Badge>
            <Badge variant="outline">{t("Tailwind v4 可选", "Tailwind v4 optional")}</Badge>
            <Badge variant="neutral">{t("ESM 子路径", "ESM subpaths")}</Badge>
          </>
        }
      />

      <section aria-labelledby="guide-install" className="flex flex-col gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Install
          </p>
          <h2 id="guide-install" className="mt-1 text-lg font-semibold text-[var(--star-fg)]">
            {t("1 · 安装", "1 · Install")}
          </h2>
        </div>
        <div className="grid min-w-0 gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.8fr)]">
          <CodeBlock
            code={installCode}
            language="bash"
            title={t("终端", "Terminal")}
            maxHeight="200px"
          />
          <Card size="sm" className="h-full">
            <CardContent className="flex h-full flex-col gap-2">
              <h3 className="text-sm font-semibold text-[var(--star-fg)]">
                {t("依赖怎么算", "How dependencies work")}
              </h3>
              <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
                {lang === "en" ? (
                  <>
                    <code className="font-mono text-[var(--star-fg)]">react</code> and{" "}
                    <code className="font-mono text-[var(--star-fg)]">react-dom</code> are peer
                    dependencies and are not installed twice. Tailwind is an optional peer too,
                    needed only when using{" "}
                    <code className="font-mono text-[var(--star-fg)]">styles.css</code>.
                  </>
                ) : (
                  <>
                    <code className="font-mono text-[var(--star-fg)]">react</code> 与{" "}
                    <code className="font-mono text-[var(--star-fg)]">react-dom</code>{" "}
                    是 peer 依赖，不会重复安装。Tailwind 也是 optional peer，只有使用{" "}
                    <code className="font-mono text-[var(--star-fg)]">styles.css</code> 时才需要。
                  </>
                )}
              </p>
              <p className="mt-auto text-[11px] leading-relaxed text-[var(--star-fg-3)]">
                {t(
                  "组件库运行时依赖 motion、recharts、dayjs 等会随包安装；只引基础组件时不会把 Chart、日期组件的代码打进产物。",
                  "Runtime dependencies such as motion, recharts and dayjs are installed with the package; importing only basic components will not bundle Chart or date components.",
                )}
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section aria-labelledby="guide-style" className="flex flex-col gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Styles
          </p>
          <h2 id="guide-style" className="mt-1 text-lg font-semibold text-[var(--star-fg)]">
            {t("2 · 选择样式入口", "2 · Choose a style entry")}
          </h2>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[var(--star-fg-2)]">
            {t(
              "两条入口只能选一条。前者依赖宿主 Tailwind 生成工具类；后者在发布时已扫描 dist，工具类全部预编译，不含 Preflight。",
              "Pick exactly one of the two entries. The first relies on the host Tailwind to generate utilities; the second scans dist at publish time, ships all utilities precompiled and excludes Preflight.",
            )}
          </p>
        </div>

        <div className="overflow-hidden rounded-[var(--star-radius-lg)] border border-[var(--star-border)]">
          <div className="hidden grid-cols-[1.1fr_1.4fr_0.7fr] gap-3 border-b border-[var(--star-border)] bg-[var(--star-surface-2)] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--star-fg-3)] sm:grid">
            <span>{t("宿主项目", "Host project")}</span>
            <span>{t("样式入口", "Style entry")}</span>
            <span>{t("需要 Tailwind", "Needs Tailwind")}</span>
          </div>
          <div className="grid gap-1 border-b border-[var(--star-border)] px-4 py-3 text-xs text-[var(--star-fg-2)] sm:grid-cols-[1.1fr_1.4fr_0.7fr] sm:items-center sm:gap-3">
            <span className="font-medium text-[var(--star-fg)]">
              <span className="mr-1.5 text-[10px] uppercase tracking-[0.12em] text-[var(--star-fg-3)] sm:hidden">
                {t("宿主", "Host")}
              </span>
              {t("已有 Tailwind v4", "Tailwind v4 present")}
            </span>
            <code className="min-w-0 break-all font-mono text-[11px]">
              @heikeson/starui/styles.css
            </code>
            <span>
              <span className="mr-1.5 text-[10px] uppercase tracking-[0.12em] text-[var(--star-fg-3)] sm:hidden">
                Tailwind
              </span>
              {t("是，需 @source", "Yes, needs @source")}
            </span>
          </div>
          <div className="grid gap-1 px-4 py-3 text-xs text-[var(--star-fg-2)] sm:grid-cols-[1.1fr_1.4fr_0.7fr] sm:items-center sm:gap-3">
            <span className="font-medium text-[var(--star-fg)]">
              <span className="mr-1.5 text-[10px] uppercase tracking-[0.12em] text-[var(--star-fg-3)] sm:hidden">
                {t("宿主", "Host")}
              </span>
              {t("没有 Tailwind", "No Tailwind")}
            </span>
            <code className="min-w-0 break-all font-mono text-[11px]">
              @heikeson/starui/styles.standalone.css
            </code>
            <span>
              <span className="mr-1.5 text-[10px] uppercase tracking-[0.12em] text-[var(--star-fg-3)] sm:hidden">
                Tailwind
              </span>
              {t("否，即装即用", "No, works out of the box")}
            </span>
          </div>
        </div>

        <div className="grid min-w-0 gap-3 xl:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-2">
            <p className="text-[11px] font-medium text-[var(--star-fg-2)]">
              {t("A · 已有 Tailwind v4", "A · Existing Tailwind v4")}
            </p>
            <CodeBlock code={tailwindCss} language="css" title="globals.css" maxHeight="180px" />
            <CodeBlock
              code={tailwindSetup}
              language="bash"
              title={t("缺少插件时", "When the plugin is missing")}
              maxHeight="200px"
            />
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <p className="text-[11px] font-medium text-[var(--star-fg-2)]">
              {t("B · 没有 Tailwind", "B · No Tailwind")}
            </p>
            <CodeBlock code={standaloneCss} language="css" title="globals.css" maxHeight="120px" />
            <Card size="sm" className="h-full">
              <CardContent className="flex h-full flex-col gap-2">
                <h3 className="text-sm font-semibold text-[var(--star-fg)]">
                  {t("预编译入口保留什么", "What the precompiled entry keeps")}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
                  {t(
                    "完整 --star-* 令牌、亮暗主题、样式包与最小兼容 reset 都保留；只是不需要宿主再装 Tailwind 或补 @source。",
                    "All --star-* tokens, light/dark themes, style packs and a minimal compatibility reset are kept; the host just does not need Tailwind or @source.",
                  )}
                </p>
                <p className="text-[11px] leading-relaxed text-[var(--star-fg-3)]">
                  {t(
                    "用 pnpm 装包时，node_modules 是符号链接，Tailwind 扫描可能失效且不报错。先搜产物 CSS 里有没有 .items-center；没有就直接换这条入口，或在 .npmrc 加 node-linker=hoisted。",
                    "With pnpm, node_modules is a symlink and Tailwind scanning may silently fail. Check whether .items-center exists in the built CSS; if not, switch to this entry or add node-linker=hoisted to .npmrc.",
                  )}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section aria-labelledby="guide-usage" className="flex flex-col gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Usage
          </p>
          <h2 id="guide-usage" className="mt-1 text-lg font-semibold text-[var(--star-fg)]">
            {t("3 · 使用组件", "3 · Use components")}
          </h2>
        </div>
        <div className="grid min-w-0 gap-3 xl:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-2">
            <p className="text-[11px] font-medium text-[var(--star-fg-2)]">
              {t("最小示例", "Minimal example")}
            </p>
            <CodeBlock code={usageCode} language="tsx" title="Demo.tsx" maxHeight="260px" />
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <p className="text-[11px] font-medium text-[var(--star-fg-2)]">
              {t("按需引入", "Import on demand")}
            </p>
            <CodeBlock
              code={treeShakeCode}
              language="tsx"
              title={t("单组件子路径", "Per-component subpath")}
              maxHeight="160px"
            />
            <Card size="sm">
              <CardContent className="flex flex-col gap-2">
                <h3 className="text-sm font-semibold text-[var(--star-fg)]">
                  {t("子路径约定", "Subpath conventions")}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
                  {t(
                    "子路径只提供 ESM；需要 require() 时继续用根入口。根入口的 ESM 产物也已按 chunk 拆分，bundler 同样可以摇掉未使用组件。",
                    "Subpaths are ESM only; keep using the root entry when require() is needed. The root ESM build is also split by chunk, so bundlers can shake unused components too.",
                  )}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
        <div className="grid min-w-0 gap-3 xl:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-2">
            <p className="text-[11px] font-medium text-[var(--star-fg-2)]">
              {t("Toast / 弹层需要 Provider", "Toast / overlays need a Provider")}
            </p>
            <CodeBlock
              code={toastCode}
              language="tsx"
              title={t("全局反馈", "Global feedback")}
              maxHeight="300px"
            />
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <p className="text-[11px] font-medium text-[var(--star-fg-2)]">
              {t("ThemeProvider / 令牌覆盖", "ThemeProvider / token overrides")}
            </p>
            <CodeBlock code={themeCode} language="tsx" title={t("主题", "Theme")} maxHeight="180px" />
            <CodeBlock
              code={tokenCode}
              language="css"
              title={t("只改变量", "Override variables only")}
              maxHeight="150px"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="guide-style-pack" className="flex flex-col gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Style Packs
          </p>
          <h2 id="guide-style-pack" className="mt-1 text-lg font-semibold text-[var(--star-fg)]">
            {t("4 · 样式包与可编程外观", "4 · Style packs and programmable looks")}
          </h2>
        </div>
        <div className="grid min-w-0 gap-3 xl:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)]">
          <CodeBlock
            code={stylePackCode}
            language="tsx"
            title={t("手绘包示例", "Sketch pack example")}
            maxHeight="280px"
          />
          <Card size="sm" className="h-full">
            <CardContent className="flex h-full flex-col gap-3">
              <h3 className="text-sm font-semibold text-[var(--star-fg)]">
                {t("七套内置材质", "Seven built-in materials")}
              </h3>
              <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
                {t(
                  "plain、sketch、tech、pixel、brutal、neumorphic、organic。包通过 data-star-* 钩子接管外观，组件本身不感知具体风格。",
                  "plain, sketch, tech, pixel, brutal, neumorphic and organic. Packs take over the look through data-star-* hooks; components themselves do not know the specific style.",
                )}
              </p>
              <div className="mt-auto flex flex-wrap gap-1.5">
                {["plain", "sketch", "tech", "pixel", "brutal", "neumorphic", "organic"].map(
                  (pack) => (
                    <span
                      key={pack}
                      className="rounded-full border border-[var(--star-border)] bg-[var(--star-surface-2)] px-2 py-0.5 font-mono text-[10px] text-[var(--star-fg-2)]"
                    >
                      {pack}
                    </span>
                  ),
                )}
              </div>
              <p className="text-[11px] leading-relaxed text-[var(--star-fg-3)]">
                {t(
                  "包可注册、替换、注销；也可以只注入当前 surface 的 CSS 来减小体积。",
                  "Packs can be registered, replaced or unregistered; you can also inject only the current surface CSS to reduce bundle size.",
                )}
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section aria-labelledby="guide-skill" className="flex flex-col gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            AI Skill
          </p>
          <h2 id="guide-skill" className="mt-1 text-lg font-semibold text-[var(--star-fg)]">
            {t("5 · 让 AI 直接用这套组件", "5 · Let AI use these components directly")}
          </h2>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[var(--star-fg-2)]">
            {lang === "en" ? (
              <>
                The playground root serves{" "}
                <code className="font-mono text-[var(--star-fg)]">/skill.md</code>. Give its URL
                to your AI together with a sentence about what you need, and it can write pages
                against the real API without downloading or configuring a skill directory.
              </>
            ) : (
              <>
                预览站根目录提供 <code className="font-mono text-[var(--star-fg)]">/skill.md</code>
                ，把它的链接和一句需求一起交给 AI，就能按真实 API 写页面，不需要先下载或配置技能目录。
              </>
            )}
          </p>
        </div>
        <div className="grid min-w-0 gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.8fr)]">
          <CodeBlock
            code={skillPromptFor(skillUrl, lang)}
            title={t("复制给 AI", "Copy for AI")}
            maxHeight="160px"
            wrap
          />
          <Card size="sm" className="h-full">
            <CardContent className="flex h-full flex-col gap-2">
              <h3 className="text-sm font-semibold text-[var(--star-fg)]">
                {t("一句话能做什么", "What one sentence enables")}
              </h3>
              <ul className="flex list-disc flex-col gap-1.5 pl-4 text-xs leading-relaxed text-[var(--star-fg-2)]">
                <li>{t("选对组件、Provider 与按需入口", "Pick the right components, providers and on-demand entries")}</li>
                <li>{t("按样式入口和令牌写样式", "Style via the chosen style entry and tokens")}</li>
                <li>{t("避开弹层、滚动与无障碍常见坑", "Avoid common overlay, scroll and accessibility pitfalls")}</li>
                <li>{t("按 320 / 768 / 1024 / 1440 适配", "Adapt to 320 / 768 / 1024 / 1440 widths")}</li>
              </ul>
              <a
                href={`${import.meta.env.BASE_URL}skill.md`}
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex h-8 w-fit items-center rounded-[var(--star-radius-sm)] border border-[var(--star-border-strong)] px-3 text-xs font-medium text-[var(--star-fg)] transition-colors hover:bg-[var(--star-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
              >
                {t("打开 /skill.md", "Open /skill.md")}
              </a>
            </CardContent>
          </Card>
        </div>
      </section>

      <section aria-labelledby="guide-checklist" className="flex flex-col gap-3">
        <h2 id="guide-checklist" className="text-lg font-semibold text-[var(--star-fg)]">
          {t("接入检查", "Integration checklist")}
        </h2>
        <ul className="flex flex-col gap-2">
          {checklist.map((item) => (
            <li
              key={item.zh}
              className="flex gap-2.5 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] px-3 py-2.5 text-xs leading-relaxed text-[var(--star-fg-2)]"
            >
              <span
                aria-hidden="true"
                className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--star-primary)]"
              />
              <span>{lang === "en" ? item.en : item.zh}</span>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="guide-repo"
        className="flex flex-col gap-3 rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] px-4 py-4 sm:px-5"
      >
        <div>
          <h2 id="guide-repo" className="text-sm font-semibold text-[var(--star-fg)]">
            {t("源码、更新与反馈", "Source, updates & feedback")}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[var(--star-fg-2)]">
            {t(
              "StarUI 使用 MIT 许可；源码、变更记录与问题反馈都在 GitHub：",
              "StarUI is MIT licensed; source, changelog and issue tracking are on GitHub:",
            )}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href="https://github.com/heikeson/starui"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-8 items-center rounded-[var(--star-radius-sm)] border border-[var(--star-border-strong)] px-3 font-mono text-[11px] text-[var(--star-fg)] transition-colors hover:bg-[var(--star-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
          >
            github.com/heikeson/starui
          </a>
          <a
            href="https://github.com/heikeson/starui/issues"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-8 items-center rounded-[var(--star-radius-sm)] border border-[var(--star-border-strong)] px-3 text-xs font-medium text-[var(--star-fg)] transition-colors hover:bg-[var(--star-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
          >
            {t("问题反馈", "Report an issue")}
          </a>
        </div>
      </section>
    </article>
  );
}
