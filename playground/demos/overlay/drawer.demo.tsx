import { useState } from "react";
import {
  Button,
  Drawer,
  DrawerClose,
  Switch,
  type DrawerSide,
  type DrawerSize,
} from "@heikeson/starui";

const SIDES: { side: DrawerSide; label: string }[] = [
  { side: "bottom", label: "底部" },
  { side: "top", label: "顶部" },
  { side: "left", label: "左侧" },
  { side: "right", label: "右侧" },
];

const SIZES: DrawerSize[] = ["sm", "md", "lg", "full"];

/** 抽屉：四向弹出、遮罩可关；下面另有一个 push 模式，把内容挤开而不是盖住。 */
export function DrawerDemo() {
  const [side, setSide] = useState<DrawerSide>("bottom");
  const [open, setOpen] = useState(false);
  const [mask, setMask] = useState(true);
  const [size, setSize] = useState<DrawerSize>("md");
  const [pushOpen, setPushOpen] = useState(true);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {SIDES.map((item) => (
            <Button
              key={item.side}
              size="sm"
              variant="outline"
              onClick={() => {
                setSide(item.side);
                setOpen(true);
              }}
            >
              {item.label}
            </Button>
          ))}
          <span className="flex items-center gap-2 text-xs text-[var(--star-fg-2)]">
            <Switch size="sm" checked={mask} onCheckedChange={setMask} aria-label="显示遮罩" />
            遮罩 {mask ? "开" : "关"}
          </span>
          {SIZES.map((item) => (
            <Button
              key={item}
              size="sm"
              type={size === item ? "primary" : "default"}
              onClick={() => setSize(item)}
            >
              {item}
            </Button>
          ))}
        </div>

        <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
          上下抽屉拖顶部手柄、左右拖内侧边缘即可收起；Esc、点面板外、右上角 × 同样有效，退场比进场短得多。
        </p>
      </div>

      <Drawer
        open={open}
        onOpenChange={setOpen}
        side={side}
        mask={mask}
        size={size}
        title={`${SIDES.find((item) => item.side === side)?.label}抽屉`}
        description="四个方向共用同一套头部、正文与底部结构。"
        footer={
          <>
            <DrawerClose onClick={() => setOpen(false)}>取消</DrawerClose>
            <Button onClick={() => setOpen(false)}>应用筛选</Button>
          </>
        }
      >
        <div className="flex flex-col gap-2 text-sm text-[var(--star-fg-2)]">
          <p>正文区域可滚动，头部与底部固定不动。</p>
          <p>抽屉尺寸可通过 size 调整，左右默认 20rem、上下默认 18rem。</p>
        </div>
      </Drawer>

      <div className="flex flex-col gap-2">
        <p className="text-xs text-[var(--star-fg-3)]">
          push 模式：不占浮层，插进 flex 布局把相邻内容挤开（宽度过渡，内层不压扁）
        </p>
        <div className="flex h-56 overflow-hidden rounded-[var(--star-radius-lg)] border border-[var(--star-border)]">
          <Drawer
            mode="push"
            side="left"
            open={pushOpen}
            onOpenChange={setPushOpen}
            title="导航"
            size="12rem"
            showClose
          >
            <ul className="flex flex-col gap-1 text-sm text-[var(--star-fg-2)]">
              <li>概览</li>
              <li>部署</li>
              <li>设置</li>
            </ul>
          </Drawer>
          <div className="min-w-0 flex-1 bg-[var(--star-surface)] p-4 text-sm text-[var(--star-fg-2)]">
            主内容区：抽屉展开时被挤压，而不是被盖住。
          </div>
        </div>
        <Button size="sm" variant="outline" className="self-start" onClick={() => setPushOpen((v) => !v)}>
          {pushOpen ? "收起 push 抽屉" : "展开 push 抽屉"}
        </Button>
      </div>
    </div>
  );
}
