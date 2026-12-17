import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Radio, RadioGroup } from "./radio-group";

describe("RadioGroup", () => {
  it("点选其它项触发回调", async () => {
    const onValueChange = vi.fn();
    render(
      <RadioGroup defaultValue="a" onValueChange={onValueChange}>
        <Radio value="a" label="选项 A" />
        <Radio value="b" label="选项 B" />
      </RadioGroup>,
    );

    await userEvent.click(screen.getByLabelText("选项 B"));

    expect(onValueChange).toHaveBeenCalledWith("b");
  });

  it("同一组内互斥，选中项 checked", () => {
    render(
      <RadioGroup value="b" onValueChange={() => {}}>
        <Radio value="a" label="选项 A" />
        <Radio value="b" label="选项 B" />
      </RadioGroup>,
    );

    expect(screen.getByLabelText("选项 B")).toBeChecked();
    expect(screen.getByLabelText("选项 A")).not.toBeChecked();
  });

  it("整组禁用时点击不触发回调且保持原值", async () => {
    const onValueChange = vi.fn();
    render(
      <RadioGroup defaultValue="a" disabled onValueChange={onValueChange}>
        <Radio value="a" label="选项 A" />
        <Radio value="b" label="选项 B" />
      </RadioGroup>,
    );

    await userEvent.click(screen.getByLabelText("选项 B"));

    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByLabelText("选项 A")).toBeChecked();
  });

  it("根节点带 data-star-motion 钩子，减弱动效可统一压平", () => {
    render(
      <RadioGroup>
        <Radio value="a" label="选项 A" />
      </RadioGroup>,
    );
    expect(screen.getByRole("radiogroup")).toHaveAttribute("data-star-motion");
  });
});
