import { Typewriter } from "@heikeson/starui";

/** 打字机：单段落一次打完；多段落循环播放，切换时先停留再重打。 */
export function TypewriterDemo() {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-lg">
        <Typewriter text="把所有组件做成同一套令牌。" speed={45} />
      </p>
      <p className="text-lg">
        <Typewriter
          loop
          cursor
          hold={900}
          text={["先写令牌，再写组件。", "动画只走合成属性。", "细节决定体感。"]}
        />
      </p>
      <p className="text-lg">
        <Typewriter
          variant="delete"
          cursorStyle="block"
          speed={35}
          text="逐字删除，再重新打出。"
        />
      </p>
    </div>
  );
}
