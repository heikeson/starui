import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ICON_NAMES, Icon } from "./icon";
import { defineIconPack, IconPackProvider } from "./icon-pack";
import { ThemeProvider } from "../theme-provider/theme-provider";

describe("Icon", () => {
  it("publishes 32 built-in names and renders them as SVG", () => {
    const { container } = render(
      <>
        {ICON_NAMES.map((name) => (
          <Icon key={name} name={name} />
        ))}
      </>,
    );
    expect(ICON_NAMES).toHaveLength(32);
    expect(container.querySelectorAll("svg")).toHaveLength(32);
  });

  it("尺寸、线宽与语气落到 svg 与类名", () => {
    const { container } = render(
      <Icon size={24} strokeWidth={2} tone="danger">
        <path d="M4 12h16" />
      </Icon>,
    );
    const svg = container.querySelector("svg") as SVGSVGElement;
    expect(svg).toHaveAttribute("width", "24");
    expect(svg).toHaveAttribute("height", "24");
    expect(svg).toHaveAttribute("stroke-width", "2");
    expect(container.firstElementChild).toHaveClass("text-[var(--star-danger)]");
  });

  it("按名称绘制内置 SVG 图标并可提供无障碍名称", () => {
    const { container } = render(<Icon name="sparkles" label="星光" />);
    expect(screen.getByRole("img", { name: "星光" })).toBeVisible();
    expect(container.querySelectorAll("svg path")).toHaveLength(3);
  });

  it("自定义 SVG 内容优先于内置名称", () => {
    const { container } = render(
      <Icon name="star">
        <path data-testid="custom-icon" d="M3 12h18" />
      </Icon>,
    );
    expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
    expect(container.querySelectorAll("svg path")).toHaveLength(1);
  });

  it("从已注册图标包解析命名空间字形", () => {
    const pack = defineIconPack({
      id: "brand",
      icons: { mark: { paths: [{ d: "M2 2h20v20H2z", fill: "currentColor" }] } },
    });
    const { container } = render(
      <IconPackProvider packs={[pack]}>
        <Icon name="brand:mark" label="品牌标记" />
      </IconPackProvider>,
    );
    expect(screen.getByRole("img", { name: "品牌标记" })).toBeVisible();
    expect(container.querySelector("[data-star-icon-pack='brand']")).toBeInTheDocument();
    expect(container.querySelector("svg path")).toHaveAttribute("fill", "currentColor");
  });

  it("材质包可以替换指定字形，显式图标包仍可覆盖材质字形", () => {
    const material = {
      id: "icon-demo",
      label: "图标演示",
      iconStyle: "comic" as const,
      icons: { star: { paths: [{ d: "M4 4h16v16H4z" }] } },
    };
    const appPack = defineIconPack({
      id: "brand",
      icons: { star: { paths: [{ d: "M3 12h18" }] } },
    });
    const { container } = render(
      <IconPackProvider packs={[appPack]}>
        <ThemeProvider surface="icon-demo" stylePacks={[material]}>
          <Icon name="star" />
          <Icon pack="brand" name="star" />
        </ThemeProvider>
      </IconPackProvider>,
    );
    const icons = container.querySelectorAll("[data-star-icon]");
    expect(icons[0]).toHaveAttribute("data-star-icon-pack", "icon-demo");
    expect(icons[0]).toHaveAttribute("data-star-icon-source", "surface");
    expect(icons[0]).toHaveAttribute("data-star-icon-style", "comic");
    expect(icons[0].querySelector("path")).toHaveAttribute("d", "M4 4h16v16H4z");
    expect(icons[1]).toHaveAttribute("data-star-icon-pack", "brand");
    expect(icons[1].querySelector("path")).toHaveAttribute("d", "M3 12h18");
  });

  it("label 提供可访问名称，否则装饰隐藏", () => {
    const { rerender } = render(<Icon label="关闭"><path d="M6 6l12 12" /></Icon>);
    expect(screen.getByRole("img", { name: "关闭" })).toBeVisible();
    rerender(<Icon><path d="M6 6l12 12" /></Icon>);
    expect(screen.queryByRole("img")).toBeNull();
  });

  it("spin 添加旋转类", () => {
    const { container } = render(<Icon spin><path d="M12 3v18" /></Icon>);
    expect(container.firstElementChild).toHaveClass("animate-spin");
  });
});
