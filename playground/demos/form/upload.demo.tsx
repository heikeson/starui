import { useState } from "react";
import { Upload } from "@heikeson/starui";

/** 上传区：拖拽或点击选文件，只负责「选择与列表」，真正的上传由使用方在 onFiles 里做。 */
export function UploadDemo() {
  const [names, setNames] = useState<string[]>([]);

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Upload
        accept="image/*,.pdf"
        maxSize={2}
        maxCount={4}
        listType="picture"
        beforeUpload={(file) => file.size > 1024}
        status="uploading"
        hint="最多 2 MB；支持拖拽"
        onFiles={(files) => setNames(files.map((file) => file.name))}
      />
      <Upload
        disabled
        status="disabled"
        title="禁用状态"
        hint="disabled 优先于 status"
      />
      <Upload status="success" title="成功状态" hint="上传完成后由使用方切换 status" />
      <Upload status="error" title="错误状态" hint="校验失败时切换 status" />
      {names.length ? (
        <p className="text-xs text-[var(--star-fg-3)]">已选：{names.join("、")}</p>
      ) : null}
    </div>
  );
}
