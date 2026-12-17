import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "./popover";

describe("Popover", () => {
  it("触发器 variant=bare 去掉按钮外观", () => {
    render(<Popover><PopoverTrigger variant="bare">打开</PopoverTrigger><PopoverContent>内容</PopoverContent></Popover>);
    expect(screen.getByRole("button", { name: "打开" }).className).not.toContain("border-[var(--star-border-strong)]");
  });

  it("bodyClassName 作用在面板本体，可覆盖库默认外观", () => {
    render(
      <Popover defaultOpen>
        <PopoverTrigger>打开</PopoverTrigger>
        <PopoverContent bodyClassName="bg-transparent p-0 rounded-none">气泡内容</PopoverContent>
      </Popover>,
    );
    const body = screen.getByRole("dialog").querySelector("[data-star-popover-body]");
    expect(body?.className).toContain("bg-transparent");
    expect(body?.className).toContain("p-0");
  });

  it("点击触发器展开并回写 aria-expanded", async () => {
    render(
      <Popover>
        <PopoverTrigger>打开</PopoverTrigger>
        <PopoverContent>气泡内容</PopoverContent>
      </Popover>,
    );
    const trigger = screen.getByRole("button", { name: "打开" });

    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);

    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("dialog")).toHaveTextContent("气泡内容");
  });

  it("Esc 关闭：退场动画播完才卸载", async () => {
    render(
      <Popover defaultOpen>
        <PopoverTrigger>打开</PopoverTrigger>
        <PopoverContent>气泡内容</PopoverContent>
      </Popover>,
    );

    expect(screen.getByRole("dialog")).toHaveAttribute("data-state", "open");
    await userEvent.keyboard("{Escape}");

    // AnimatePresence 在退场期间保留节点，播完才真正移出 DOM
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "打开" })).toHaveFocus();
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("关闭按钮收起内容", async () => {
    render(
      <Popover defaultOpen>
        <PopoverTrigger>打开</PopoverTrigger>
        <PopoverContent>
          <PopoverClose>收起</PopoverClose>
        </PopoverContent>
      </Popover>,
    );

    await userEvent.click(screen.getByRole("button", { name: "收起" }));

    expect(screen.getByRole("button", { name: "打开" })).toHaveFocus();
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("animated 为 false 时关闭后立即卸载", async () => {
    render(
      <Popover defaultOpen>
        <PopoverTrigger>打开</PopoverTrigger>
        <PopoverContent animated={false}>气泡内容</PopoverContent>
      </Popover>,
    );

    await userEvent.keyboard("{Escape}");

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("居中对齐走独立 translate 属性，不占用 motion 的 transform", () => {
    render(
      <Popover defaultOpen>
        <PopoverTrigger>打开</PopoverTrigger>
        <PopoverContent>气泡内容</PopoverContent>
      </Popover>,
    );

    const panel = screen.getByRole("dialog");
    expect(panel.style.left).toBe("50%");
    expect(panel.style.translate).toContain("-50%");
    expect(panel.style.transformOrigin).toBe("center top");
    // Tailwind 的 -translate-x-1/2 会写 transform，和 motion 抢同一条属性
    expect(panel.className).not.toContain("-translate-x-1/2");
  });

  it("side=right align=start 贴触发器上沿", () => {
    render(
      <Popover defaultOpen>
        <PopoverTrigger>打开</PopoverTrigger>
        <PopoverContent side="right" align="start">
          气泡内容
        </PopoverContent>
      </Popover>,
    );

    const panel = screen.getByRole("dialog");
    expect(panel.style.top).toBe("0px");
    expect(panel.style.transformOrigin).toBe("left top");
  });

  it("trigger=focus 打开后不再自我关闭，焦点仍在内容里", async () => {
    render(
      <Popover trigger="focus">
        <PopoverTrigger>信息</PopoverTrigger>
        <PopoverContent>
          <button type="button">内容动作</button>
        </PopoverContent>
      </Popover>,
    );

    await userEvent.tab();
    const dialog = await screen.findByRole("dialog");

    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true));
    expect(screen.getByRole("button", { name: "信息" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(dialog).toBeInTheDocument();
  });

  it("trigger=focus 下焦点真正移出内容才关闭", async () => {
    render(
      <Popover trigger="focus">
        <PopoverTrigger>信息</PopoverTrigger>
        <PopoverContent>
          <button type="button">内容动作</button>
        </PopoverContent>
      </Popover>,
    );

    await userEvent.tab();
    const dialog = await screen.findByRole("dialog");

    const outside = document.createElement("button");
    document.body.appendChild(outside);
    fireEvent.focusOut(dialog, { relatedTarget: outside });
    outside.remove();

    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("没有显式名称时给 dialog 一个默认名称", async () => {
    render(
      <Popover>
        <PopoverTrigger>打开</PopoverTrigger>
        <PopoverContent>气泡内容</PopoverContent>
      </Popover>,
    );

    await userEvent.click(screen.getByRole("button", { name: "打开" }));
    expect(screen.getByRole("dialog")).toHaveAccessibleName("气泡");
  });

  it("宿主给了 aria-label 时不覆盖", async () => {
    render(
      <Popover>
        <PopoverTrigger>打开</PopoverTrigger>
        <PopoverContent aria-label="订阅面板">气泡内容</PopoverContent>
      </Popover>,
    );

    await userEvent.click(screen.getByRole("button", { name: "打开" }));
    expect(screen.getByRole("dialog")).toHaveAccessibleName("订阅面板");
  });
});
