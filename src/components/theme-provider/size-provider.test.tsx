import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SizeProvider } from "./size-provider";

describe("SizeProvider", () => {
  it("把四档尺寸写成 px 变量", () => {
    render(
      <SizeProvider sm={28} md={36} lg={44} xl={52}>
        <button type="button">按钮</button>
      </SizeProvider>,
    );

    const scope = screen.getByText("按钮").parentElement as HTMLElement;
    expect(scope.style.getPropertyValue("--star-control-h-sm")).toBe("28px");
    expect(scope.style.getPropertyValue("--star-control-h-md")).toBe("36px");
    expect(scope.style.getPropertyValue("--star-control-h-lg")).toBe("44px");
    expect(scope.style.getPropertyValue("--star-control-h-xl")).toBe("52px");
  });

  it("字符串值原样写入，未传的档位不覆盖", () => {
    render(
      <SizeProvider md="2.75rem">
        <span>内容</span>
      </SizeProvider>,
    );

    const scope = screen.getByText("内容").parentElement as HTMLElement;
    expect(scope.style.getPropertyValue("--star-control-h-md")).toBe("2.75rem");
    expect(scope.style.getPropertyValue("--star-control-h-sm")).toBe("");
  });
});
