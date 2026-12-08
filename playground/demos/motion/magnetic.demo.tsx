import { Button, Magnetic } from "@heikeson/starui";

/** 磁吸：按钮被指针「吸」过去，移出归位。 */
export function MagneticDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6 py-6">
      <Magnetic>
        <Button>默认 0.35</Button>
      </Magnetic>
      <Magnetic strength="strong">
        <Button variant="outline">强磁吸 0.6</Button>
      </Magnetic>
      <Magnetic strength="weak">
        <Button variant="ghost">弱磁吸 0.15</Button>
      </Magnetic>
      <Magnetic strength="medium">
        <Button variant="ghost">medium 预设</Button>
      </Magnetic>
      <span className="text-xs text-[var(--star-fg-3)]">
        指针靠近时位移 = 偏移量 × strength，移出归位
      </span>
    </div>
  );
}
