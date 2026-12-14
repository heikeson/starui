import { useState } from "react";
import { Input } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 输入框：三档尺寸、前后缀、清除按钮与校验态。 */
export function InputDemo() {
  const { t } = useI18n();
  const [keyword, setKeyword] = useState("starui");

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Input size="sm" placeholder={t("小号 · 32", "Small · 32")} />
      <Input placeholder={t("中号 · 40", "Medium · 40")} />
      <Input size="lg" placeholder={t("大号 · 48", "Large · 48")} />
      <Input size={36} placeholder={t("单实例 · size=36", "One-off · size=36")} />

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
        placeholder={t("搜索组件", "Search components")}
      />

      <Input prefix={<span className="text-xs">¥</span>} suffix={t("元", "CNY")} placeholder={t("金额", "Amount")} />
      <Input invalid defaultValue={t("格式不对", "Invalid format")} />
      <Input status="success" defaultValue={t("校验通过", "Validated")} />
      <Input status="warning" defaultValue={t("需要确认", "Needs confirmation")} />
      <div className="flex w-full">
        <Input addonBefore="https://" placeholder={t("域名", "Domain")} />
      </div>
      <div className="flex w-full">
        <Input addonAfter=".com" placeholder={t("站点名", "Site name")} />
      </div>
      <Input showCount maxLength={24} defaultValue={t("最多 24 个字符", "Up to 24 characters")} />
    </div>
  );
}
