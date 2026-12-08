import { Button, Tooltip } from "@heikeson/starui";

/** 提示气泡：悬停 / 聚焦出现，触摸按下也会显示并在松手后短暂保留。 */
export function TooltipDemo() {
  return (
    <div className="flex w-full flex-col gap-4 py-10">
      <div className="grid grid-cols-2 justify-items-center gap-4">
        <Tooltip content="悬停、Tab 聚焦或触摸按下时出现" side="right">
          <Button variant="ghost">右侧</Button>
        </Tooltip>
        <Tooltip content="左侧提示" side="left">
          <Button variant="ghost">左侧</Button>
        </Tooltip>
      </div>
      <div className="pg-demo-tooltip-grid">
        <Tooltip content="上方提示" side="top">
          <Button variant="outline">上方</Button>
        </Tooltip>
        <Tooltip content="下方提示" side="bottom">
          <Button variant="outline">下方</Button>
        </Tooltip>
        <Tooltip content="浅色气泡" variant="light" arrow={false}>
          <Button variant="outline">light / 无箭头</Button>
        </Tooltip>
        <Tooltip content="点击切换，再点关闭" trigger="click" maxWidth="10rem">
          <Button variant="ghost">click 触发</Button>
        </Tooltip>
        <Tooltip content="聚焦时出现" trigger="focus">
          <Button variant="ghost">focus 触发</Button>
        </Tooltip>
      </div>
    </div>
  );
}
