import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CopyButton } from "./copy-button";

/**
 * 给 navigator 装上可控的剪贴板实现
 * @param writeText 写入函数
 */
function stubClipboard(writeText: () => Promise<void>) {
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  });
}

describe("CopyButton", () => {
  beforeEach(() => {
    stubClipboard(vi.fn().mockResolvedValue(undefined));
  });

  afterEach(() => {
    Reflect.deleteProperty(navigator, "clipboard");
  });

  it("点击后写入剪贴板并切成成功文案", async () => {
    render(<CopyButton text="npm run dev" />);

    await userEvent.click(screen.getByRole("button", { name: /复制/ }));

    expect(navigator.clipboard.writeText).toHaveBeenCalledWith("npm run dev");
    expect(screen.getByRole("button", { name: /已复制/ })).toBeInTheDocument();
  });

  it("写入失败时提示失败而不是谎报成功", async () => {
    stubClipboard(vi.fn().mockRejectedValue(new Error("denied")));
    render(<CopyButton text="secret" />);

    await userEvent.click(screen.getByRole("button", { name: /复制/ }));

    expect(screen.getByRole("button", { name: /复制失败/ })).toBeInTheDocument();
  });

  it("compact 去掉最小宽度，适合贴在代码行里", () => {
    render(<CopyButton compact label="复制" text="x" />);
    const button = screen.getByRole("button", { name: /复制/ });

    expect(button).toHaveClass("min-w-0");
    expect(button).not.toHaveClass("min-w-[6.5rem]");
  });
});
