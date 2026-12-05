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
        hint="最多 2 MB；支持拖拽"
        onFiles={(files) => setNames(files.map((file) => file.name))}
      />
      {names.length ? (
        <p className="text-xs text-[var(--star-fg-3)]">已选：{names.join("、")}</p>
      ) : null}
    </div>
  );
}
