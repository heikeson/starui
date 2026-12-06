import { ScrollArea } from "@heikeson/starui";

/** 滚动区域：把系统默认滚动条换成细圆角样式；默认允许滚动链，短内容不会截断外层滚动。 */
export function ScrollAreaDemo() {
  return (
    <div className="flex flex-col gap-4">
      <ScrollArea maxHeight="11rem" className="rounded-[var(--star-radius-lg)] border border-[var(--star-border)] p-3">
        <div className="flex flex-col gap-2 text-xs leading-relaxed text-[var(--star-fg-2)]">
          {Array.from({ length: 24 }, (_, index) => (
            <p key={index}>
              第 {index + 1} 行：滚动条现在是 8px 细圆角，悬停会加深；滚到尽头后滚轮继续带动外层页面。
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
              卡片 {index + 1}
            </div>
          ))}
        </div>
      </ScrollArea>

      <div className="grid gap-4 sm:grid-cols-2">
        <ScrollArea size="thin" maxHeight="7rem" fade className="rounded-[var(--star-radius-md)] border border-[var(--star-border)] p-3">
          <div className="flex flex-col gap-2 text-xs text-[var(--star-fg-2)]">
            {Array.from({ length: 12 }, (_, index) => (
              <p key={index}>thin + fade：第 {index + 1} 行</p>
            ))}
          </div>
        </ScrollArea>
        <ScrollArea size="default" maxHeight="7rem" className="rounded-[var(--star-radius-md)] border border-[var(--star-border)] p-3">
          <div className="flex flex-col gap-2 text-xs text-[var(--star-fg-2)]">
            {Array.from({ length: 12 }, (_, index) => (
              <p key={index}>default：第 {index + 1} 行</p>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
