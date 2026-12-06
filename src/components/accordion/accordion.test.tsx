import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./accordion";

function Demo({ type }: { type?: "single" | "multiple" }) {
  return (
    <Accordion type={type}>
      <AccordionItem value="a">
        <AccordionTrigger>第一项</AccordionTrigger>
        <AccordionContent>内容 A</AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>第二项</AccordionTrigger>
        <AccordionContent>内容 B</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

/**
 * 取触发器控制的内容区
 * @param trigger 触发器元素
 * @returns 内容区元素
 */
function contentOf(trigger: HTMLElement) {
  const id = trigger.getAttribute("aria-controls");
  return id ? document.getElementById(id) : null;
}

describe("Accordion", () => {
  it("点击触发器展开并回写 aria 状态", async () => {
    render(<Demo />);
    const trigger = screen.getByRole("button", { name: "第一项" });
    const content = contentOf(trigger);

    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(content).toHaveAttribute("aria-hidden", "true");

    await userEvent.click(trigger);

    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(content).toHaveAttribute("aria-hidden", "false");
  });

  it("single 模式下同时只展开一项", async () => {
    render(<Demo type="single" />);
    const first = screen.getByRole("button", { name: "第一项" });
    const second = screen.getByRole("button", { name: "第二项" });

    await userEvent.click(first);
    await userEvent.click(second);

    expect(first).toHaveAttribute("aria-expanded", "false");
    expect(second).toHaveAttribute("aria-expanded", "true");
  });

  it("multiple 模式可同时展开多项", async () => {
    render(<Demo type="multiple" />);
    const first = screen.getByRole("button", { name: "第一项" });
    const second = screen.getByRole("button", { name: "第二项" });

    await userEvent.click(first);
    await userEvent.click(second);

    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(second).toHaveAttribute("aria-expanded", "true");
  });

  it("关闭内容不可聚焦，展开后恢复", async () => {
    render(<Demo />);
    const trigger = screen.getByRole("button", { name: "第一项" });
    const content = contentOf(trigger);

    expect(content).toHaveAttribute("inert");
    await userEvent.click(trigger);
    expect(content).not.toHaveAttribute("inert");
  });
});
