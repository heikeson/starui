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
});
