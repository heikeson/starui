import { useState } from "react";
import { Button, Stagger } from "@heikeson/starui";

const NOTES = [
  { title: "延迟写在子元素上", desc: "每个直接子元素各自带 transition-delay，不额外包一层容器。" },
  { title: "进入视口才播放", desc: "useInView 观察容器，滚动到可见范围内再一次性放行。" },
  { title: "可以带一点模糊", desc: "blur={3} 时从虚到实，代价是每帧重绘，长列表建议关掉。" },
];

/** 错峰入场：整组按 70ms 递进淡入上移，可点「重播」再看一遍。 */
export function StaggerDemo() {
  const [round, setRound] = useState(0);

  return (
    <div className="flex flex-col gap-4">
      <Stagger key={round} step={70} blur={3} className="flex flex-col gap-2">
        {NOTES.map((note) => (
          <div
            key={note.title}
            className="rounded-[var(--star-radius-sm)] border border-[var(--star-border)] bg-[var(--star-surface)] px-3 py-2"
          >
            <p className="text-sm font-medium text-[var(--star-fg)]">{note.title}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-[var(--star-fg-2)]">{note.desc}</p>
          </div>
        ))}
      </Stagger>
      <Button variant="outline" size="sm" onClick={() => setRound((value) => value + 1)}>
        重播
      </Button>

      <div className="grid gap-4 sm:grid-cols-2">
        <Stagger key={`scale-${round}`} variant="scale" step={80} className="flex flex-col gap-2">
          {NOTES.map((note) => (
            <div key={note.title} className="rounded-[var(--star-radius-sm)] border border-[var(--star-border)] px-3 py-2 text-sm">
              scale · {note.title}
            </div>
          ))}
        </Stagger>
        <Stagger key={`fade-${round}`} variant="fade-in" step={80} offset={0} className="flex flex-col gap-2">
          {NOTES.map((note) => (
            <div key={note.title} className="rounded-[var(--star-radius-sm)] border border-[var(--star-border)] px-3 py-2 text-sm">
              fade-in · {note.title}
            </div>
          ))}
        </Stagger>
      </div>
    </div>
  );
}
