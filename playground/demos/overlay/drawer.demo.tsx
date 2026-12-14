import { useState } from "react";
import {
  Button,
  Drawer,
  DrawerClose,
  Switch,
  type DrawerSide,
  type DrawerSize,
} from "@heikeson/starui";
import { useI18n } from "../../i18n";

const SIZES: DrawerSize[] = ["sm", "md", "lg", "full"];

/** 抽屉：四向弹出、遮罩可关；下面另有一个 push 模式，把内容挤开而不是盖住。 */
export function DrawerDemo() {
  const { t } = useI18n();
  const [side, setSide] = useState<DrawerSide>("bottom");
  const [open, setOpen] = useState(false);
  const [mask, setMask] = useState(true);
  const [size, setSize] = useState<DrawerSize>("md");
  const [pushOpen, setPushOpen] = useState(true);

  const sides: { side: DrawerSide; label: string }[] = [
    { side: "bottom", label: t("底部", "Bottom") },
    { side: "top", label: t("顶部", "Top") },
    { side: "left", label: t("左侧", "Left") },
    { side: "right", label: t("右侧", "Right") },
  ];
  const activeSideLabel = sides.find((item) => item.side === side)?.label ?? "";

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {sides.map((item) => (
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
            <Switch
              size="sm"
              checked={mask}
              onCheckedChange={setMask}
              aria-label={t("显示遮罩", "Show mask")}
            />
            {t(`遮罩 ${mask ? "开" : "关"}`, `Mask ${mask ? "on" : "off"}`)}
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
          {t(
            "上下抽屉拖顶部手柄、左右拖内侧边缘即可收起；Esc、点面板外、右上角 × 同样有效，退场比进场短得多。",
            "Drag the top handle of top/bottom drawers or the inner edge of left/right drawers to dismiss; Esc, clicking outside the panel, and the top-right × work too. Exit is much shorter than enter.",
          )}
        </p>
      </div>

      <Drawer
        open={open}
        onOpenChange={setOpen}
        side={side}
        mask={mask}
        size={size}
        title={t(`${activeSideLabel}抽屉`, `${activeSideLabel} drawer`)}
        description={t(
          "四个方向共用同一套头部、正文与底部结构。",
          "All four sides share the same header, body, and footer structure.",
        )}
        footer={
          <>
            <DrawerClose onClick={() => setOpen(false)}>{t("取消", "Cancel")}</DrawerClose>
            <Button onClick={() => setOpen(false)}>{t("应用筛选", "Apply filters")}</Button>
          </>
        }
      >
        <div className="flex flex-col gap-2 text-sm text-[var(--star-fg-2)]">
          <p>
            {t("正文区域可滚动，头部与底部固定不动。", "The body scrolls while the header and footer stay fixed.")}
          </p>
          <p>
            {t(
              "抽屉尺寸可通过 size 调整，左右默认 20rem、上下默认 18rem。",
              "Drawer size is adjustable via size; left/right default to 20rem and top/bottom to 18rem.",
            )}
          </p>
        </div>
      </Drawer>

      <div className="flex flex-col gap-2">
        <p className="text-xs text-[var(--star-fg-3)]">
          {t(
            "push 模式：不占浮层，插进 flex 布局把相邻内容挤开（宽度过渡，内层不压扁）",
            "Push mode: not an overlay — it sits in the flex layout and pushes siblings aside (animated width, inner content never squashed)",
          )}
        </p>
        <div className="flex h-56 overflow-hidden rounded-[var(--star-radius-lg)] border border-[var(--star-border)]">
          <Drawer
            mode="push"
            side="left"
            open={pushOpen}
            onOpenChange={setPushOpen}
            title={t("导航", "Navigation")}
            size="12rem"
            showClose
          >
            <ul className="flex flex-col gap-1 text-sm text-[var(--star-fg-2)]">
              <li>{t("概览", "Overview")}</li>
              <li>{t("部署", "Deployments")}</li>
              <li>{t("设置", "Settings")}</li>
            </ul>
          </Drawer>
          <div className="min-w-0 flex-1 bg-[var(--star-surface)] p-4 text-sm text-[var(--star-fg-2)]">
            {t(
              "主内容区：抽屉展开时被挤压，而不是被盖住。",
              "Main content: pushed aside when the drawer opens instead of being covered.",
            )}
          </div>
        </div>
        <Button size="sm" variant="outline" className="self-start" onClick={() => setPushOpen((v) => !v)}>
          {pushOpen ? t("收起 push 抽屉", "Collapse push drawer") : t("展开 push 抽屉", "Expand push drawer")}
        </Button>
      </div>
    </div>
  );
}
