import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Image, ImageLightbox } from "./image";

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
    expect(document.querySelector("[data-star-lightbox-image]")).toBeInTheDocument();

    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("size 预设与显式 width 都能控制缩略图尺寸", () => {
    const { rerender } = render(<Image src="/a.png" alt="预设" size="sm" />);
    expect(screen.getByRole("img", { name: "预设" }).closest("[data-preview]") ?? screen.getByRole("img", { name: "预设" }).parentElement).toHaveClass("w-32");

    rerender(<Image src="/a.png" alt="显式" width={240} />);
    const root = screen.getByRole("img", { name: "显式" }).parentElement;
    expect(root).toHaveStyle({ width: "240px" });
  });

  it("灯箱工具栏可放大并复位", async () => {
    render(<Image src="/a.png" alt="封面图" preview />);
    await userEvent.click(screen.getByRole("button", { name: "放大查看：封面图" }));

    await userEvent.click(screen.getByRole("button", { name: "放大" }));
    expect(screen.getByRole("button", { name: "重置缩放" })).toHaveTextContent("125%");

    await userEvent.click(screen.getByRole("button", { name: "重置缩放" }));
    expect(screen.getByRole("button", { name: "重置缩放" })).toHaveTextContent("100%");
  });

  it("灯箱支持按钮与方向键循环切换图片", async () => {
    const images = [
      { src: "/a.png", alt: "第一张" },
      { src: "/b.png", alt: "第二张" },
      { src: "/c.png", alt: "第三张" },
    ];
    render(<ImageLightbox open onOpenChange={() => {}} images={images} />);

    expect(screen.getByRole("dialog", { name: "第一张" })).toBeInTheDocument();
    expect(screen.getByText("1 / 3")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "下一张" }));
    expect(screen.getByRole("dialog", { name: "第二张" })).toBeInTheDocument();

    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("dialog", { name: "第三张" })).toBeInTheDocument();

    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("dialog", { name: "第一张" })).toBeInTheDocument();

    await userEvent.keyboard("{ArrowLeft}");
    expect(screen.getByRole("dialog", { name: "第三张" })).toBeInTheDocument();
  });

  it("Image 多图预览从 previewIndex 打开", async () => {
    const images = [
      { src: "/a.png", alt: "第一张" },
      { src: "/b.png", alt: "第二张" },
    ];
    render(
      <Image
        src="/a.png"
        alt="封面图"
        preview
        previewImages={images}
        previewIndex={1}
      />,
    );

    await userEvent.click(screen.getByRole("button", { name: "放大查看：封面图" }));

    expect(await screen.findByRole("dialog", { name: "第二张" })).toBeInTheDocument();
  });
});
