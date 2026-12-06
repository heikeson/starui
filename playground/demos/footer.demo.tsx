import { Footer } from "@heikeson/starui";

/** 页脚：simple / columns / social 三种版式，分隔线与槽位可换。 */
export function FooterDemo() {
  return (
    <div className="flex flex-col gap-5">
      <div className="overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)]">
        <Footer
          links={[
            { label: "组件", href: "#components" },
            { label: "文档", href: "#docs" },
            { label: "更新记录", href: "#changelog" },
          ]}
          copyright="© 2026 StarUI"
        />
      </div>

      <div className="overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)]">
        <Footer
          variant="social"
          brand={<p className="text-sm font-semibold text-[var(--star-fg)]">StarUI</p>}
          links={[{ label: "GitHub", href: "#github" }, { label: "npm", href: "#npm" }]}
          social={<span className="text-xs text-[var(--star-fg-3)]">社交槽位</span>}
        />
      </div>

      <div className="overflow-hidden rounded-[var(--star-radius-md)] border border-[var(--star-border)]">
        <Footer
          variant="columns"
          brand={<p className="text-sm leading-relaxed">令牌驱动、无全局重置的 React 组件库。</p>}
          columns={[
            { title: "产品", links: [{ label: "组件", href: "#components" }, { label: "主题", href: "#theme" }] },
            { title: "资源", links: [{ label: "文档", href: "#docs" }, { label: "示例", href: "#demos" }] },
            { title: "社区", links: [{ label: "GitHub", href: "#github" }, { label: "反馈", href: "#issues" }] },
          ]}
          copyright="MIT License"
        />
      </div>
    </div>
  );
}
