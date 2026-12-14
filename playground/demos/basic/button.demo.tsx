import { Button, SizeProvider } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 按钮：5 种变体 × 5 档尺寸，含 px 自定义、加载与禁用态。 */
export function ButtonDemo() {
  const { t } = useI18n();

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        <Button>{t("主要操作", "Primary action")}</Button>
        <Button type="default">{t("默认", "Default")}</Button>
        <Button type="dashed">{t("虚线", "Dashed")}</Button>
        <Button type="text">{t("文本", "Text")}</Button>
        <Button type="link">{t("链接", "Link")}</Button>
        <Button danger>{t("危险", "Danger")}</Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm">{t("小号", "Small")}</Button>
        <Button size="md">{t("中号", "Medium")}</Button>
        <Button size="lg">{t("大号", "Large")}</Button>
        <Button size="xl">{t("超大", "Extra large")}</Button>
        <Button size="icon" aria-label={t("新增", "Add")}>
          +
        </Button>
        <Button icon={<span aria-hidden="true">＋</span>}>{t("图标槽位", "Icon slot")}</Button>
        <Button loading>{t("提交中", "Submitting")}</Button>
        <Button disabled>{t("禁用", "Disabled")}</Button>
      </div>
      <div className="w-64">
        <Button block>{t("块级按钮", "Block button")}</Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="secondary">{t("旧版 secondary", "Legacy secondary")}</Button>
        <Button variant="outline">{t("旧版 outline", "Legacy outline")}</Button>
        <Button variant="ghost">{t("旧版 ghost", "Legacy ghost")}</Button>
        <Button variant="danger">{t("旧版 danger", "Legacy danger")}</Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button radius="sm">{t("小圆角", "Small radius")}</Button>
        <Button radius="lg">{t("大圆角", "Large radius")}</Button>
        <Button radius="full">{t("胶囊", "Pill")}</Button>
        <Button radius="12px">{t("自定义 12px", "Custom 12px")}</Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <SizeProvider sm={26} md={34} lg={42}>
          <Button size="sm">26px</Button>
          <Button size="md">34px</Button>
          <Button size="lg">42px</Button>
        </SizeProvider>
        <Button size={44}>{t("单实例 44px", "Single instance 44px")}</Button>
        <Button size={52} radius="full">
          {t("胶囊 52px", "Pill 52px")}
        </Button>
      </div>
    </div>
  );
}
