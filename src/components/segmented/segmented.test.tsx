import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Segmented } from "./segmented";

const options = [
  { value: "day", label: "日" },
  { value: "week", label: "周" },
  { value: "month", label: "月", disabled: true },
  { value: "year", label: "年" },
];

describe("Segmented", () => {
  it("wrap 模式换行排布并关闭滑块指示器", () => {
    const { container } = render(<Segmented options={options} wrap />);
    const root = container.querySelector("[data-star-segmented]");
    expect(root?.className).toContain("flex-wrap");
    expect(container.querySelector("[data-star-segmented-indicator]")).toBeNull();
  });

  it("默认选中第一个可用项，点击切换并回调", async () => {
    const onValueChange = vi.fn();
    const { container } = render(<Segmented options={options} onValueChange={onValueChange} />);

    const radios = screen.getAllByRole("radio");
    expect(radios[0]).toHaveAttribute("aria-checked", "true");
    // 滑块挂在选中项内部，靠共享 layoutId 平滑滑动
    expect(radios[0].querySelector("[data-star-segmented-indicator]")).not.toBeNull();

    await userEvent.click(radios[1]);
    expect(radios[1]).toHaveAttribute("aria-checked", "true");
    expect(radios[1].querySelector("[data-star-segmented-indicator]")).not.toBeNull();
    expect(container.querySelectorAll("[data-star-segmented-indicator]")).toHaveLength(1);
    expect(onValueChange).toHaveBeenCalledWith("week");
  });

  it("方向键跳过禁用项，Home / End 跳到首尾", async () => {
    render(<Segmented options={options} defaultValue="week" />);
    const radios = screen.getAllByRole("radio");
    radios[1].focus();

    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getAllByRole("radio")[3]).toHaveAttribute("aria-checked", "true");

    await userEvent.keyboard("{Home}");
    expect(screen.getAllByRole("radio")[0]).toHaveAttribute("aria-checked", "true");
  });

  it("受控模式下只回调，不自行切换", async () => {
    const onValueChange = vi.fn();
    render(<Segmented options={options} value="day" onValueChange={onValueChange} />);

    await userEvent.click(screen.getAllByRole("radio")[1]);

    expect(onValueChange).toHaveBeenCalledWith("week");
    expect(screen.getAllByRole("radio")[0]).toHaveAttribute("aria-checked", "true");
  });
});
