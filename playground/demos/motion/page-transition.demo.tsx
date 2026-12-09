import { useState } from "react";
import { Badge, Button, PageTransition, type PageTransitionVariant } from "@heikeson/starui";

const VARIANTS: Array<{ id: PageTransitionVariant; hint: string }> = [
  { id: "fade", hint: "交叉淡出淡入，最通用" },
  { id: "slide", hint: "带方向的前后推入，前进 / 后退方向相反" },
  { id: "scale", hint: "新页从 0.98 放大落定，适合详情页" },
  { id: "reveal", hint: "新页从一侧揭开，旧页原地被遮住" },
];

/** 三页内容，高度与信息密度不同 */
const PAGES = [
  {
    key: "inbox",
    title: "收件箱",
    badge: "2 封未读",
    rows: [
      ["设计组", "组件库 v0.7 评审邀请"],
      ["CI", "构建 #1284 已通过"],
    ],
  },
  {
    key: "detail",
    title: "邮件详情",
    badge: "评审",
    rows: [
      ["发件人", "设计组 <design@example.com>"],
      ["主题", "组件库 v0.7 评审邀请"],
      ["正文", "本周五前请在预览站过一遍新增的加载组件。"],
      ["附件", "review-checklist.md"],
    ],
  },
  {
    key: "settings",
    title: "设置",
    badge: "3 项",
    rows: [
      ["通知频率", "每小时汇总"],
      ["默认视图", "紧凑"],
      ["语言", "简体中文"],
    ],
  },
];

/** 页面切换：四种形态、方向语义与整页替换。 */
export function PageTransitionDemo() {
  // 主演示：形态 + 手动前进后退
  const [variant, setVariant] = useState<PageTransitionVariant>("fade");
  const [index, setIndex] = useState(0);
  const [duration, setDuration] = useState(320);

  // 方向演示：独立一套状态，切它不影响上面
  const [directionIndex, setDirectionIndex] = useState(0);

  const page = PAGES[index];
  const directionPage = PAGES[directionIndex];

  return (
    <div className="flex flex-col gap-6">
      {/* 形态与方向 */}
      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold text-[var(--star-fg)]">形态与方向</span>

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

        <div className="flex flex-wrap items-center gap-3">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setIndex((current) => (current - 1 + PAGES.length) % PAGES.length)}
          >
            后退
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setIndex((current) => (current + 1) % PAGES.length)}
          >
            前进
          </Button>
          <span className="text-xs text-[var(--star-fg-3)]">当前：{page.title}</span>
          <label className="flex items-center gap-2 text-xs text-[var(--star-fg-2)]">
            时长
            <input
              type="range"
              min={120}
              max={800}
              step={20}
              value={duration}
              onChange={(event) => setDuration(Number(event.target.value))}
              aria-label="切换时长"
              className="w-28 accent-[var(--star-primary)]"
            />
            <span className="tabular-nums">{duration}ms</span>
          </label>
        </div>

        <div className="rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)]">
          <PageTransition pageKey={page.key} variant={variant} duration={duration}>
            <div className="flex flex-col gap-3 p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-base font-semibold text-[var(--star-fg)]">
                  {page.title}
                </span>
                <Badge variant="neutral">{page.badge}</Badge>
              </div>
              <dl className="flex flex-col gap-2">
                {page.rows.map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-baseline gap-3 border-b border-[var(--star-border)] pb-2 last:border-0 last:pb-0"
                  >
                    <dt className="w-16 shrink-0 text-xs text-[var(--star-fg-3)]">{label}</dt>
                    <dd className="min-w-0 flex-1 text-xs text-[var(--star-fg-2)]">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </PageTransition>
        </div>

        <p className="text-xs text-[var(--star-fg-3)]">
          容器下方这段文字在切换过程中不会被旧页挤走：退场层是绝对定位的，新页正常占位。
        </p>
        <div className="rounded-[var(--star-radius-sm)] border border-dashed border-[var(--star-border)] px-3 py-2 text-xs text-[var(--star-fg-3)]">
          锚点：换页时这段始终停在原位
        </div>
      </div>

      {/* 方向由历史栈推断 */}
      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold text-[var(--star-fg)]">方向由历史栈推断</span>
        <div className="flex flex-wrap items-center gap-2">
          {PAGES.map((item, at) => (
            <Button
              key={item.key}
              size="sm"
              variant={at === directionIndex ? "primary" : "outline"}
              onClick={() => setDirectionIndex(at)}
            >
              {item.title}
            </Button>
          ))}
        </div>
        <div className="rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)]">
          <PageTransition pageKey={directionPage.key} variant="slide">
            <div className="flex items-center gap-2 p-4">
              <span className="text-sm font-medium text-[var(--star-fg)]">
                {directionPage.title}
              </span>
              <span className="text-xs text-[var(--star-fg-3)]">方向由历史栈自动判断</span>
            </div>
          </PageTransition>
        </div>
        <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
          不传 <code>direction</code> 时，回到访问过的页会按「后退」演，新页按「前进」演。
          试试点「收件箱 → 邮件详情 → 设置」，再点回收件箱——方向会自动变成 back。
        </p>
      </div>

      {/* 与 SwapTransition 的区别 */}
      <div className="flex flex-col gap-2 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
        <span className="text-sm font-semibold text-[var(--star-fg)]">
          PageTransition 与 SwapTransition 的区别
        </span>
        <ul className="flex flex-col gap-1.5 text-xs leading-relaxed text-[var(--star-fg-2)]">
          <li>
            · <strong className="text-[var(--star-fg)]">PageTransition</strong>{" "}
            面向整页替换：有方向语义（历史栈自动推断前进 / 后退），旧页绝对定位脱离文档流，
            不量高度——页面高度变化本来就该带动滚动条。
          </li>
          <li>
            · <strong className="text-[var(--star-fg)]">SwapTransition</strong>{" "}
            面向一块内容换另一块：没有方向，默认做容器高度过渡，避免把下方内容顶飞。
          </li>
          <li>· 两者都不写全局滚动位置。路由与滚动恢复属于调用方，组件不碰。</li>
        </ul>
      </div>
    </div>
  );
}
