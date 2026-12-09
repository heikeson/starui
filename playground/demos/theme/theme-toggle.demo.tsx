import { useState } from "react";
import { Button, ThemeToggle, type ThemeToggleTheme, type ThemeToggleVariant } from "@heikeson/starui";

/** 六种样式 */
const VARIANTS: Array<{ id: ThemeToggleVariant; hint: string }> = [
  { id: "icon", hint: "太阳 / 月亮互换，最省地方，适合顶栏" },
  { id: "switch", hint: "滑块开关，两侧各一个图标" },
  { id: "flip", hint: "整块沿 Y 轴翻转，正反两面各一个图标" },
  { id: "eclipse", hint: "月亮滑进来盖住太阳，遮住即变暗" },
  { id: "reveal", hint: "点击处圆形揭开，整页换色" },
  { id: "three", hint: "亮色 / 跟随系统 / 暗色三态" },
];

/** 亮暗切换：六种样式、尺寸与受控用法。 */
export function ThemeToggleDemo() {
  // 主演示：受控主题，由 demo 自己持有并写 html.dark
  const [theme, setTheme] = useState<ThemeToggleTheme>("light");
  const [variant, setVariant] = useState<ThemeToggleVariant>("icon");

  // 揭幕演示：单独一份状态，不和主演示联动
  const [revealTheme, setRevealTheme] = useState<ThemeToggleTheme>("light");

  // 一览：六种样式各一份状态。共用一份会让「点一个、六个一起变」
  const [iconTheme, setIconTheme] = useState<ThemeToggleTheme>("light");
  const [switchTheme, setSwitchTheme] = useState<ThemeToggleTheme>("light");
  const [flipTheme, setFlipTheme] = useState<ThemeToggleTheme>("light");
  const [eclipseTheme, setEclipseTheme] = useState<ThemeToggleTheme>("light");
  const [threeTheme, setThreeTheme] = useState<ThemeToggleTheme | "system">("light");

  return (
    <div className="flex flex-col gap-6">
      {/* 六种样式 */}
      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold text-[var(--star-fg)]">六种样式</span>
        <div className="flex flex-wrap items-center gap-2">
          {VARIANTS.map((item) => (
            <Button
              key={item.id}
              size="sm"
              variant={variant === item.id ? "primary" : "outline"}
              onClick={() => setVariant(item.id)}
            >
              {item.id}
            </Button>
          ))}
        </div>
        <span className="text-xs text-[var(--star-fg-3)]">
          {VARIANTS.find((item) => item.id === variant)?.hint}
        </span>

        <div className="flex flex-wrap items-center gap-4 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
          <ThemeToggle
            variant={variant}
            theme={theme}
            // reveal 样式必须传 reveal 才会做整页圆形揭幕；其余样式传了也无害
            reveal={variant === "reveal"}
            onThemeChange={(next) => {
              // 由调用方决定主题写在哪：这里写 html.dark，整页预览跟着换。
              // 必须同步写：startViewTransition 的快照在这一帧之后才拍，异步写会让新快照仍是旧配色
              if (next !== "system") {
                document.documentElement.classList.toggle("dark", next === "dark");
                setTheme(next);
              }
            }}
          />
          <span className="text-xs text-[var(--star-fg-2)]">
            当前主题：{theme}（受控，由 demo 持有状态）
          </span>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              document.documentElement.classList.remove("dark");
              setTheme("light");
            }}
          >
            复位为亮色
          </Button>
        </div>

        {/* 揭幕单独演示：点一下，新主题从点击位置圆形铺开盖住整页 */}
        <div className="flex flex-col gap-2 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
          <span className="text-sm font-semibold text-[var(--star-fg)]">圆形揭幕</span>
          <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
            点下面的按钮：旧配色保持不动，新主题从<strong>你点击的那个位置</strong>
            画一个圆铺满整页。用 <code>document.startViewTransition</code> 加{" "}
            <code>clip-path: circle()</code> 实现，只合成快照、不逐元素过渡颜色。
            浏览器不支持或系统要求减弱动效时自动退化为直接切换。
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <ThemeToggle
              variant="reveal"
              size="lg"
              reveal
              theme={revealTheme}
              onThemeChange={(next) => {
                if (next !== "system") {
                  document.documentElement.classList.toggle("dark", next === "dark");
                  setRevealTheme(next);
                }
              }}
            />
            <span className="text-xs text-[var(--star-fg-2)]">
              点它试试，注意圆心就在按钮上
            </span>
          </div>
        </div>
      </div>

      {/* 尺寸 */}
      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold text-[var(--star-fg)]">三种尺寸</span>
        <div className="flex flex-wrap items-end gap-5">
          <div className="flex flex-col items-center gap-1.5">
            <ThemeToggle size="sm" variant="icon" />
            <span className="text-xs text-[var(--star-fg-3)]">sm</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <ThemeToggle size="md" variant="switch" />
            <span className="text-xs text-[var(--star-fg-3)]">md</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <ThemeToggle size="lg" variant="flip" />
            <span className="text-xs text-[var(--star-fg-3)]">lg</span>
          </div>
        </div>
      </div>

      {/*
        全部样式一览：每块一份独立 state。
        六块共用一个 state 时，点任意一个都会把六个一起改掉——看起来像「点一个全部一起换」。
        这里只演示控件自身的形态与切换动画，不写 html.dark，避免点一个整页变暗。
      */}
      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold text-[var(--star-fg)]">一览</span>
        <div className="pg-demo-grid-xs">
          <div className="flex flex-col items-center gap-2 rounded-[var(--star-radius-sm)] border border-[var(--star-border)] bg-[var(--star-surface)] p-3">
            <ThemeToggle
              variant="icon"
              theme={iconTheme}
              onThemeChange={(next) => {
                if (next !== "system") setIconTheme(next);
              }}
            />
            <span className="text-xs text-[var(--star-fg-3)]">icon</span>
          </div>

          <div className="flex flex-col items-center gap-2 rounded-[var(--star-radius-sm)] border border-[var(--star-border)] bg-[var(--star-surface)] p-3">
            <ThemeToggle
              variant="switch"
              theme={switchTheme}
              onThemeChange={(next) => {
                if (next !== "system") setSwitchTheme(next);
              }}
            />
            <span className="text-xs text-[var(--star-fg-3)]">switch</span>
          </div>

          <div className="flex flex-col items-center gap-2 rounded-[var(--star-radius-sm)] border border-[var(--star-border)] bg-[var(--star-surface)] p-3">
            <ThemeToggle
              variant="flip"
              theme={flipTheme}
              onThemeChange={(next) => {
                if (next !== "system") setFlipTheme(next);
              }}
            />
            <span className="text-xs text-[var(--star-fg-3)]">flip</span>
          </div>

          <div className="flex flex-col items-center gap-2 rounded-[var(--star-radius-sm)] border border-[var(--star-border)] bg-[var(--star-surface)] p-3">
            <ThemeToggle
              variant="eclipse"
              theme={eclipseTheme}
              onThemeChange={(next) => {
                if (next !== "system") setEclipseTheme(next);
              }}
            />
            <span className="text-xs text-[var(--star-fg-3)]">eclipse</span>
          </div>

          <div className="flex flex-col items-center gap-2 rounded-[var(--star-radius-sm)] border border-[var(--star-border)] bg-[var(--star-surface)] p-3">
            <ThemeToggle
              variant="three"
              theme={threeTheme}
              onThemeChange={(next) => {
                // three 样式会出现 system，它是合法取值，照收
                setThreeTheme(next);
              }}
            />
            <span className="text-xs text-[var(--star-fg-3)]">three</span>
          </div>

          {/* reveal 单独一块：揭幕要写 html.dark 才有「整页换色」可看 */}
          <div className="flex flex-col items-center gap-2 rounded-[var(--star-radius-sm)] border border-[var(--star-border)] bg-[var(--star-surface)] p-3">
            <ThemeToggle
              variant="reveal"
              reveal
              defaultTheme="light"
            />
            <span className="text-xs text-[var(--star-fg-3)]">reveal</span>
          </div>
        </div>
      </div>

      {/* 契约说明 */}
      <div className="flex flex-col gap-2 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
        <span className="text-sm font-semibold text-[var(--star-fg)]">主题由调用方持有</span>
        <p className="text-xs leading-relaxed text-[var(--star-fg-2)]">
          组件不往 DOM 写任何主题状态，只把新主题与点击原点抛给{" "}
          <code>onThemeChange</code>。上面主演示里的{" "}
          <code>document.documentElement.classList.toggle(&quot;dark&quot;, …)</code>{" "}
          就是「调用方」在写——换成 next-themes 或 ThemeProvider 也是同样道理。
        </p>
        <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
          传 <code>reveal</code> 时组件会跑 <code>startViewTransition</code>
          ，并在被包裹的那一帧里调回调，所以回调里必须<strong>同步</strong>写主题；
          异步写会让新快照仍是旧配色。浏览器不支持或系统要求减弱动效时自动退化为直接切换。
        </p>
      </div>
    </div>
  );
}
