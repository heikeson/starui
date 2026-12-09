import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Footer } from "./footer";

describe("Footer", () => {
  it("simple 变体渲染链接与版权", () => {
    const { container } = render(
      <Footer links={[{ label: "文档", href: "/docs" }, { label: "关于", href: "/about" }]} copyright="© StarUI" />,
    );
    expect(container.querySelector("footer")).toHaveAttribute("data-variant", "simple");
    expect(screen.getByRole("link", { name: "文档" })).toHaveAttribute("href", "/docs");
    expect(screen.getByText("© StarUI")).toBeVisible();
  });

  it("columns 变体渲染品牌与多列", () => {
    render(
      <Footer
        variant="columns"
        brand={<p>StarUI</p>}
        columns={[{ title: "产品", links: [{ label: "组件", href: "/components" }] }]}
      />,
    );
    expect(screen.getByText("StarUI")).toBeVisible();
    expect(screen.getByText("产品")).toBeVisible();
    expect(screen.getByRole("link", { name: "组件" })).toBeVisible();
  });

  it("social 变体渲染槽位并支持按钮链接", async () => {
    const onClick = vi.fn();
    render(<Footer variant="social" links={[{ label: "反馈", onClick }]} social={<span>社交</span>} />);
    await userEvent.click(screen.getByRole("button", { name: "反馈" }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByText("社交")).toBeVisible();
  });

  it("divider=false 不写分隔线类", () => {
    const { container } = render(<Footer divider={false} />);
    expect(container.querySelector("footer")).not.toHaveClass("border-t");
  });

  it("拒绝 javascript: 协议，降级成按钮而不是链接", () => {
    render(<Footer links={[{ label: "恶意", href: "javascript:alert(1)" }]} />);

    expect(screen.queryByRole("link", { name: "恶意" })).toBeNull();
    expect(screen.getByRole("button", { name: "恶意" })).toBeInTheDocument();
  });
});
