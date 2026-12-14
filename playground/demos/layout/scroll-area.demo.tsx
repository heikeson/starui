import { ScrollArea } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 滚动区域：把系统默认滚动条换成细圆角样式；默认允许滚动链，短内容不会截断外层滚动。 */
export function ScrollAreaDemo() {
  const { t } = useI18n();

  return (
    <div className="flex flex-col gap-4">
      <ScrollArea maxHeight="11rem" className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] p-3">
        <div className="flex flex-col gap-2 text-xs leading-relaxed text-[var(--star-fg-2)]">
          {Array.from({ length: 24 }, (_, index) => (
            <p key={index}>
              {t(
                `第 ${index + 1} 行：滚动条现在是 8px 细圆角，悬停会加深；滚到尽头后滚轮继续带动外层页面。`,
                `Line ${index + 1}: the scrollbar is now a thin 8px rounded bar that darkens on hover; at the end the wheel keeps scrolling the outer page.`,
              )}
            </p>
          ))}
        </div>
      </ScrollArea>

      <ScrollArea
        orientation="horizontal"
        className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] p-3"
      >
        <div className="flex w-max gap-2">
          {Array.from({ length: 12 }, (_, index) => (
            <div
              key={index}
              className="grid h-16 w-24 shrink-0 place-items-center rounded-[var(--star-radius-sm)] bg-[var(--star-surface-2)] text-xs text-[var(--star-fg-3)]"
            >
              {t(`卡片 ${index + 1}`, `Card ${index + 1}`)}
            </div>
          ))}
        </div>
      </ScrollArea>

      <div className="pg-demo-grid">
        <div className="flex min-w-0 flex-col gap-2">
          <p className="text-[11px] font-medium text-[var(--star-fg-2)]">
            {t("自动高度 · 内容短时自然收缩", "Auto height · shrinks to short content")}
          </p>
          <ScrollArea
            maxHeight="10rem"
            className="rounded-[var(--star-radius-md)] border border-[var(--star-border)] p-3"
          >
            <div className="flex flex-col gap-2 text-xs text-[var(--star-fg-2)]">
              <p>{t("只有三行，容器跟着内容变矮。", "Only three lines, so the container shrinks with the content.")}</p>
              <p>{t("不会撑满 maxHeight。", "It does not fill maxHeight.")}</p>
              <p>{t("超出上限后才出现纵向滚动条。", "The vertical scrollbar appears only past the cap.")}</p>
            </div>
          </ScrollArea>
        </div>
        <div className="flex min-w-0 flex-col gap-2">
          <p className="text-[11px] font-medium text-[var(--star-fg-2)]">
            {t("固定高度 · height=\"7rem\"", "Fixed height · height=\"7rem\"")}
          </p>
          <ScrollArea
            height="7rem"
            className="rounded-[var(--star-radius-md)] border border-[var(--star-border)] p-3"
          >
            <div className="flex flex-col gap-2 text-xs text-[var(--star-fg-2)]">
              <p>{t("内容少也保持 7rem。", "Stays at 7rem even with little content.")}</p>
              <p>{t("适合需要固定视觉高度的面板。", "Suits panels that need a fixed visual height.")}</p>
            </div>
          </ScrollArea>
        </div>
      </div>

      <div className="pg-demo-grid">
        <ScrollArea size="thin" maxHeight="7rem" fade className="rounded-[var(--star-radius-md)] border border-[var(--star-border)] p-3">
          <div className="flex flex-col gap-2 text-xs text-[var(--star-fg-2)]">
            {Array.from({ length: 12 }, (_, index) => (
              <p key={index}>{t(`thin + fade：第 ${index + 1} 行`, `thin + fade: line ${index + 1}`)}</p>
            ))}
          </div>
        </ScrollArea>
        <ScrollArea size="default" maxHeight="7rem" className="rounded-[var(--star-radius-md)] border border-[var(--star-border)] p-3">
          <div className="flex flex-col gap-2 text-xs text-[var(--star-fg-2)]">
            {Array.from({ length: 12 }, (_, index) => (
              <p key={index}>{t(`default：第 ${index + 1} 行`, `default: line ${index + 1}`)}</p>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
