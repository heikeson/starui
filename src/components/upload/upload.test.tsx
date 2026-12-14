import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Upload } from "./upload";

function file(name: string, size: number) {
  const blob = new File(["x"], name, { type: "text/plain" });
  Object.defineProperty(blob, "size", { value: size });
  return blob;
}

describe("Upload", () => {
  it("选择文件后回调并列在列表里", () => {
    const onFiles = vi.fn();
    const { container } = render(<Upload onFiles={onFiles} />);
    const input = container.querySelector("input[type=file]") as HTMLInputElement;

    fireEvent.change(input, { target: { files: [file("a.txt", 2048)] } });

    expect(onFiles).toHaveBeenCalledOnce();
    expect(screen.getByText("a.txt")).toBeVisible();
  });

  it("超过大小上限的文件被跳过并提示", () => {
    const onFiles = vi.fn();
    const { container } = render(<Upload maxSize={1} onFiles={onFiles} />);
    const input = container.querySelector("input[type=file]") as HTMLInputElement;

    fireEvent.change(input, { target: { files: [file("big.bin", 5 * 1024 * 1024)] } });

    expect(onFiles).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toHaveTextContent("超过 1 MB");
  });

  it("禁用时写出 disabled 状态且文件输入不可用", () => {
    const { container } = render(<Upload disabled />);
    const root = container.querySelector("[data-star-upload]");

    expect(root).toHaveAttribute("data-status", "disabled");
    expect(container.querySelector("input[type=file]")).toBeDisabled();
  });
});
