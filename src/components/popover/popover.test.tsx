import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "./popover";

describe("Popover", () => {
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

  it("Esc 关闭", async () => {
    render(
      <Popover defaultOpen>
        <PopoverTrigger>打开</PopoverTrigger>
        <PopoverContent>气泡内容</PopoverContent>
      </Popover>,
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("关闭按钮能收起内容", async () => {
    render(
      <Popover defaultOpen>
        <PopoverTrigger>打开</PopoverTrigger>
        <PopoverContent>
          <PopoverClose>收起</PopoverClose>
        </PopoverContent>
      </Popover>,
    );

    await userEvent.click(screen.getByRole("button", { name: "收起" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
