import { useState } from "react";
import { Input } from "@heikeson/starui";

/** 输入框：三档尺寸、前后缀、清除按钮与校验态。 */
export function InputDemo() {
  const [keyword, setKeyword] = useState("starui");

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Input size="sm" placeholder="小号 · 32" />
      <Input placeholder="中号 · 40" />
      <Input size="lg" placeholder="大号 · 48" />
      <Input size={36} placeholder="单实例 · size=36" />

      <Input
        value={keyword}
        onChange={(event) => setKeyword(event.target.value)}
        onClear={() => setKeyword("")}
        clearable
        prefix={
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4 4" strokeLinecap="round" />
          </svg>
        }
        placeholder="搜索组件"
      />

      <Input prefix={<span className="text-xs">¥</span>} suffix="元" placeholder="金额" />
      <Input invalid defaultValue="格式不对" />
      <Input status="success" defaultValue="校验通过" />
      <Input status="warning" defaultValue="需要确认" />
      <div className="flex w-full">
        <Input addonBefore="https://" placeholder="域名" />
      </div>
      <div className="flex w-full">
        <Input addonAfter=".com" placeholder="站点名" />
      </div>
      <Input showCount maxLength={24} defaultValue="最多 24 个字符" />
    </div>
  );
}
