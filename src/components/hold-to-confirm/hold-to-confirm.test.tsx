import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { HoldToConfirm } from "./hold-to-confirm";

describe("HoldToConfirm", () => {
  it("按住到时长后触发一次回调", async () => {
    const onConfirm = vi.fn();
    render(<HoldToConfirm onConfirm={onConfirm} duration={40} label="按住删除" />);
    const button = screen.getByRole("button", { name: /按住删除/ });

    fireEvent.keyDown(button, { key: "Enter" });

    await waitFor(() => expect(onConfirm).toHaveBeenCalledTimes(1));
    expect(button).toHaveTextContent("已确认");
    const fill = button.querySelector("span.absolute") as HTMLElement;
    expect(fill.style.transform).toBe("scaleX(1)");
    expect(fill.style.width).toBe("");
  });

  it("提前松手取消，不触发回调", async () => {
    const onConfirm = vi.fn();
    render(<HoldToConfirm onConfirm={onConfirm} duration={400} label="按住删除" />);
    const button = screen.getByRole("button", { name: /按住删除/ });

    fireEvent.keyDown(button, { key: "Enter" });
    await waitFor(() => expect(button).toHaveTextContent("继续按住"));
    fireEvent.keyUp(button, { key: "Enter" });

    expect(onConfirm).not.toHaveBeenCalled();
    expect(button).toHaveTextContent("按住删除");
  });

  it("禁用时不触发确认回调并保持 idle 状态", () => {
    const onConfirm = vi.fn();
    render(<HoldToConfirm disabled duration={20} onConfirm={onConfirm} label="按住删除" />);
    const button = screen.getByRole("button", { name: /按住删除/ });

    expect(button).toBeDisabled();
    fireEvent.keyDown(button, { key: "Enter" });

    expect(onConfirm).not.toHaveBeenCalled();
    expect(button).toHaveAttribute("data-state", "idle");
  });
});
