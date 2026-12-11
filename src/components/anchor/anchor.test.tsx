import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Anchor, type AnchorItem } from "./anchor";

const ITEMS: AnchorItem[] = [
  {
    id: "intro",
    title: "简介",
    children: [
      { id: "install", title: "安装" },
      { id: "usage", title: "用法" },
    ],
  },
  { id: "api", title: "API" },
];

afterEach(() => {
  vi.restoreAllMocks();
  document.body.innerHTML = "";
});

describe("Anchor", () => {
  it("递归渲染嵌套条目并输出深度", () => {
    const { container } = render(<Anchor items={ITEMS} observe={false} />);

    expect(screen.getByRole("navigation", { name: "页面目录" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "安装" })).toBeInTheDocument();
    expect(container.querySelectorAll("[data-star-anchor-list]")).toHaveLength(2);
    expect(screen.getByRole("link", { name: "安装" })).toHaveStyle({ paddingLeft: "22px" });
  });

  it("受控高亮写入 aria-current", () => {
    const { container } = render(<Anchor items={ITEMS} activeId="usage" observe={false} />);
    expect(screen.getByRole("link", { name: "用法" })).toHaveAttribute(
      "aria-current",
      "location",
    );
    expect(container.querySelector("[data-star-anchor-indicator]")).toBeTruthy();
  });

  it("点击滚动到目标并回传高亮", async () => {
    const onActiveChange = vi.fn();
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    const target = document.createElement("div");
    target.id = "api";
    document.body.appendChild(target);

    render(
      <Anchor items={ITEMS} observe={false} onActiveChange={onActiveChange} offset={40} />,
    );
    await userEvent.click(screen.getByRole("link", { name: "API" }));

    expect(onActiveChange).toHaveBeenCalledWith("api");
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
  });

  it("禁用条目不触发滚动", async () => {
    const onActiveChange = vi.fn();
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    render(
      <Anchor
        items={[{ id: "hidden", title: "隐藏章节", disabled: true }]}
        observe={false}
        onActiveChange={onActiveChange}
      />,
    );

    await userEvent.click(screen.getByRole("link", { name: "隐藏章节" }));
    expect(onActiveChange).not.toHaveBeenCalled();
    expect(scrollTo).not.toHaveBeenCalled();
  });
});
