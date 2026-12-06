import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Image } from "./image";

describe("Image", () => {
  it("渲染图片与替代文本", () => {
    render(<Image src="/a.png" alt="封面图" width={120} height={80} />);

    expect(screen.getByRole("img", { name: "封面图" })).toBeInTheDocument();
  });

  it("加载失败时显示占位图标", () => {
    const { container } = render(<Image src="/broken.png" alt="坏图" />);
    const img = container.querySelector("img");

    expect(img).not.toBeNull();
    fireEvent.error(img as HTMLImageElement);

    expect(container.querySelector("svg")).not.toBeNull();
  });

  it("加载期间显示流光占位，完成后淡出", () => {
    const { container } = render(<Image src="/a.png" alt="封面图" />);
    const skeleton = container.querySelector("[data-star-skeleton]");

    expect(skeleton).toHaveAttribute("data-animated", "true");
    fireEvent.load(container.querySelector("img") as HTMLImageElement);

    expect(skeleton).toHaveAttribute("data-animated", "false");
    expect(skeleton).toHaveClass("opacity-0");
  });

  it("开启 preview 时点击进入灯箱，Esc 关闭", async () => {
    render(<Image src="/a.png" alt="封面图" preview />);

    await userEvent.click(screen.getByRole("button", { name: "放大查看：封面图" }));
    expect(await screen.findByRole("dialog", { name: "封面图" })).toBeInTheDocument();

    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
});
