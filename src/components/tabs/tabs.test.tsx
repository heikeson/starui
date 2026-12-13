import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";

function renderTabs() {
  return render(
    <Tabs defaultValue="one">
      <TabsList aria-label="示例">
        <TabsTrigger value="one">第一</TabsTrigger>
        <TabsTrigger value="two">第二</TabsTrigger>
        <TabsTrigger value="three">第三</TabsTrigger>
      </TabsList>
      <TabsContent value="one">面板一</TabsContent>
      <TabsContent value="two">面板二</TabsContent>
      <TabsContent value="three">面板三</TabsContent>
    </Tabs>,
  );
}

describe("Tabs", () => {
  it("plain 变体：标签栏无外壳、选中项不带边框", () => {
    const { container } = render(
      <Tabs defaultValue="one" variant="plain">
        <TabsList aria-label="无外壳">
          <TabsTrigger value="one">第一</TabsTrigger>
        </TabsList>
        <TabsContent value="one">面板一</TabsContent>
      </Tabs>,
    );
    const list = container.querySelector("[data-star-tabs-list]");
    const tab = container.querySelector('[role="tab"]');
    expect(list?.className).toContain("p-0");
    expect(list?.className).not.toContain("border-[var(--star-border)]");
    expect(tab?.className).toContain("bg-[var(--star-surface-2)]");
    expect(tab?.className).not.toContain("shadow-[var(--star-shadow-raise)]");
  });

  it("responsive 三态：不传自动（无属性）、true / false 分别写入 data-responsive", () => {
    const tabs = () => document.querySelector("[data-star-tabs]");
    const view = (responsive?: boolean) => (
      <Tabs defaultValue="one" orientation="vertical" responsive={responsive}>
        <TabsList aria-label="方向">
          <TabsTrigger value="one">第一</TabsTrigger>
        </TabsList>
      </Tabs>
    );

    const { rerender } = render(view());
    expect(tabs()).not.toHaveAttribute("data-responsive");

    rerender(view(true));
    expect(tabs()).toHaveAttribute("data-responsive", "true");

    rerender(view(false));
    expect(tabs()).toHaveAttribute("data-responsive", "false");
  });

  it("size 传数字时按 px 写触发器高度", () => {
    render(
      <Tabs defaultValue="one" size={36}>
        <TabsList aria-label="尺寸">
          <TabsTrigger value="one">第一</TabsTrigger>
        </TabsList>
      </Tabs>,
    );

    expect(screen.getByRole("tab", { name: "第一" })).toHaveStyle({ height: "36px" });
  });

  it("默认展示第一个面板", () => {
    renderTabs();

    expect(screen.getByRole("tab", { name: "第一" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("面板一")).toBeVisible();
    expect(screen.queryByText("面板二")).not.toBeVisible();
    expect(screen.getByRole("tabpanel")).toHaveAttribute("data-star-tabs-panel");
  });

  it("点击切换选中项", async () => {
    renderTabs();

    await userEvent.click(screen.getByRole("tab", { name: "第二" }));

    expect(screen.getByRole("tab", { name: "第二" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("面板二")).toBeVisible();
  });

  it("方向键在选项间移动并激活", async () => {
    renderTabs();
    screen.getByRole("tab", { name: "第一" }).focus();

    await userEvent.keyboard("{ArrowRight}");

    expect(screen.getByRole("tab", { name: "第二" })).toHaveAttribute("aria-selected", "true");
  });

  it("默认渲染选中指示条", () => {
    const { container } = renderTabs();

    expect(container.querySelector("[data-star-tabs-indicator]")).not.toBeNull();
  });

  it("animated 为 false 时不渲染指示条", () => {
    const { container } = render(
      <Tabs defaultValue="one" animated={false}>
        <TabsList aria-label="示例">
          <TabsTrigger value="one">第一</TabsTrigger>
          <TabsTrigger value="two">第二</TabsTrigger>
        </TabsList>
        <TabsContent value="one">面板一</TabsContent>
        <TabsContent value="two">面板二</TabsContent>
      </Tabs>,
    );

    expect(container.querySelector("[data-star-tabs-indicator]")).toBeNull();
    expect(screen.getByRole("tab", { name: "第一" })).toHaveAttribute("aria-selected", "true");
  });

  it("纵向标签铺满列表宽度并让面板内部滚动", () => {
    render(
      <Tabs defaultValue="one" orientation="vertical">
        <TabsList aria-label="纵向示例">
          <TabsTrigger value="one">第一</TabsTrigger>
          <TabsTrigger value="two">第二</TabsTrigger>
        </TabsList>
        <TabsContent value="one">面板一</TabsContent>
        <TabsContent value="two">面板二</TabsContent>
      </Tabs>,
    );

    expect(screen.getByRole("tab", { name: "第一" })).toHaveClass("w-full");
    expect(screen.getByRole("tabpanel")).toHaveAttribute("data-star-scroll");
    expect(screen.getByRole("tabpanel")).toHaveClass("overflow-y-auto");
  });
});
