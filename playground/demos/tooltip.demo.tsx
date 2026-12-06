import { Button, Tooltip } from "@heikeson/starui";

/** 提示气泡：悬停或聚焦出现，纯 CSS 驱动。 */
export function TooltipDemo() {
  return (
    <div className="flex flex-wrap items-center gap-4 py-10">
      <Tooltip content="上方提示" side="top">
        <Button variant="outline">上方</Button>
      </Tooltip>
      <Tooltip content="下方提示" side="bottom">
        <Button variant="outline">下方</Button>
      </Tooltip>
      <Tooltip content="左侧提示" side="left">
        <Button variant="ghost">左侧</Button>
      </Tooltip>
      <Tooltip content="悬停或 Tab 聚焦时出现" side="right">
        <Button variant="ghost">右侧</Button>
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
  );
}
