import { useState } from "react";
import { Button, FormSection, Input, Switch, Textarea } from "@heikeson/starui";

/** 表单分段：plain / card 两种外观，标题右侧可放操作区。 */
export function FormSectionDemo() {
  const [animated, setAnimated] = useState(true);

  return (
    <div className="flex flex-col gap-5">
      <span className="flex items-center gap-2 text-xs text-[var(--star-fg-2)]">
        <Switch checked={animated} onCheckedChange={setAnimated} aria-label="入场动画" />
        入场动画 {animated ? "开" : "关"}
      </span>
      <FormSection
        title="基础信息"
        description="用于列表、归档与搜索结果展示。"
        extra={<Button size="sm" type="text">恢复默认</Button>}
        animated={animated}
      >
        <label className="flex flex-col gap-1.5 text-xs text-[var(--star-fg-2)]">
          标题
          <Input placeholder="例如：如何设计一个组件库" />
        </label>
        <label className="flex flex-col gap-1.5 text-xs text-[var(--star-fg-2)]">
          摘要
          <Textarea placeholder="一两句话说明文章内容" rows={3} />
        </label>
      </FormSection>

      <FormSection title="发布设置" description="只在保存后生效。" variant="card" animated={animated}>
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm text-[var(--star-fg)]">允许评论</span>
          <Switch defaultChecked aria-label="允许评论" />
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm text-[var(--star-fg)]">置顶推荐</span>
          <Switch aria-label="置顶推荐" />
        </div>
      </FormSection>
    </div>
  );
}
