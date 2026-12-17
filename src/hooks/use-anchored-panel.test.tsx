import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { act, render, screen } from "@testing-library/react";
import { useRef } from "react";
import {
  useAnchoredPanel,
  type PanelPosition,
  type UseAnchoredPanelOptions,
} from "./use-anchored-panel";

type MeasureOptions = Omit<UseAnchoredPanelOptions, "triggerRef" | "panelRef">;

let rect: DOMRect;
let naturalHeight = 200;

function setViewport(width: number, height: number) {
  Object.defineProperty(window, "innerWidth", { configurable: true, writable: true, value: width });
  Object.defineProperty(window, "innerHeight", {
    configurable: true,
    writable: true,
    value: height,
  });
}

function setTrigger({ top, left, width, height }: { top: number; left: number; width: number; height: number }) {
  rect = {
    top,
    left,
    width,
    height,
    bottom: top + height,
    right: left + width,
    x: left,
    y: top,
    toJSON: () => ({}),
  } as DOMRect;
}

function makeRect(top: number, left: number, width: number, height: number): DOMRect {
  return {
    top,
    left,
    width,
    height,
    bottom: top + height,
    right: left + width,
    x: left,
    y: top,
    toJSON: () => ({}),
  } as DOMRect;
}

beforeAll(() => {
  Object.defineProperty(HTMLElement.prototype, "getBoundingClientRect", {
    configurable: true,
    value: () => rect,
  });
  Object.defineProperty(HTMLElement.prototype, "scrollHeight", {
    configurable: true,
    get: () => naturalHeight,
  });
});

afterEach(() => {
  naturalHeight = 200;
});

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
/** 等一轮 rAF（setup 里 rAF 是 16ms 定时器），让首帧之后的第二次测量落地 */
const settle = () =>
  act(async () => {
    await sleep(40);
  });

function Harness({
  options,
  onPosition,
  onRender,
}: {
  options: MeasureOptions;
  onPosition: (position: PanelPosition | undefined) => void;
  onRender?: () => void;
}) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const position = useAnchoredPanel({ ...options, triggerRef, panelRef });
  onPosition(position);
  onRender?.();
  return (
    <div>
      <button ref={triggerRef} type="button">
        触发
      </button>
      <div ref={panelRef} data-testid="panel" />
    </div>
  );
}

function ClipHarness({ onPosition }: { onPosition: (position: PanelPosition | undefined) => void }) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const position = useAnchoredPanel({
    open: true,
    triggerRef,
    panelRef,
    width: 200,
    gap: 4,
    edge: 4,
    naturalHeight: 256,
    maxHeightCap: 256,
    flipThreshold: "content",
    maxHeightMode: "cap",
    anchor: "bottom",
    boundary: "clipping",
    minUsableHeight: 0,
  });
  onPosition(position);
  return (
    <div data-testid="scroll-clip" style={{ overflowY: "auto" }}>
      <button ref={triggerRef} type="button">
        触发
      </button>
      <div ref={panelRef} data-testid="clip-panel" />
    </div>
  );
}

function DialogClipHarness({
  onPosition,
}: {
  onPosition: (position: PanelPosition | undefined) => void;
}) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const position = useAnchoredPanel({
    open: true,
    triggerRef,
    panelRef,
    width: 200,
    gap: 4,
    edge: 4,
    naturalHeight: 500,
    maxHeightCap: 256,
    flipThreshold: "content",
    maxHeightMode: "cap",
    anchor: "bottom",
    boundary: "dialog",
    minUsableHeight: 0,
  });
  onPosition(position);
  return (
    <div data-testid="outer-clip" style={{ overflowY: "clip" }}>
      <dialog open data-testid="open-dialog" style={{ overflowY: "hidden" }}>
        <div data-testid="dialog-scroll" style={{ overflowY: "auto" }}>
          <button ref={triggerRef} type="button">
            触发
          </button>
          <div ref={panelRef} data-testid="dialog-clip-panel" />
        </div>
      </dialog>
    </div>
  );
}

const baseOptions: MeasureOptions = {
  open: true,
  width: 282,
  naturalHeight: 360,
  flipThreshold: 400,
};

describe("useAnchoredPanel", () => {
  it("下方放得下时贴着触发器下方落位，不限制高度", async () => {
    setViewport(1200, 800);
    setTrigger({ top: 100, left: 40, width: 240, height: 40 });
    naturalHeight = 200;

    let position: PanelPosition | undefined;
    render(<Harness options={baseOptions} onPosition={(next) => (position = next)} />);
    await settle();

    expect(position).toMatchObject({ left: 40, top: 144, width: 282 });
    expect(position?.maxHeight).toBeUndefined();
  });

  it("下方不够且上方更宽裕时上翻，并把上边缘夹回视口", async () => {
    setViewport(1200, 800);
    setTrigger({ top: 500, left: 40, width: 240, height: 40 });
    naturalHeight = 700;

    let position: PanelPosition | undefined;
    render(<Harness options={baseOptions} onPosition={(next) => (position = next)} />);
    await settle();

    expect(position?.top).toBe(12);
    expect(position?.maxHeight).toBe(484);
  });

  it("触发器超出右侧时把面板夹回视口内", async () => {
    setViewport(1200, 800);
    setTrigger({ top: 100, left: 2000, width: 240, height: 40 });

    let position: PanelPosition | undefined;
    render(<Harness options={baseOptions} onPosition={(next) => (position = next)} />);
    await settle();

    expect(position?.left).toBe(906);
  });

  it("cap 策略恒定给出高度上限，上翻时用底边锚定", async () => {
    setViewport(1200, 800);
    setTrigger({ top: 500, left: 100, width: 300, height: 40 });
    naturalHeight = 900;

    let position: PanelPosition | undefined;
    render(
      <Harness
        options={{
          open: true,
          width: 300,
          gap: 6,
          maxHeightCap: 320,
          flipThreshold: "content",
          maxHeightMode: "cap",
          anchor: "bottom",
          placement: "top",
        }}
        onPosition={(next) => (position = next)}
      />,
    );
    await settle();

    expect(position).toMatchObject({ left: 100, bottom: 306, width: 300, maxHeight: 320 });
    expect(position?.top).toBeUndefined();
  });

  it("窄屏断点内改用铺满视口的面板", async () => {
    setViewport(500, 700);
    setTrigger({ top: 100, left: 40, width: 240, height: 40 });

    let position: PanelPosition | undefined;
    render(
      <Harness
        options={{ ...baseOptions, width: 512, narrowBreakpoint: 640 }}
        onPosition={(next) => (position = next)}
      />,
    );
    await settle();

    expect(position).toMatchObject({ left: 12, top: 12, width: 476, maxHeight: 676 });
  });

  it("关闭时清空定位", () => {
    setViewport(1200, 800);
    setTrigger({ top: 100, left: 40, width: 240, height: 40 });

    let position: PanelPosition | undefined;
    render(
      <Harness options={{ ...baseOptions, open: false }} onPosition={(next) => (position = next)} />,
    );

    expect(position).toBeUndefined();
  });

  it("面板内部滚动不重测，窗口滚动才重测", async () => {
    setViewport(1200, 800);
    setTrigger({ top: 100, left: 40, width: 240, height: 40 });

    let renders = 0;
    render(
      <Harness
        options={baseOptions}
        onPosition={() => {}}
        onRender={() => {
          renders += 1;
        }}
      />,
    );
    await settle();
    const baseline = renders;

    act(() => {
      screen.getByTestId("panel").dispatchEvent(new Event("scroll"));
    });
    await settle();
    expect(renders).toBe(baseline);

    act(() => {
      window.dispatchEvent(new Event("scroll"));
    });
    await settle();
    expect(renders).toBeGreaterThan(baseline);
  });

  it("clipping 边界按最近滚动容器翻转并把高度压进可视区", async () => {
    setViewport(1200, 800);
    naturalHeight = 500;
    const original = HTMLElement.prototype.getBoundingClientRect;
    Object.defineProperty(HTMLElement.prototype, "getBoundingClientRect", {
      configurable: true,
      value(this: HTMLElement) {
        if (this.dataset.testid === "scroll-clip") return makeRect(100, 0, 400, 300);
        if (this.tagName === "BUTTON") return makeRect(260, 40, 200, 40);
        return makeRect(0, 0, 0, 0);
      },
    });

    try {
      let position: PanelPosition | undefined;
      render(<ClipHarness onPosition={(next) => (position = next)} />);
      await settle();

      expect(position).toMatchObject({
        side: "top",
        bottom: 544,
        maxHeight: 152,
      });
    } finally {
      Object.defineProperty(HTMLElement.prototype, "getBoundingClientRect", {
        configurable: true,
        value: original,
      });
    }
  });

  it("dialog 边界停在打开的 dialog，不被外层预览裁切区误伤", async () => {
    setViewport(1200, 800);
    naturalHeight = 500;
    const original = HTMLElement.prototype.getBoundingClientRect;
    Object.defineProperty(HTMLElement.prototype, "getBoundingClientRect", {
      configurable: true,
      value(this: HTMLElement) {
        if (this.dataset.testid === "outer-clip") return makeRect(650, 0, 1200, 300);
        if (this.dataset.testid === "open-dialog") return makeRect(0, 0, 1200, 800);
        if (this.dataset.testid === "dialog-scroll") return makeRect(200, 0, 400, 400);
        if (this.tagName === "BUTTON") return makeRect(520, 40, 200, 40);
        return makeRect(0, 0, 0, 0);
      },
    });

    try {
      let position: PanelPosition | undefined;
      render(<DialogClipHarness onPosition={(next) => (position = next)} />);
      await settle();

      expect(position).toMatchObject({
        side: "top",
        bottom: 284,
        maxHeight: 256,
      });
    } finally {
      Object.defineProperty(HTMLElement.prototype, "getBoundingClientRect", {
        configurable: true,
        value: original,
      });
    }
  });
});
