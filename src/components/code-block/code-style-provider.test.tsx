import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { defineCodeStylePack } from "./code-style-pack";
import {
  CodeStyleProvider,
  useCodeStylePacks,
} from "./code-style-provider";

const first = defineCodeStylePack({
  id: "first",
  label: "First",
  vars: { bg: "#111111" },
});
const second = defineCodeStylePack({
  id: "second",
  label: "Second",
  vars: { bg: "#222222" },
  css: '[data-star-code-style="second"] { color: red; }',
});

function Probe() {
  const { packs, register, unregister } = useCodeStylePacks();
  return (
    <div>
      <span data-testid="ids">{packs.map((pack) => pack.id).join(",")}</span>
      <button type="button" onClick={() => register(second)}>
        添加
      </button>
      <button type="button" onClick={() => unregister("first")}>
        移除
      </button>
    </div>
  );
}

describe("CodeStyleProvider", () => {
  it("注入所有代码样式包，并支持运行时增删", () => {
    const { container } = render(
      <CodeStyleProvider packs={[first]}>
        <Probe />
      </CodeStyleProvider>,
    );

    expect(screen.getByTestId("ids")).toHaveTextContent("first");
    expect(container.querySelector("[data-star-code-style-packs]")?.textContent).toContain(
      "--star-code-bg:#111111",
    );

    fireEvent.click(screen.getByRole("button", { name: "添加" }));
    expect(screen.getByTestId("ids")).toHaveTextContent("first,second");
    expect(container.querySelector("[data-star-code-style-packs]")?.textContent).toContain(
      "color: red",
    );

    fireEvent.click(screen.getByRole("button", { name: "移除" }));
    expect(screen.getByTestId("ids")).toHaveTextContent("second");
    expect(container.querySelector("[data-star-code-style-packs]")?.textContent).not.toContain(
      "--star-code-bg:#111111",
    );
  });

  it("inject 只注入指定包", () => {
    const { container } = render(
      <CodeStyleProvider packs={[first, second]} inject="second">
        <Probe />
      </CodeStyleProvider>,
    );

    const css = container.querySelector("[data-star-code-style-packs]")?.textContent ?? "";
    expect(css).toContain("--star-code-bg:#222222");
    expect(css).not.toContain("--star-code-bg:#111111");
    expect(screen.getByTestId("ids")).toHaveTextContent("first,second");
  });
});
