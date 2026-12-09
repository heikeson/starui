import { describe, expect, it, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import { useRef } from "react";
import { useDismissOnOutside } from "./use-dismiss-on-outside";

function Harness({
  enabled = true,
  onDismiss,
}: {
  enabled?: boolean;
  onDismiss: () => void;
}) {
  const keepRef = useRef<HTMLDivElement>(null);
  useDismissOnOutside({ enabled, keepRefs: [keepRef], onDismiss });
  return (
    <div>
      <div ref={keepRef} data-testid="keep">
        保留区
      </div>
      <button type="button" data-testid="outside">
        外部
      </button>
    </div>
  );
}

describe("useDismissOnOutside", () => {
  it("在保留区按下不收起", () => {
    const onDismiss = vi.fn();
    render(<Harness onDismiss={onDismiss} />);

    act(() => {
      screen.getByTestId("keep").dispatchEvent(new Event("pointerdown", { bubbles: true }));
    });

    expect(onDismiss).not.toHaveBeenCalled();
  });

  it("在外部按下收起", () => {
    const onDismiss = vi.fn();
    render(<Harness onDismiss={onDismiss} />);

    act(() => {
      screen.getByTestId("outside").dispatchEvent(new Event("pointerdown", { bubbles: true }));
    });

    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it("未启用时不监听", () => {
    const onDismiss = vi.fn();
    render(<Harness enabled={false} onDismiss={onDismiss} />);

    act(() => {
      screen.getByTestId("outside").dispatchEvent(new Event("pointerdown", { bubbles: true }));
    });

    expect(onDismiss).not.toHaveBeenCalled();
  });

  it("卸载后移除监听", () => {
    const onDismiss = vi.fn();
    const { unmount } = render(<Harness onDismiss={onDismiss} />);
    unmount();

    act(() => {
      document.dispatchEvent(new Event("pointerdown", { bubbles: true }));
    });

    expect(onDismiss).not.toHaveBeenCalled();
  });
});
