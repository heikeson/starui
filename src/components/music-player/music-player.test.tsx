import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { MusicPlayer, type MusicTrack } from "./music-player";

const tracks: MusicTrack[] = [
  { id: "a", title: "夜航", artist: "林深", album: "城市微光", duration: 120 },
  { id: "b", title: "潮汐之间", artist: "阿岚", duration: 180 },
  { id: "c", title: "慢速列车", artist: "白榆", duration: 200 },
];

function titleOf(container: HTMLElement): string | null {
  return container.querySelector("[data-star-music-player-title]")?.textContent ?? null;
}

describe("MusicPlayer", () => {
  it("默认渲染标准样式、曲目信息与根钩子", () => {
    const { container } = render(<MusicPlayer tracks={tracks} />);
    const root = container.querySelector("[data-star-music-player]");

    expect(root).toHaveAttribute("data-variant", "default");
    expect(root).toHaveAttribute("data-size", "md");
    expect(root).toHaveAttribute("data-playing", "false");
    expect(root).toHaveAttribute("data-star-motion");
    expect(screen.getByRole("region", { name: "音乐播放器" })).toBe(root);
    expect(titleOf(container)).toBe("夜航");
    expect(
      container.querySelector("[data-star-music-player-artist]")?.textContent,
    ).toBe("林深 · 城市微光");
    expect(screen.getByRole("button", { name: "播放" })).toBeInTheDocument();
    expect(screen.getByRole("slider", { name: "播放进度" })).toHaveAttribute(
      "aria-valuenow",
      "0",
    );
  });

  it("播放与暂停切换状态并触发回调", () => {
    const onPlayingChange = vi.fn();
    const { container } = render(
      <MusicPlayer tracks={tracks} onPlayingChange={onPlayingChange} />,
    );

    fireEvent.click(screen.getByRole("button", { name: "播放" }));
    expect(onPlayingChange).toHaveBeenLastCalledWith(true);
    expect(screen.getByRole("button", { name: "暂停" })).toBeInTheDocument();
    expect(container.querySelector("[data-star-music-player]")).toHaveAttribute(
      "data-playing",
      "true",
    );

    fireEvent.click(screen.getByRole("button", { name: "暂停" }));
    expect(onPlayingChange).toHaveBeenLastCalledWith(false);
    expect(screen.getByRole("button", { name: "播放" })).toBeInTheDocument();
  });

  it("下一首、上一首与首尾循环；超过 3 秒时上一首先回到开头", () => {
    const onIndexChange = vi.fn();
    const { container } = render(
      <MusicPlayer tracks={tracks} onIndexChange={onIndexChange} />,
    );

    fireEvent.click(screen.getByRole("button", { name: "下一首" }));
    expect(onIndexChange).toHaveBeenLastCalledWith(1, tracks[1]);
    expect(titleOf(container)).toBe("潮汐之间");

    fireEvent.click(screen.getByRole("button", { name: "上一首" }));
    expect(titleOf(container)).toBe("夜航");

    // 从第一首再往前循环到最后一首
    fireEvent.click(screen.getByRole("button", { name: "上一首" }));
    expect(titleOf(container)).toBe("慢速列车");
  });

  it("播放超过 3 秒时上一首只把进度归零", () => {
    const { container } = render(
      <MusicPlayer tracks={tracks} defaultIndex={1} defaultProgress={10} />,
    );

    fireEvent.click(screen.getByRole("button", { name: "上一首" }));
    expect(titleOf(container)).toBe("潮汐之间");
    expect(screen.getByRole("slider", { name: "播放进度" })).toHaveAttribute(
      "aria-valuenow",
      "0",
    );

    fireEvent.click(screen.getByRole("button", { name: "上一首" }));
    expect(titleOf(container)).toBe("夜航");
  });

  it("展开播放列表后可点选曲目，并开始播放", () => {
    const { container } = render(<MusicPlayer tracks={tracks} />);
    const panel = container.querySelector("[data-star-music-player-playlist]");

    expect(panel).toHaveAttribute("data-open", "false");
    expect(panel).toHaveAttribute("aria-hidden", "true");
    expect(panel).toHaveAttribute("inert");
    expect(screen.queryByRole("button", { name: /慢速列车/ })).toBeNull();
    const toggle = screen.getByRole("button", { name: "展开播放列表" });
    expect(toggle).toHaveAttribute("aria-controls", panel?.id);
    fireEvent.click(toggle);
    expect(panel).toHaveAttribute("data-open", "true");
    expect(panel).not.toHaveAttribute("aria-hidden");
    const row = screen.getByRole("button", { name: /慢速列车/ });
    expect(row).toHaveAttribute("data-active", "false");
    expect(row).not.toHaveAttribute("aria-current");

    fireEvent.click(row);
    expect(titleOf(container)).toBe("慢速列车");
    expect(screen.getByRole("button", { name: "暂停" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /慢速列车/ })).toHaveAttribute(
      "aria-current",
      "true",
    );
  });

  it("进度滑条支持方向键、翻页键与 Home / End", () => {
    const onProgressChange = vi.fn();
    render(
      <MusicPlayer
        tracks={tracks}
        defaultProgress={30}
        onProgressChange={onProgressChange}
      />,
    );
    const slider = screen.getByRole("slider", { name: "播放进度" });

    expect(slider).toHaveAttribute("aria-valuenow", "30");
    fireEvent.keyDown(slider, { key: "ArrowRight" });
    expect(onProgressChange).toHaveBeenLastCalledWith(35);
    expect(slider).toHaveAttribute("aria-valuenow", "35");

    fireEvent.keyDown(slider, { key: "PageUp" });
    expect(slider).toHaveAttribute("aria-valuenow", "50");

    fireEvent.keyDown(slider, { key: "End" });
    expect(slider).toHaveAttribute("aria-valuenow", "120");

    fireEvent.keyDown(slider, { key: "Home" });
    expect(slider).toHaveAttribute("aria-valuenow", "0");
  });

  it("进度滑条支持指针拖拽", () => {
    render(<MusicPlayer tracks={tracks} />);
    const slider = screen.getByRole("slider", { name: "播放进度" });
    vi.spyOn(slider, "getBoundingClientRect").mockReturnValue({
      left: 0,
      top: 0,
      right: 200,
      bottom: 20,
      width: 200,
      height: 20,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    });

    fireEvent(slider, new MouseEvent("pointerdown", { bubbles: true, clientX: 100 }));
    expect(slider).toHaveAttribute("aria-valuenow", "60");
    expect(slider).toHaveAttribute("data-dragging", "true");

    fireEvent(slider, new MouseEvent("pointermove", { bubbles: true, clientX: 150 }));
    expect(slider).toHaveAttribute("aria-valuenow", "90");

    fireEvent(slider, new MouseEvent("pointerup", { bubbles: true, clientX: 150 }));
    expect(slider).toHaveAttribute("data-dragging", "false");
  });

  it("音量滑条与静音按钮联动", () => {
    const onVolumeChange = vi.fn();
    const onMutedChange = vi.fn();
    render(
      <MusicPlayer
        tracks={tracks}
        defaultVolume={0.5}
        onVolumeChange={onVolumeChange}
        onMutedChange={onMutedChange}
      />,
    );
    const volume = screen.getByRole("slider", { name: "音量" });

    expect(volume).toHaveAttribute("aria-valuenow", "50");
    fireEvent.keyDown(volume, { key: "ArrowRight" });
    expect(onVolumeChange.mock.calls.at(-1)?.[0]).toBeCloseTo(0.55);
    expect(volume).toHaveAttribute("aria-valuenow", "55");

    fireEvent.click(screen.getByRole("button", { name: "静音" }));
    expect(onMutedChange).toHaveBeenLastCalledWith(true);
    expect(screen.getByRole("button", { name: "取消静音" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("循环模式在 off / all / one 之间切换，随机播放可开关", () => {
    render(<MusicPlayer tracks={tracks} />);

    const loopOff = screen.getByRole("button", { name: "开启循环播放" });
    expect(loopOff).toHaveAttribute("data-loop", "off");
    fireEvent.click(loopOff);

    const loopAll = screen.getByRole("button", { name: "切换为单曲循环" });
    expect(loopAll).toHaveAttribute("data-loop", "all");
    expect(loopAll).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(loopAll);

    const loopOne = screen.getByRole("button", { name: "关闭循环播放" });
    expect(loopOne).toHaveAttribute("data-loop", "one");
    fireEvent.click(loopOne);
    expect(screen.getByRole("button", { name: "开启循环播放" })).toHaveAttribute(
      "data-loop",
      "off",
    );

    fireEvent.click(screen.getByRole("button", { name: "开启随机播放" }));
    expect(screen.getByRole("button", { name: "关闭随机播放" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("受控模式下只抛回调，跟随外部 props 更新", () => {
    const onIndexChange = vi.fn();
    const onPlayingChange = vi.fn();
    const { container, rerender } = render(
      <MusicPlayer
        tracks={tracks}
        index={1}
        playing={false}
        onIndexChange={onIndexChange}
        onPlayingChange={onPlayingChange}
      />,
    );

    expect(titleOf(container)).toBe("潮汐之间");
    fireEvent.click(screen.getByRole("button", { name: "下一首" }));
    expect(onIndexChange).toHaveBeenLastCalledWith(2, tracks[2]);
    expect(titleOf(container)).toBe("潮汐之间");

    fireEvent.click(screen.getByRole("button", { name: "播放" }));
    expect(onPlayingChange).toHaveBeenLastCalledWith(true);
    expect(screen.getByRole("button", { name: "播放" })).toBeInTheDocument();

    rerender(<MusicPlayer tracks={tracks} index={2} playing progress={40} />);
    expect(titleOf(container)).toBe("慢速列车");
    expect(screen.getByRole("button", { name: "暂停" })).toBeInTheDocument();
    expect(screen.getByRole("slider", { name: "播放进度" })).toHaveAttribute(
      "aria-valuenow",
      "40",
    );
  });

  it("无 src 曲目按 duration 模拟推进，播完自动切到下一首", () => {
    vi.useFakeTimers();
    try {
      const shortTracks: MusicTrack[] = [
        { id: "x", title: "短曲", duration: 2 },
        tracks[1],
      ];
      const { container } = render(
        <MusicPlayer tracks={shortTracks} defaultPlaying />,
      );

      act(() => {
        vi.advanceTimersByTime(2000);
      });
      expect(titleOf(container)).toBe("潮汐之间");
      expect(screen.getByRole("button", { name: "暂停" })).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it("单曲循环播完从头再来，不切歌", () => {
    vi.useFakeTimers();
    try {
      const { container } = render(
        <MusicPlayer
          tracks={[{ id: "x", title: "循环曲", duration: 1 }]}
          defaultLoop="one"
          defaultPlaying
        />,
      );
      const slider = screen.getByRole("slider", { name: "播放进度" });

      act(() => {
        vi.advanceTimersByTime(1000);
      });
      expect(titleOf(container)).toBe("循环曲");
      expect(Number(slider.getAttribute("aria-valuenow"))).toBeLessThan(100);
      expect(screen.getByRole("button", { name: "暂停" })).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it("有 src 时渲染隐藏 audio，ended 后切换下一首", () => {
    const audioTracks: MusicTrack[] = [
      { id: "s1", title: "有声一", src: "/audio/a.mp3", duration: 10 },
      { id: "s2", title: "有声二", src: "/audio/b.mp3", duration: 12 },
    ];
    const { container } = render(<MusicPlayer tracks={audioTracks} />);
    const audio = container.querySelector("audio");

    expect(audio).not.toBeNull();
    expect(audio).toHaveAttribute("src", "/audio/a.mp3");
    expect(audio).toHaveAttribute("data-star-music-player-audio");

    fireEvent.ended(audio as HTMLAudioElement);
    expect(titleOf(container)).toBe("有声二");
    expect(container.querySelector("audio")).toHaveAttribute("src", "/audio/b.mp3");
  });

  it("compact 样式只保留传输控制与进度", () => {
    const { container } = render(
      <MusicPlayer tracks={tracks} variant="compact" />,
    );

    expect(container.querySelector("[data-star-music-player]")).toHaveAttribute(
      "data-variant",
      "compact",
    );
    expect(screen.getByRole("button", { name: "播放" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "上一首" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "下一首" })).toBeInTheDocument();
    expect(screen.queryByRole("slider", { name: "音量" })).toBeNull();
    expect(screen.queryByRole("button", { name: /播放列表/ })).toBeNull();
    expect(screen.queryByRole("button", { name: /随机播放/ })).toBeNull();
    expect(screen.queryByRole("button", { name: /循环播放/ })).toBeNull();
  });

  it("vinyl 渲染唱片与唱臂，card 默认展开播放列表", () => {
    const vinyl = render(<MusicPlayer tracks={tracks} variant="vinyl" />);
    expect(vinyl.container.querySelector("[data-star-music-player-disc]")).not.toBeNull();
    expect(
      vinyl.container.querySelector("[data-star-music-player-tonearm]"),
    ).not.toBeNull();
    vinyl.unmount();

    const card = render(<MusicPlayer tracks={tracks} variant="card" />);
    expect(card.container.querySelector("[data-star-music-player-disc]")).toBeNull();
    expect(
      card.container.querySelector("[data-star-music-player-playlist]"),
    ).not.toBeNull();
    expect(
      card.container.querySelector("[data-star-music-player-playlist]"),
    ).toHaveAttribute("data-open", "true");
  });

  it("pill 样式默认收起，展开后显示三点动效与传输控制", () => {
    const { container } = render(<MusicPlayer tracks={tracks} variant="pill" />);
    const pill = container.querySelector("[data-star-music-player-pill]");

    expect(container.querySelector("[data-star-music-player]")).toHaveAttribute(
      "data-variant",
      "pill",
    );
    expect(pill).toHaveAttribute("data-expanded", "false");
    const trigger = screen.getByRole("button", { name: /展开播放器/ });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("button", { name: "播放" })).toBeNull();

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(pill).toHaveAttribute("data-expanded", "true");
    expect(container.querySelector("[data-star-music-player-dots]")).not.toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "播放" }));
    expect(screen.getByRole("button", { name: "暂停" })).toBeInTheDocument();
    expect(container.querySelector("[data-star-music-player-dots] > span")).not.toBeNull();

    screen.getByRole("button", { name: "暂停" }).focus();
    fireEvent.click(trigger);
    expect(pill).toHaveAttribute("data-expanded", "false");
    expect(screen.queryByRole("button", { name: "暂停" })).toBeNull();
    expect(trigger).toHaveFocus();
  });

  it("pill 受控展开，收起时把焦点还给触发按钮", () => {
    const onExpandedChange = vi.fn();
    const { container, rerender } = render(
      <MusicPlayer
        tracks={tracks}
        variant="pill"
        expanded={false}
        onExpandedChange={onExpandedChange}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /展开播放器/ }));
    expect(onExpandedChange).toHaveBeenLastCalledWith(true);
    expect(container.querySelector("[data-star-music-player-pill]")).toHaveAttribute(
      "data-expanded",
      "false",
    );

    rerender(<MusicPlayer tracks={tracks} variant="pill" expanded />);
    expect(container.querySelector("[data-star-music-player-pill]")).toHaveAttribute(
      "data-expanded",
      "true",
    );
    screen.getByRole("button", { name: "播放" }).focus();

    rerender(<MusicPlayer tracks={tracks} variant="pill" expanded={false} />);
    expect(screen.getByRole("button", { name: /展开播放器/ })).toHaveFocus();
  });

  it("showPlaylist=false 隐藏播放列表入口", () => {
    render(<MusicPlayer tracks={tracks} showPlaylist={false} />);
    expect(screen.queryByRole("button", { name: /播放列表/ })).toBeNull();
  });

  it("空列表显示空态文案", () => {
    const { container } = render(<MusicPlayer tracks={[]} emptyText="还没有歌曲" />);

    expect(container.querySelector("[data-star-music-player-empty]")).not.toBeNull();
    expect(screen.getByText("还没有歌曲")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "播放" })).toBeNull();
  });
});
