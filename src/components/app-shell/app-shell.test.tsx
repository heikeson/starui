import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { AppShell } from "./app-shell";

describe("AppShell", () => {
  it("渲染四个槽位与侧栏可访问名称", () => {
    render(
      <AppShell
        header={<span>顶栏</span>}
        sidebar={<span>导航</span>}
        footer={<span>页脚</span>}
      >
        <p>内容</p>
      </AppShell>,
    );

    expect(screen.getByText("顶栏")).toBeVisible();
    expect(screen.getByRole("complementary", { name: "侧边导航" })).toContainElement(
      screen.getByText("导航"),
    );
    expect(screen.getByRole("complementary", { name: "侧边导航" })).toHaveAttribute(
      "data-star-scroll",
    );
    expect(screen.getByRole("main")).toContainElement(screen.getByText("内容"));
    expect(screen.getByText("页脚")).toBeVisible();
  });

  it("侧栏可以换到右侧，并由 CSS 变量控制宽度", () => {
    const { container } = render(
      <AppShell
        sidebarPlacement="right"
        sidebarWidth="18rem"
        headerHeight="3.5rem"
        sidebar={<span>右侧导航</span>}
      >
        <span>正文</span>
      </AppShell>,
    );

    const shell = container.firstElementChild as HTMLElement;
    expect(shell.style.getPropertyValue("--star-shell-sidebar")).toBe("18rem");
    expect(shell.style.getPropertyValue("--star-shell-header")).toBe("3.5rem");
    expect(screen.getByRole("main").compareDocumentPosition(screen.getByRole("complementary"))).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
  });

  it("contentWidth 映射到令牌，任意长度原样生效", () => {
    const { container, rerender } = render(<AppShell contentWidth="prose">x</AppShell>);
    expect((screen.getByRole("main").firstElementChild as HTMLElement).style.maxWidth).toBe(
      "var(--star-content-prose)",
    );

    rerender(<AppShell contentWidth="72rem">x</AppShell>);
    expect((screen.getByRole("main").firstElementChild as HTMLElement).style.maxWidth).toBe("72rem");
    expect(container.firstElementChild).toHaveAttribute("data-star-app-shell");
  });

  it("窄容器侧栏可切换为横向导航条", () => {
    const { container, rerender } = render(<AppShell sidebar={<span>导航</span>}>x</AppShell>);
    expect(container.firstElementChild).toHaveAttribute("data-mobile-sidebar", "stack");

    rerender(
      <AppShell mobileSidebar="row" sidebar={<span>导航</span>}>
        x
      </AppShell>,
    );
    expect(container.firstElementChild).toHaveAttribute("data-mobile-sidebar", "row");
  });
});
