/**
 * @file 扁平楼中楼列表测试
 * @description 覆盖子孙归组、depth 跳跃、待审标记、加载 / 空态 / 加载更多三态与自定义渲染槽。
 * @created 2026-12-11 22:04
 * @updated 2026-12-11 22:04
 */
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CommentList, type CommentItem } from "./comment-list";

function makeItem(overrides: Partial<CommentItem> & Pick<CommentItem, "id">): CommentItem {
  return {
    depth: 0,
    rootId: overrides.id,
    author: { name: "访客" },
    content: `内容 ${overrides.id}`,
    ...overrides,
  };
}

const items: CommentItem[] = [
  makeItem({ id: "a", content: "根评论 A" }),
  makeItem({ id: "a-1", depth: 1, rootId: "a", content: "回复 A1", replyTo: { name: "楼主" } }),
  makeItem({ id: "b", content: "根评论 B" }),
  makeItem({ id: "a-2", depth: 2, rootId: "a", content: "回复 A2" }),
];

describe("CommentList", () => {
  it("子孙按 rootId 平铺回根卡片，顺序保持数组顺序", () => {
    const { container } = render(<CommentList items={items} />);
    const cards = container.querySelectorAll("[data-star-comment-list-item]");

    expect(cards).toHaveLength(2);
    const replies = cards[0].querySelectorAll("[data-star-comment-list-reply]");
    expect(replies).toHaveLength(2);
    expect(replies[0]).toHaveTextContent("回复 A1");
    expect(replies[1]).toHaveTextContent("回复 A2");
    expect(replies[0]).toHaveAttribute("data-depth", "1");
    expect(replies[1]).toHaveAttribute("data-depth", "2");
  });

  it("回复对象在昵称行末渲染「回复 @name」", () => {
    const { container } = render(<CommentList items={items} />);
    const headline = container.querySelectorAll("[data-star-comment-list-meta]")[1];

    expect(headline).toHaveTextContent("回复 @楼主");
  });

  it("待审条目降透明并带可见徽标", () => {
    const { container } = render(
      <CommentList
        items={[
          makeItem({ id: "pending", content: "待审评论", status: "pending" }),
          makeItem({ id: "orphan", depth: 2, rootId: "missing", content: "找不到根" }),
        ]}
      />,
    );
    const first = container.querySelector('[data-status="pending"]') as HTMLElement;

    expect(first).toHaveClass("opacity-70");
    expect(screen.getByRole("note")).toHaveTextContent("待审核");
    // 根评论缺失时自成一张卡，depth 跳跃不报错
    expect(container.querySelectorAll("[data-star-comment-list-item]")).toHaveLength(2);
  });

  it("loading 只渲染骨架并标记 aria-busy", () => {
    const { container } = render(<CommentList loading items={items} />);

    expect(screen.queryByText("根评论 A")).toBeNull();
    expect(container.querySelector("[data-star-comment-list]")).toHaveAttribute(
      "aria-busy",
      "true",
    );
    expect(container.querySelectorAll("[data-star-skeleton]").length).toBeGreaterThan(0);
  });

  it("无数据时渲染空态", () => {
    render(<CommentList />);

    expect(screen.getByText("还没有评论")).toBeVisible();
  });

  it("加载更多：可点击、加载中禁用并标记 aria-busy", () => {
    const onLoadMore = vi.fn();
    const { rerender } = render(
      <CommentList items={items} hasMore onLoadMore={onLoadMore} />,
    );

    fireEvent.click(screen.getByRole("button", { name: "加载更多" }));
    expect(onLoadMore).toHaveBeenCalledTimes(1);

    rerender(<CommentList items={items} hasMore loadingMore onLoadMore={onLoadMore} />);
    const button = screen.getByRole("button", { name: "加载更多" });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
  });

  it("自定义作者行与操作区覆盖默认渲染", () => {
    render(
      <CommentList
        items={items}
        renderAuthor={(item) => <span>作者：{item.author.name}</span>}
        renderActions={(item) => <button type="button">回复 {item.id}</button>}
      />,
    );

    expect(screen.getAllByText("作者：访客").length).toBeGreaterThan(0);
    expect(screen.getByRole("button", { name: "回复 a" })).toBeVisible();
  });

  it("列表使用 ol / li 语义并带可访问名称", () => {
    render(<CommentList items={items} />);

    expect(screen.getByRole("list", { name: "评论列表" })).toBeInTheDocument();
  });
});
