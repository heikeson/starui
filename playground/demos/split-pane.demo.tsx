import { useState } from "react";
import {
  Button,
  ScrollArea,
  SplitPane,
  SplitPaneMobile,
  Tag,
} from "@heikeson/starui";

const FILES = [
  "tokens.css",
  "theme-provider.tsx",
  "chart.tsx",
  "sortable-tree.tsx",
  "split-pane.tsx",
  "context-menu.tsx",
  "playground/registry.ts",
];

/** 可调整分栏：指针拖动、方向键、双击复位、横纵方向与比例回传。 */
export function SplitPaneDemo() {
  const [value, setValue] = useState(54);
  const [orientation, setOrientation] = useState<"horizontal" | "vertical">(
    "horizontal",
  );
  const [lastResize, setLastResize] = useState(54);
  const [resizing, setResizing] = useState(false);

  const fileList = (
    <ul className="m-0 flex list-none flex-col gap-1 p-0">
      {FILES.map((file, index) => (
        <li
          key={file}
          className={[
            "truncate rounded-[var(--star-radius-sm)] px-2 py-1.5 font-mono text-[11px]",
            index === 3
              ? "bg-[var(--star-primary-soft)] text-[var(--star-primary)]"
              : "text-[var(--star-fg-2)]",
          ].join(" ")}
        >
          {file}
        </li>
      ))}
    </ul>
  );

  const filePanel = (
    <div className="flex h-full min-h-0 flex-col bg-[var(--star-surface)]">
      <div className="shrink-0 border-b border-[var(--star-border)] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--star-fg-3)]">
        文件
      </div>
      <ScrollArea className="min-h-0 flex-1 p-2">{fileList}</ScrollArea>
    </div>
  );

  const mobileFilePanel = (
    <div className="flex h-full min-h-0 flex-col bg-[var(--star-surface)]">
      <ScrollArea className="min-h-0 flex-1 p-2">{fileList}</ScrollArea>
    </div>
  );

  const codePanel = (
    <div className="flex h-full min-h-0 flex-col bg-[var(--star-surface)]">
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[var(--star-border)] px-3 py-2">
        <span className="truncate font-mono text-[10px] text-[var(--star-fg-3)]">
          sortable-tree.tsx
        </span>
        <span className="size-2 shrink-0 rounded-full bg-[var(--star-success)]" />
      </div>
      <ScrollArea className="min-h-0 flex-1 p-4">
        <pre className="m-0 whitespace-pre-wrap break-words font-mono text-[10px] leading-relaxed text-[var(--star-fg-2)] [overflow-wrap:anywhere]">
{`export function SortableTree({ items }) {
  const rows = flattenTree(items, expanded);

  return rows.map((row) => (
    <TreeRow
      key={row.node.id}
      depth={row.depth}
      node={row.node}
    />
  ));
}`}
        </pre>
      </ScrollArea>
    </div>
  );

  return (
    <section className="w-full rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface)] p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold">工作区</h3>
          <p className="mt-1 text-[11px] leading-relaxed text-[var(--star-fg-3)]">
            宽画布拖动分隔条或按方向键调整；窄画布自动切到 SplitPaneMobile，
            用顶部标签切换两栏。
          </p>
        </div>
        <div className="pg-split-pane-controls flex flex-wrap items-center gap-2">
          <Tag size="small" color="primary">
            {resizing ? "调整中 · " : ""}
            {value.toFixed(0)}% / {(100 - value).toFixed(0)}%
          </Tag>
          <Button
            type={orientation === "horizontal" ? "primary" : "default"}
            size="sm"
            onClick={() => setOrientation("horizontal")}
          >
            左右
          </Button>
          <Button
            type={orientation === "vertical" ? "primary" : "default"}
            size="sm"
            onClick={() => setOrientation("vertical")}
          >
            上下
          </Button>
          <Button type="default" size="sm" onClick={() => setValue(50)}>
            复位
          </Button>
        </div>
      </div>

      <div className="h-[23rem] overflow-hidden rounded-[var(--star-radius-lg)] border border-[var(--star-border)] bg-[var(--star-surface-2)]">
        <div className="pg-split-pane-wide h-full">
          <SplitPane
            value={value}
            onValueChange={setValue}
            onResizeStart={() => setResizing(true)}
            onResizeEnd={(next) => {
              setLastResize(next);
              setResizing(false);
            }}
            orientation={orientation}
            min={25}
            max={75}
            dividerSize={12}
            resetValue={50}
            dividerLabel="调整代码面板宽度"
            first={filePanel}
            second={codePanel}
          />
        </div>
        <SplitPaneMobile
          className="pg-split-pane-mobile h-full bg-[var(--star-surface)]"
          first={mobileFilePanel}
          second={codePanel}
          firstLabel="文件"
          secondLabel="代码"
        />
      </div>

      <p className="pg-split-pane-controls mt-3 text-xs text-[var(--star-fg-3)]">
        当前比例 {value.toFixed(1)}%，最近一次调整结束于 {lastResize.toFixed(1)}%。
      </p>
    </section>
  );
}
