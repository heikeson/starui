import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { fireEvent } from "@testing-library/react";
import { ThemeToggle } from "./theme-toggle";

describe("ThemeToggle", () => {
  it("默认渲染为 icon 样式的按钮", () => {
    const { container } = render(<ThemeToggle />);
    const root = container.querySelector("[data-star-theme-toggle]");
    expect(root).toHaveAttribute("data-variant", "icon");
    expect(root).toHaveAttribute("data-star-motion");
    expect(root).toHaveAttribute("aria-label", "切换主题");
  });

  it("点击后回调收到新主题与原点", () => {
    const onThemeChange = vi.fn();
    render(<ThemeToggle onThemeChange={onThemeChange} />);
    fireEvent.click(screen.getByRole("button"));
    expect(onThemeChange).toHaveBeenCalledTimes(1);
    const [next, origin] = onThemeChange.mock.calls[0];
    expect(next).toBe("dark");
    expect(typeof origin.x).toBe("number");
    expect(typeof origin.y).toBe("number");
  });

  it("再点一次切回亮色", () => {
    const onThemeChange = vi.fn();
    render(<ThemeToggle defaultTheme="dark" onThemeChange={onThemeChange} />);
    fireEvent.click(screen.getByRole("button"));
    expect(onThemeChange.mock.calls[0][0]).toBe("light");
  });

  it("受控模式下不自行改状态，只抛回调", () => {
    const onThemeChange = vi.fn();
    render(<ThemeToggle theme="light" onThemeChange={onThemeChange} />);
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(button);
    // 父级没更新 theme，按钮保持亮色
    expect(button).toHaveAttribute("aria-pressed", "false");
    expect(onThemeChange).toHaveBeenCalledWith("dark", expect.anything());
  });

  it("受控模式下跟随外部 theme", () => {
    const { rerender } = render(<ThemeToggle theme="light" />);
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "false");
    rerender(<ThemeToggle theme="dark" />);
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
  });

  it("switch 样式用 role=switch 与 aria-checked", () => {
    render(<ThemeToggle variant="switch" />);
    const button = screen.getByRole("switch");
    expect(button).toHaveAttribute("aria-checked", "false");
    expect(button).toHaveAttribute("data-variant", "switch");
  });

  it("switch 样式点击后 aria-checked 变化", () => {
    render(<ThemeToggle variant="switch" />);
    const button = screen.getByRole("switch");
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-checked", "true");
  });

  it("flip 样式带 aria-pressed", () => {
    render(<ThemeToggle variant="flip" />);
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByRole("button")).toHaveAttribute("data-variant", "flip");
  });

  it("eclipse 样式可点击切换", () => {
    const onThemeChange = vi.fn();
    render(<ThemeToggle variant="eclipse" onThemeChange={onThemeChange} />);
    fireEvent.click(screen.getByRole("button"));
    expect(onThemeChange.mock.calls[0][0]).toBe("dark");
  });

  it("three 样式渲染三态单选组", () => {
    render(<ThemeToggle variant="three" />);
    const group = screen.getByRole("radiogroup");
    expect(group).toHaveAttribute("data-variant", "three");
    const radios = screen.getAllByRole("radio");
    expect(radios).toHaveLength(3);
    expect(radios[0]).toHaveAttribute("aria-checked", "true");
    expect(radios[2]).toHaveAttribute("aria-checked", "false");
  });

  it("three 样式选中态跟随受控值", () => {
    render(<ThemeToggle variant="three" theme="system" />);
    const radios = screen.getAllByRole("radio");
    expect(radios[1]).toHaveAttribute("aria-checked", "true");
  });

  it("three 样式点击抛出对应主题", () => {
    const onThemeChange = vi.fn();
    render(<ThemeToggle variant="three" onThemeChange={onThemeChange} />);
    fireEvent.click(screen.getAllByRole("radio")[2]);
    expect(onThemeChange.mock.calls[0][0]).toBe("dark");
  });

  it("尺寸写进类名", () => {
    const { container, rerender } = render(<ThemeToggle size="sm" />);
    expect(container.querySelector("[data-star-theme-toggle]")?.className).toContain("size-7");
    rerender(<ThemeToggle size="lg" />);
    expect(container.querySelector("[data-star-theme-toggle]")?.className).toContain("size-11");
  });

  it("自定义 label 写进 aria-label", () => {
    render(<ThemeToggle label="明暗模式" />);
    expect(screen.getByRole("button")).toHaveAttribute("aria-label", "明暗模式");
  });

  it("animated=false 时不报错且仍可切换", () => {
    const onThemeChange = vi.fn();
    render(<ThemeToggle animated={false} onThemeChange={onThemeChange} />);
    fireEvent.click(screen.getByRole("button"));
    expect(onThemeChange).toHaveBeenCalledTimes(1);
  });

  it("reveal 在缺少 View Transitions 时退化为直接切换", () => {
    const onThemeChange = vi.fn();
    render(<ThemeToggle reveal onThemeChange={onThemeChange} />);
    // jsdom 没有 startViewTransition，不应抛错
    expect(() => fireEvent.click(screen.getByRole("button"))).not.toThrow();
    expect(onThemeChange).toHaveBeenCalledTimes(1);
  });

  it("每种样式都带 data-star-motion 钩子", () => {
    for (const variant of ["icon", "switch", "flip", "eclipse", "reveal", "three"] as const) {
      const { container, unmount } = render(<ThemeToggle variant={variant} />);
      expect(
        container.querySelector("[data-star-theme-toggle]"),
        variant,
      ).toHaveAttribute("data-star-motion");
      unmount();
    }
  });

  // 钩子是样式包与使用方的契约，改名或丢失都算破坏性变更
  it("输出样式包依赖的钩子与状态属性", () => {
    const { container } = render(<ThemeToggle size="lg" />);
    const root = container.querySelector("[data-star-theme-toggle]");
    expect(root).not.toBeNull();
    expect(root).toHaveAttribute("data-variant", "icon");
    expect(root).toHaveAttribute("data-theme", "light");
    expect(root).toHaveAttribute("data-dark", "false");
    expect(root).toHaveAttribute("data-size", "lg");
    expect(root).toHaveAttribute("data-reveal", "false");
  });

  it("data-dark 跟随当前主题", () => {
    const { container } = render(<ThemeToggle theme="dark" />);
    const root = container.querySelector("[data-star-theme-toggle]");
    expect(root).toHaveAttribute("data-dark", "true");
    expect(root).toHaveAttribute("data-theme", "dark");
  });

  it("data-reveal 反映 reveal 开关", () => {
    const { container } = render(<ThemeToggle reveal />);
    expect(container.querySelector("[data-star-theme-toggle]")).toHaveAttribute(
      "data-reveal",
      "true",
    );
  });

  it("switch 样式的滑块带 thumb 钩子", () => {
    const { container } = render(<ThemeToggle variant="switch" />);
    expect(container.querySelector("[data-star-theme-toggle-thumb]")).not.toBeNull();
  });

  it("switch / flip / eclipse / three 同样带 data-size", () => {
    for (const variant of ["switch", "flip", "eclipse", "three"] as const) {
      const { container, unmount } = render(<ThemeToggle variant={variant} size="sm" />);
      expect(
        container.querySelector("[data-star-theme-toggle]"),
        variant,
      ).toHaveAttribute("data-size", "sm");
      unmount();
    }
  });
});
