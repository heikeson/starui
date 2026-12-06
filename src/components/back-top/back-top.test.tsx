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
});
