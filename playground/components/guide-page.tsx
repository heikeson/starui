import { Badge, Card, CardContent, CodeBlock, PageHeader } from "@heikeson/starui";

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

function skillPromptFor(url: string) {
  return `帮我用 StarUI 写一个带保存反馈的表单页面，先阅读 ${url} 里的组件、样式入口和令牌约定。`;
}

const checklist = [
  "组件有结构没样式：检查是否引入了样式入口；用 styles.css 时确认 @source 指向 node_modules/@heikeson/starui/dist。",
  "暗色不生效：给 html 加 dark 类，或使用 ThemeProvider 的 colorScheme=\"dark\"。",
  "两种样式入口不要同时引入；standalone 入口不需要 Tailwind，也不需要 @source。",
  "弹层被裁切：父级有 overflow: hidden 或 transform 时，优先使用已 portal 的选择器、菜单或对话框。",
  "动效不播放：系统开启「减弱动态效果」时组件会主动降级，这是预期行为。",
] as const;

/**
 * 预览站「安装与使用」：给首次接入者一条完整路径。
 * 内容与 README 的安装、样式入口、按需引入、主题与技能入口保持一致。
 * @param props 组件详情跳转回调
 * @returns 指南页面
 */
export function GuidePage({ onNavigate }: GuidePageProps) {
  const skillUrl = new URL("skill.md", document.baseURI).href;

  return (
    <article className="pg-page flex flex-col gap-8">
      <PageHeader
        size="lg"
        headingLevel={1}
        breadcrumbs={
          <span className="rounded-full border border-[var(--star-border)] px-2.5 py-1">
            StarUI / 安装与使用
          </span>
        }
        title="安装、接入与第一条组件"
        description="先安装包，再二选一选择样式入口。已有 Tailwind v4 用 styles.css；没有 Tailwind 用 styles.standalone.css，安装后即可渲染。"
        actions={
          <button
            type="button"
            onClick={() => onNavigate("button")}
            className="inline-flex h-8 items-center rounded-[var(--star-radius-sm)] bg-[var(--star-fg)] px-3 text-xs font-medium text-[var(--star-bg)] transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
          >
            看第一个组件
          </button>
        }
        meta={
          <>
            <Badge variant="success">React ≥ 18.2</Badge>
            <Badge variant="outline">Tailwind v4 可选</Badge>
            <Badge variant="neutral">ESM 子路径</Badge>
          </>
        }
      />

      <section aria-labelledby="guide-install" className="flex flex-col gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Install
          </p>
          <h2 id="guide-install" className="mt-1 text-lg font-semibold text-[var(--star-fg)]">
            1 · 安装
          </h2>
        </div>
        <div className="grid min-w-0 gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.8fr)]">
          <CodeBlock code={installCode} language="bash" title="终端" maxHeight="200px" />
          <Card size="sm" className="h-full">
            <CardContent className="flex h-full flex-col gap-2">
              <h3 className="text-sm font-semibold text-[var(--star-fg)]">依赖怎么算</h3>
              <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
                <code className="font-mono text-[var(--star-fg)]">react</code> 与{" "}
                <code className="font-mono text-[var(--star-fg)]">react-dom</code>{" "}
                是 peer 依赖，不会重复安装。Tailwind 也是 optional peer，只有使用{" "}
                <code className="font-mono text-[var(--star-fg)]">styles.css</code> 时才需要。
              </p>
              <p className="mt-auto text-[11px] leading-relaxed text-[var(--star-fg-3)]">
                组件库运行时依赖 motion、recharts、dayjs 等会随包安装；只引基础组件时不会把
                Chart、日期组件的代码打进产物。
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
            2 · 选择样式入口
          </h2>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[var(--star-fg-2)]">
            两条入口只能选一条。前者依赖宿主 Tailwind 生成工具类；后者在发布时已扫描
            dist，工具类全部预编译，不含 Preflight。
          </p>
        </div>

        <div className="overflow-hidden rounded-[var(--star-radius-lg)] border border-[var(--star-border)]">
          <div className="hidden grid-cols-[1.1fr_1.4fr_0.7fr] gap-3 border-b border-[var(--star-border)] bg-[var(--star-surface-2)] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--star-fg-3)] sm:grid">
            <span>宿主项目</span>
            <span>样式入口</span>
            <span>需要 Tailwind</span>
          </div>
          <div className="grid gap-1 border-b border-[var(--star-border)] px-4 py-3 text-xs text-[var(--star-fg-2)] sm:grid-cols-[1.1fr_1.4fr_0.7fr] sm:items-center sm:gap-3">
            <span className="font-medium text-[var(--star-fg)]">
              <span className="mr-1.5 text-[10px] uppercase tracking-[0.12em] text-[var(--star-fg-3)] sm:hidden">
                宿主
              </span>
              已有 Tailwind v4
            </span>
            <code className="min-w-0 break-all font-mono text-[11px]">
              @heikeson/starui/styles.css
            </code>
            <span>
              <span className="mr-1.5 text-[10px] uppercase tracking-[0.12em] text-[var(--star-fg-3)] sm:hidden">
                Tailwind
              </span>
              是，需 @source
            </span>
          </div>
          <div className="grid gap-1 px-4 py-3 text-xs text-[var(--star-fg-2)] sm:grid-cols-[1.1fr_1.4fr_0.7fr] sm:items-center sm:gap-3">
            <span className="font-medium text-[var(--star-fg)]">
              <span className="mr-1.5 text-[10px] uppercase tracking-[0.12em] text-[var(--star-fg-3)] sm:hidden">
                宿主
              </span>
              没有 Tailwind
            </span>
            <code className="min-w-0 break-all font-mono text-[11px]">
              @heikeson/starui/styles.standalone.css
            </code>
            <span>
              <span className="mr-1.5 text-[10px] uppercase tracking-[0.12em] text-[var(--star-fg-3)] sm:hidden">
                Tailwind
              </span>
              否，即装即用
            </span>
          </div>
        </div>

        <div className="grid min-w-0 gap-3 xl:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-2">
            <p className="text-[11px] font-medium text-[var(--star-fg-2)]">
              A · 已有 Tailwind v4
            </p>
            <CodeBlock code={tailwindCss} language="css" title="globals.css" maxHeight="180px" />
            <CodeBlock code={tailwindSetup} language="bash" title="缺少插件时" maxHeight="200px" />
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <p className="text-[11px] font-medium text-[var(--star-fg-2)]">
              B · 没有 Tailwind
            </p>
            <CodeBlock code={standaloneCss} language="css" title="globals.css" maxHeight="120px" />
            <Card size="sm" className="h-full">
              <CardContent className="flex h-full flex-col gap-2">
                <h3 className="text-sm font-semibold text-[var(--star-fg)]">
                  预编译入口保留什么
                </h3>
                <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
                  完整 --star-* 令牌、亮暗主题、样式包与最小兼容 reset 都保留；只是不需要宿主
                  再装 Tailwind 或补 @source。
                </p>
                <p className="text-[11px] leading-relaxed text-[var(--star-fg-3)]">
                  用 pnpm 装包时，node_modules 是符号链接，Tailwind 扫描可能失效且不报错。
                  先搜产物 CSS 里有没有 .items-center；没有就直接换这条入口，或在 .npmrc
                  加 node-linker=hoisted。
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
            3 · 使用组件
          </h2>
        </div>
        <div className="grid min-w-0 gap-3 xl:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-2">
            <p className="text-[11px] font-medium text-[var(--star-fg-2)]">最小示例</p>
            <CodeBlock code={usageCode} language="tsx" title="Demo.tsx" maxHeight="260px" />
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <p className="text-[11px] font-medium text-[var(--star-fg-2)]">按需引入</p>
            <CodeBlock code={treeShakeCode} language="tsx" title="单组件子路径" maxHeight="160px" />
            <Card size="sm">
              <CardContent className="flex flex-col gap-2">
                <h3 className="text-sm font-semibold text-[var(--star-fg)]">子路径约定</h3>
                <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
                  子路径只提供 ESM；需要 require() 时继续用根入口。根入口的 ESM 产物也已按
                  chunk 拆分，bundler 同样可以摇掉未使用组件。
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
        <div className="grid min-w-0 gap-3 xl:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-2">
            <p className="text-[11px] font-medium text-[var(--star-fg-2)]">
              Toast / 弹层需要 Provider
            </p>
            <CodeBlock code={toastCode} language="tsx" title="全局反馈" maxHeight="300px" />
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <p className="text-[11px] font-medium text-[var(--star-fg-2)]">
              ThemeProvider / 令牌覆盖
            </p>
            <CodeBlock code={themeCode} language="tsx" title="主题" maxHeight="180px" />
            <CodeBlock code={tokenCode} language="css" title="只改变量" maxHeight="150px" />
          </div>
        </div>
      </section>

      <section aria-labelledby="guide-style-pack" className="flex flex-col gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--star-fg-3)]">
            Style Packs
          </p>
          <h2 id="guide-style-pack" className="mt-1 text-lg font-semibold text-[var(--star-fg)]">
            4 · 样式包与可编程外观
          </h2>
        </div>
        <div className="grid min-w-0 gap-3 xl:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)]">
          <CodeBlock code={stylePackCode} language="tsx" title="手绘包示例" maxHeight="280px" />
          <Card size="sm" className="h-full">
            <CardContent className="flex h-full flex-col gap-3">
              <h3 className="text-sm font-semibold text-[var(--star-fg)]">七套内置材质</h3>
              <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
                plain、sketch、tech、pixel、brutal、neumorphic、organic。包通过
                data-star-* 钩子接管外观，组件本身不感知具体风格。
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
                包可注册、替换、注销；也可以只注入当前 surface 的 CSS 来减小体积。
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
            5 · 让 AI 直接用这套组件
          </h2>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[var(--star-fg-2)]">
            预览站根目录提供 <code className="font-mono text-[var(--star-fg)]">/skill.md</code>
            ，把它的链接和一句需求一起交给 AI，就能按真实 API 写页面，不需要先下载或配置技能目录。
          </p>
        </div>
        <div className="grid min-w-0 gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.8fr)]">
          <CodeBlock
            code={skillPromptFor(skillUrl)}
            title="复制给 AI"
            maxHeight="160px"
            wrap
          />
          <Card size="sm" className="h-full">
            <CardContent className="flex h-full flex-col gap-2">
              <h3 className="text-sm font-semibold text-[var(--star-fg)]">一句话能做什么</h3>
              <ul className="flex list-disc flex-col gap-1.5 pl-4 text-xs leading-relaxed text-[var(--star-fg-2)]">
                <li>选对组件、Provider 与按需入口</li>
                <li>按样式入口和令牌写样式</li>
                <li>避开弹层、滚动与无障碍常见坑</li>
                <li>按 320 / 768 / 1024 / 1440 适配</li>
              </ul>
              <a
                href={`${import.meta.env.BASE_URL}skill.md`}
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex h-8 w-fit items-center rounded-[var(--star-radius-sm)] border border-[var(--star-border-strong)] px-3 text-xs font-medium text-[var(--star-fg)] transition-colors hover:bg-[var(--star-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--star-ring)]"
              >
                打开 /skill.md
              </a>
            </CardContent>
          </Card>
        </div>
      </section>

      <section aria-labelledby="guide-checklist" className="flex flex-col gap-3">
        <h2 id="guide-checklist" className="text-lg font-semibold text-[var(--star-fg)]">
          接入检查
        </h2>
        <ul className="flex flex-col gap-2">
          {checklist.map((item) => (
            <li
              key={item}
              className="flex gap-2.5 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] px-3 py-2.5 text-xs leading-relaxed text-[var(--star-fg-2)]"
            >
              <span
                aria-hidden="true"
                className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--star-primary)]"
              />
              <span>{item}</span>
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
            源码、更新与反馈
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[var(--star-fg-2)]">
            StarUI 使用 MIT 许可；源码、变更记录与问题反馈都在 GitHub：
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
            问题反馈
          </a>
        </div>
      </section>
    </article>
  );
}
