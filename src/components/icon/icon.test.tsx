import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BUILTIN_ICON_GLYPHS } from "./builtin-glyphs";
import { ICON_NAMES, Icon } from "./icon";
import { defineIconPack, IconPackProvider } from "./icon-pack";
import { ThemeProvider } from "../theme-provider/theme-provider";
import { BUILTIN_STYLE_PACKS } from "../theme-provider/style-packs";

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
    expect(Object.keys(BUILTIN_ICON_GLYPHS)).toEqual(ICON_NAMES);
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
      icons: {
        star: {
          paths: [
            { d: "M4 4h16v16H4z" },
            { d: "M3 3h18v18H3z", transform: "rotate(4 12 12)", opacity: 0.2 },
          ],
        },
      },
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
    expect(icons[0].querySelectorAll("path")[1]).toHaveAttribute("transform", "rotate(4 12 12)");
    expect(icons[0].querySelectorAll("path")[1]).toHaveAttribute("opacity", "0.2");
    expect(icons[1]).toHaveAttribute("data-star-icon-pack", "brand");
    expect(icons[1].querySelector("path")).toHaveAttribute("d", "M3 12h18");
  });

  it("15 套内置材质都为全部 32 个图标提供 surface 字形", () => {
    for (const stylePack of BUILTIN_STYLE_PACKS) {
      const { container, unmount } = render(
        <ThemeProvider surface={stylePack.id} stylePacks={[stylePack]}>
          {ICON_NAMES.map((name) => (
            <Icon key={name} name={name} />
          ))}
        </ThemeProvider>,
      );
      const icons = [...container.querySelectorAll("[data-star-icon]")];
      expect(icons, stylePack.id).toHaveLength(ICON_NAMES.length);
      expect(
        icons.every(
          (icon) =>
            icon.getAttribute("data-star-icon-source") === "surface" &&
            icon.getAttribute("data-star-icon-pack") === stylePack.id,
        ),
        stylePack.id,
      ).toBe(true);
      unmount();
    }
  });

  it("材质字形只解析已注册图标包的引用，缺失包不会携带其字形", () => {
    const externalPack = defineIconPack({
      id: "external",
      icons: {
        logo: { paths: [{ d: "M4 4h16v16H4z" }] },
      },
    });
    const material = {
      id: "reference-demo",
      label: "引用演示",
      iconStyle: "line" as const,
      icons: {
        logo: { pack: "external", name: "logo" },
        star: { pack: "external", name: "star" },
      },
    };

    const missing = render(
      <ThemeProvider surface="reference-demo" stylePacks={[material]}>
        <Icon name="logo" />
        <Icon name="star" />
      </ThemeProvider>,
    );
    const missingIcons = missing.container.querySelectorAll("[data-star-icon]");
    expect(missingIcons[0]).toHaveAttribute("data-star-icon-source", "missing");
    expect(missingIcons[0].querySelector("path")).toBeNull();
    expect(missingIcons[1]).toHaveAttribute("data-star-icon-source", "builtin");
    missing.unmount();

    const registered = render(
      <IconPackProvider packs={[externalPack]}>
        <ThemeProvider surface="reference-demo" stylePacks={[material]}>
          <Icon name="logo" />
        </ThemeProvider>
      </IconPackProvider>,
    );
    const logo = registered.container.querySelector("[data-star-icon]");
    expect(logo).toHaveAttribute("data-star-icon-source", "reference");
    expect(logo).toHaveAttribute("data-star-icon-pack", "external");
    expect(logo).toHaveAttribute("data-star-icon-style", "line");
    expect(logo?.querySelector("path")).toHaveAttribute("d", "M4 4h16v16H4z");
  });

  it("图标包不能把另一个图标包引用当作字形", () => {
    expect(() =>
      defineIconPack({
        id: "nested-reference",
        icons: {
          // @ts-expect-error 图标包必须提供具体字形，引用只允许出现在材质包中
          logo: { pack: "brand", name: "logo" },
        },
      }),
    ).toThrow("不能引用其他图标包");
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

  it("font 模式渲染字体字形元素而非 SVG", () => {
    const { container } = render(
      <Icon font="fa-solid fa-star" name="fa-star" size={18} label="收藏" />,
    );
    const icon = container.querySelector("[data-star-icon]") as HTMLElement;
    expect(icon).toHaveAttribute("data-star-icon-source", "font");
    expect(icon.querySelector("svg")).toBeNull();
    const glyph = icon.querySelector("i") as HTMLElement;
    expect(glyph).toHaveClass("fa-solid", "fa-star");
    expect(glyph).toHaveStyle({ fontSize: "18px", lineHeight: "1" });
    expect(screen.getByRole("img", { name: "收藏" })).toBeVisible();
  });
});
