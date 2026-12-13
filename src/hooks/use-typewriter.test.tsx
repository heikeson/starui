import { afterEach, describe, expect, it, vi } from "vitest";
import { act, render } from "@testing-library/react";
import { useTypewriter } from "./use-typewriter";

/** 用受控组件把 hook 挂到测试里，并把状态抄送到可见文本与标记 */
function Probe({
  text,
  intervalMs,
  stepChars,
  enabled,
  replayKey,
  onComplete,
  loop,
  pauseMs,
  deleteIntervalMs,
  texts,
}: {
  text: string;
  texts?: string[];
  intervalMs: number;
  stepChars?: number;
  enabled?: boolean;
  replayKey?: string;
  onComplete?: () => void;
  loop?: boolean;
  pauseMs?: number;
  deleteIntervalMs?: number;
}) {
  const state = useTypewriter({
    text,
    texts,
    intervalMs,
    stepChars,
    enabled,
    replayKey,
    onComplete,
    loop,
    pauseMs,
    deleteIntervalMs,
  });
  return (
    <span data-testid="out" data-done={state.done ? "1" : "0"}>
      {state.visibleText}
    </span>
  );
}

describe("useTypewriter", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  /** 逐拍推进 fake 时间：每次 tick 的 setState 要 flush 一次才会排下一个定时器 */
  function tick(times: number) {
    for (let i = 0; i < times; i += 1) {
      act(() => {
        vi.advanceTimersByTime(10);
      });
    }
  }

  it("逐字播出并在完成时触发 onComplete", () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();
    const { getByTestId } = render(
      <Probe text="abc" intervalMs={10} onComplete={onComplete} />,
    );

    expect(getByTestId("out").textContent).toBe("");

    tick(3);
    expect(getByTestId("out").textContent).toBe("abc");
    expect(getByTestId("out").dataset.done).toBe("1");
    expect(onComplete).toHaveBeenCalledTimes(1);

    // 已完成后继续走时间不再触发
    tick(5);
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("步进输出：一次推进多个字符", () => {
    vi.useFakeTimers();
    const { getByTestId } = render(
      <Probe text="abcdef" intervalMs={10} stepChars={3} />,
    );

    tick(2);
    expect(getByTestId("out").textContent).toBe("abcdef");
  });

  it("replayKey 变化即从头重播并再次触发 onComplete", () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();
    const { getByTestId, rerender } = render(
      <Probe text="ab" intervalMs={10} replayKey="v1" onComplete={onComplete} />,
    );
    tick(2);
    expect(onComplete).toHaveBeenCalledTimes(1);

    rerender(<Probe text="ab" intervalMs={10} replayKey="v2" onComplete={onComplete} />);
    expect(getByTestId("out").textContent).toBe("");
    tick(2);
    expect(getByTestId("out").textContent).toBe("ab");
    expect(onComplete).toHaveBeenCalledTimes(2);
  });

  it("loop：播完停顿后逐字删除并重打，每轮触发一次 onComplete", () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();
    const { getByTestId } = render(
      <Probe text="ab" intervalMs={10} loop pauseMs={10} onComplete={onComplete} />,
    );
    const out = () => getByTestId("out").textContent;

    /** 最多推进 times 拍，直到文本等于 target */
    function tickUntilText(target: string, times = 12) {
      for (let i = 0; i < times; i += 1) {
        if (out() === target) return true;
        tick(1);
      }
      return out() === target;
    }

    expect(tickUntilText("ab")).toBe(true);
    expect(onComplete).toHaveBeenCalledTimes(1);
    // 停顿后开始删除：先出现空文本，再自动重打到全文
    expect(tickUntilText("")).toBe(true);
    expect(tickUntilText("ab")).toBe(true);
    expect(onComplete).toHaveBeenCalledTimes(2);
  });

  it("loop 关闭时不进入删除阶段，完成后保持全文", () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();
    const { getByTestId } = render(
      <Probe text="ab" intervalMs={10} pauseMs={10} onComplete={onComplete} />,
    );
    tick(2);
    expect(getByTestId("out").textContent).toBe("ab");
    tick(8);
    expect(getByTestId("out").textContent).toBe("ab");
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("texts 多句队列：播完自动删空并切下一句，循环轮播", () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();
    const { getByTestId } = render(
      <Probe text="" texts={["ab", "cd"]} intervalMs={10} pauseMs={10} onComplete={onComplete} />,
    );
    const out = () => getByTestId("out").textContent;

    function tickUntil(target: string, times = 16) {
      for (let i = 0; i < times; i += 1) {
        if (out() === target) return true;
        tick(1);
      }
      return out() === target;
    }

    expect(tickUntil("ab")).toBe(true);
    expect(onComplete).toHaveBeenCalled();
    // 删空后切到第二句
    expect(tickUntil("")).toBe(true);
    expect(tickUntil("cd")).toBe(true);
    expect(onComplete.mock.calls.length).toBeGreaterThanOrEqual(2);
    // 第二句播完再循环回第一句
    expect(tickUntil("")).toBe(true);
    expect(tickUntil("ab")).toBe(true);
  });

  it("enabled 为假时直接显示全文且不触发 onComplete", () => {
    const onComplete = vi.fn();
    const { getByTestId } = render(
      <Probe text="abc" intervalMs={10} enabled={false} onComplete={onComplete} />,
    );
    expect(getByTestId("out").textContent).toBe("abc");
    expect(getByTestId("out").dataset.done).toBe("1");
    expect(onComplete).not.toHaveBeenCalled();
  });

  it("空文本直接完成但不触发 onComplete", () => {
    const onComplete = vi.fn();
    const { getByTestId } = render(
      <Probe text="" intervalMs={10} onComplete={onComplete} />,
    );
    expect(getByTestId("out").textContent).toBe("");
    expect(getByTestId("out").dataset.done).toBe("1");
    expect(onComplete).not.toHaveBeenCalled();
  });
});
