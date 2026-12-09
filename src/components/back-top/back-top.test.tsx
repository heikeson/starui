import { describe, expect, it } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { BackTop } from "./back-top";

describe("BackTop", () => {
  it("未超过阈值时不渲染", () => {
    render(<BackTop threshold={200} />);

    expect(screen.queryByRole("button", { name: "回到顶部" })).toBeNull();
  });

  it("滚动超过阈值后出现", async () => {
    render(<BackTop threshold={100} />);

    window.scrollY = 400;
    window.dispatchEvent(new Event("scroll"));

    await waitFor(() =>
      expect(screen.getByRole("button", { name: "回到顶部" })).toBeInTheDocument(),
    );
    expect(screen.getByRole("button", { name: "回到顶部" })).toHaveAttribute(
      "data-position",
      "bottom-right",
    );
    expect(screen.getByRole("button", { name: "回到顶部" })).toHaveClass("right-4");
    window.scrollY = 0;
  });

  it("浮层挂到 body，不受带 container-type 的祖先限制", async () => {
    const { container } = render(
      <div data-testid="bounded" style={{ containerType: "inline-size" }}>
        <BackTop threshold={100} />
      </div>,
    );

    window.scrollY = 400;
    window.dispatchEvent(new Event("scroll"));

    const button = await screen.findByRole("button", { name: "回到顶部" });
    expect(container.contains(button)).toBe(false);
    expect(button.closest("[data-star-portal-scope]")?.parentElement).toBe(document.body);
    expect(button).toHaveClass("fixed");
    window.scrollY = 0;
  });

  it("container 可指定挂载节点", async () => {
    const host = document.createElement("div");
    document.body.appendChild(host);
    render(<BackTop threshold={100} container={host} />);

    window.scrollY = 400;
    window.dispatchEvent(new Event("scroll"));

    const button = await screen.findByRole("button", { name: "回到顶部" });
    expect(button.closest("[data-star-portal-scope]")?.parentElement).toBe(host);
    window.scrollY = 0;
    host.remove();
  });
});
