import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { buildPaginationItems, Pagination } from "./pagination";

describe("buildPaginationItems", () => {
  it("首页只显示开头一段", () => {
    expect(buildPaginationItems(1, 10)).toEqual([1, 2, "ellipsis", 10]);
  });

  it("中间页两侧各留一个", () => {
    expect(buildPaginationItems(5, 10)).toEqual([1, "ellipsis", 4, 5, 6, "ellipsis", 10]);
  });

  it("页数很少时全部显示，不出现省略号", () => {
    expect(buildPaginationItems(2, 3)).toEqual([1, 2, 3]);
  });
});

describe("Pagination", () => {
  it("当前页带 aria-current，点下一页回调", async () => {
    const onPageChange = vi.fn();
    render(<Pagination total={120} defaultPage={2} onPageChange={onPageChange} />);

    expect(screen.getByRole("button", { name: "第 2 页" })).toHaveAttribute(
      "aria-current",
      "page",
    );

    await userEvent.click(screen.getByRole("button", { name: "下一页" }));

    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it("首页禁用上一页", () => {
    render(<Pagination total={120} />);

    expect(screen.getByRole("button", { name: "上一页" })).toBeDisabled();
  });

  it("切换每页条数会回调并回到第 1 页", async () => {
    const onPageSizeChange = vi.fn();
    const onPageChange = vi.fn();
    render(
      <Pagination
        total={120}
        defaultPage={3}
        showPageSize
        onPageSizeChange={onPageSizeChange}
        onPageChange={onPageChange}
      />,
    );

    await userEvent.click(screen.getByRole("combobox", { name: "每页条数" }));
    await userEvent.click(screen.getByRole("option", { name: "20" }));

    expect(onPageSizeChange).toHaveBeenCalledWith(20);
    expect(onPageChange).toHaveBeenCalledWith(1);
  });

  it("跳页输入越界时夹到最后一页", async () => {
    const onPageChange = vi.fn();
    render(<Pagination total={60} showJumper onPageChange={onPageChange} />);

    const input = screen.getByRole("textbox", { name: "跳至页码" });
    await userEvent.type(input, "999{Enter}");

    expect(onPageChange).toHaveBeenCalledWith(6);
  });

  it("hrefBuilder 链接形态：页码与前后页渲染为 <a>，当前页带 aria-current", () => {
    render(
      <Pagination total={60} page={2} hrefBuilder={(p) => `/list?page=${p}`} />,
    );

    const current = screen.getByRole("link", { name: "第 2 页" });
    expect(current).toHaveAttribute("href", "/list?page=2");
    expect(current).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "上一页" })).toHaveAttribute("href", "/list?page=1");
    expect(screen.getByRole("link", { name: "下一页" })).toHaveAttribute("href", "/list?page=3");
    expect(screen.queryByRole("link", { name: "第 1 页" })).toHaveAttribute("href", "/list?page=1");
  });

  it("totalPages 直接指定总页数", () => {
    render(<Pagination total={0} totalPages={7} page={1} hrefBuilder={(p) => `?p=${p}`} />);

    expect(screen.getByRole("link", { name: "第 7 页" })).toBeInTheDocument();
  });

  it("size 传数字时页码按钮按 px 方形渲染", () => {
    render(<Pagination total={120} size={44} />);

    const nav = document.querySelector("[data-star-pagination]");
    expect(nav).toHaveAttribute("data-size", "44");
    expect(nav).toHaveStyle({ "--star-pagination-size": "44px" });
    expect(screen.getByRole("button", { name: "第 1 页" })).toHaveClass(
      "min-w-[var(--star-pagination-size)]",
    );
  });

  it("size 变化后高亮块按新尺寸重新测量", () => {
    const leftSpy = vi.spyOn(HTMLElement.prototype, "offsetLeft", "get").mockReturnValue(72);
    const widthSpy = vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(36);
    try {
      const { rerender } = render(<Pagination total={30} page={2} size="md" />);
      const pill = document.querySelector<HTMLElement>("[data-star-pagination-pill]");
      expect(pill?.style.width).toBe("36px");

      widthSpy.mockReturnValue(40);
      rerender(<Pagination total={30} page={2} size="lg" />);
      expect(pill?.style.width).toBe("40px");
    } finally {
      leftSpy.mockRestore();
      widthSpy.mockRestore();
    }
  });
});
