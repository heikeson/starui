import { Footer } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 页脚：simple / columns / social 三种版式，分隔线与槽位可换。 */
export function FooterDemo() {
  const { t } = useI18n();

  return (
    <div className="flex flex-col gap-5">
      <div className="overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)]">
        <Footer
          links={[
            { label: t("组件", "Components"), href: "#components" },
            { label: t("文档", "Docs"), href: "#docs" },
            { label: t("更新记录", "Changelog"), href: "#changelog" },
          ]}
          copyright="© 2026 StarUI"
        />
      </div>

      <div className="overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)]">
        <Footer
          variant="social"
          brand={<p className="text-sm font-semibold text-[var(--star-fg)]">StarUI</p>}
          links={[{ label: "GitHub", href: "#github" }, { label: "npm", href: "#npm" }]}
          social={<span className="text-xs text-[var(--star-fg-3)]">{t("社交槽位", "Social slot")}</span>}
        />
      </div>

      <div className="overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)]">
        <Footer
          variant="columns"
          brand={
            <p className="text-sm leading-relaxed">
              {t("令牌驱动、无全局重置的 React 组件库。", "A token-driven React component library without global resets.")}
            </p>
          }
          columns={[
            {
              title: t("产品", "Product"),
              links: [
                { label: t("组件", "Components"), href: "#components" },
                { label: t("主题", "Themes"), href: "#theme" },
              ],
            },
            {
              title: t("资源", "Resources"),
              links: [
                { label: t("文档", "Docs"), href: "#docs" },
                { label: t("示例", "Demos"), href: "#demos" },
              ],
            },
            {
              title: t("社区", "Community"),
              links: [
                { label: "GitHub", href: "#github" },
                { label: t("反馈", "Feedback"), href: "#issues" },
              ],
            },
          ]}
          copyright="MIT License"
        />
      </div>
    </div>
  );
}
