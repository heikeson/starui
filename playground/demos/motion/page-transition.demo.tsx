import { useState } from "react";
import { Badge, Button, PageTransition, type PageTransitionVariant } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 页面切换：四种形态、方向语义与整页替换。 */
export function PageTransitionDemo() {
  const { t } = useI18n();
  const variants: Array<{ id: PageTransitionVariant; hint: string }> = [
    { id: "fade", hint: t("交叉淡出淡入，最通用", "Cross-fade out and in, the most general") },
    {
      id: "slide",
      hint: t("带方向的前后推入，前进 / 后退方向相反", "Directional push forward/back; forward and back run in opposite directions"),
    },
    { id: "scale", hint: t("新页从 0.98 放大落定，适合详情页", "New page scales up from 0.98 and settles, good for detail pages") },
    { id: "reveal", hint: t("新页从一侧揭开，旧页原地被遮住", "New page reveals from one side while the old page is covered in place") },
  ];

  /** 三页内容，高度与信息密度不同 */
  const pages = [
    {
      key: "inbox",
      title: t("收件箱", "Inbox"),
      badge: t("2 封未读", "2 unread"),
      rows: [
        [t("设计组", "Design team"), t("组件库 v0.7 评审邀请", "Component library v0.7 review invitation")],
        ["CI", t("构建 #1284 已通过", "Build #1284 passed")],
      ],
    },
    {
      key: "detail",
      title: t("邮件详情", "Message details"),
      badge: t("评审", "Review"),
      rows: [
        [t("发件人", "From"), t("设计组 <design@example.com>", "Design team <design@example.com>")],
        [t("主题", "Subject"), t("组件库 v0.7 评审邀请", "Component library v0.7 review invitation")],
        [
          t("正文", "Body"),
          t(
            "本周五前请在预览站过一遍新增的加载组件。",
            "Please review the new loading components in the preview site before Friday.",
          ),
        ],
        [t("附件", "Attachment"), "review-checklist.md"],
      ],
    },
    {
      key: "settings",
      title: t("设置", "Settings"),
      badge: t("3 项", "3 items"),
      rows: [
        [t("通知频率", "Notification frequency"), t("每小时汇总", "Hourly digest")],
        [t("默认视图", "Default view"), t("紧凑", "Compact")],
        [t("语言", "Language"), t("简体中文", "Simplified Chinese")],
      ],
    },
  ];

  // 主演示：形态 + 手动前进后退
  const [variant, setVariant] = useState<PageTransitionVariant>("fade");
  const [index, setIndex] = useState(0);
  const [duration, setDuration] = useState(320);

  // 方向演示：独立一套状态，切它不影响上面
  const [directionIndex, setDirectionIndex] = useState(0);

  const page = pages[index];
  const directionPage = pages[directionIndex];

  return (
    <div className="flex flex-col gap-6">
      {/* 形态与方向 */}
      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold text-[var(--star-fg)]">
          {t("形态与方向", "Variant and direction")}
        </span>

        <div className="flex flex-wrap items-center gap-2">
          {variants.map((item) => (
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
          {variants.find((item) => item.id === variant)?.hint}
        </span>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setIndex((current) => (current - 1 + pages.length) % pages.length)}
          >
            {t("后退", "Back")}
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setIndex((current) => (current + 1) % pages.length)}
          >
            {t("前进", "Forward")}
          </Button>
          <span className="text-xs text-[var(--star-fg-3)]">
            {t("当前：", "Current: ")}
            {page.title}
          </span>
          <label className="flex items-center gap-2 text-xs text-[var(--star-fg-2)]">
            {t("时长", "Duration")}
            <input
              type="range"
              min={120}
              max={800}
              step={20}
              value={duration}
              onChange={(event) => setDuration(Number(event.target.value))}
              aria-label={t("切换时长", "Transition duration")}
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
          {t(
            "容器下方这段文字在切换过程中不会被旧页挤走：退场层是绝对定位的，新页正常占位。",
            "The text below the container is not pushed away by the old page during a transition: the exiting layer is absolutely positioned while the new page takes normal layout space.",
          )}
        </p>
        <div className="rounded-[var(--star-radius-sm)] border border-dashed border-[var(--star-border)] px-3 py-2 text-xs text-[var(--star-fg-3)]">
          {t("锚点：换页时这段始终停在原位", "Anchor: this block stays in place whenever the page changes")}
        </div>
      </div>

      {/* 方向由历史栈推断 */}
      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold text-[var(--star-fg)]">
          {t("方向由历史栈推断", "Direction inferred from history stack")}
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {pages.map((item, at) => (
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
              <span className="text-xs text-[var(--star-fg-3)]">
                {t("方向由历史栈自动判断", "Direction automatically inferred from history stack")}
              </span>
            </div>
          </PageTransition>
        </div>
        <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
          {t(
            "不传 direction 时，回到访问过的页会按「后退」演，新页按「前进」演。试试点「收件箱 → 邮件详情 → 设置」，再点回收件箱——方向会自动变成 back。",
            "Without passing direction, returning to a visited page plays as back and a new page plays as forward. Try clicking Inbox → Message details → Settings, then back to Inbox—the direction automatically becomes back.",
          )}
        </p>
      </div>

      {/* 与 SwapTransition 的区别 */}
      <div className="flex flex-col gap-2 rounded-[var(--star-radius-md)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4">
        <span className="text-sm font-semibold text-[var(--star-fg)]">
          {t("PageTransition 与 SwapTransition 的区别", "PageTransition vs. SwapTransition")}
        </span>
        <ul className="flex flex-col gap-1.5 text-xs leading-relaxed text-[var(--star-fg-2)]">
          <li>
            · <strong className="text-[var(--star-fg)]">PageTransition</strong>{" "}
            {t(
              "面向整页替换：有方向语义（历史栈自动推断前进 / 后退），旧页绝对定位脱离文档流，不量高度——页面高度变化本来就该带动滚动条。",
              "For full-page replacement: directional semantics (forward/back inferred from the history stack), the old page is absolutely positioned out of flow, and height is not measured—page height changes should move the scrollbar anyway.",
            )}
          </li>
          <li>
            · <strong className="text-[var(--star-fg)]">SwapTransition</strong>{" "}
            {t(
              "面向一块内容换另一块：没有方向，默认做容器高度过渡，避免把下方内容顶飞。",
              "For swapping one block of content for another: no direction, and by default it transitions container height so content below is not pushed away.",
            )}
          </li>
          <li>
            ·{" "}
            {t(
              "两者都不写全局滚动位置。路由与滚动恢复属于调用方，组件不碰。",
              "Neither touches the global scroll position. Routing and scroll restoration belong to the caller; the components leave them alone.",
            )}
          </li>
        </ul>
      </div>
    </div>
  );
}
