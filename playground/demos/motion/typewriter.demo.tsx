import { Typewriter } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 打字机：单段落一次打完；多段落循环播放，切换时先停留再重打。 */
export function TypewriterDemo() {
  const { t } = useI18n();

  return (
    <div className="flex flex-col gap-4">
      <p className="text-lg">
        <Typewriter text={t("把所有组件做成同一套令牌。", "Build every component on one shared set of tokens.")} speed={45} />
      </p>
      <p className="text-lg">
        <Typewriter
          loop
          cursor
          hold={900}
          text={[
            t("先写令牌，再写组件。", "Write tokens first, then components."),
            t("动画只走合成属性。", "Animate only compositor properties."),
            t("细节决定体感。", "Details shape how it feels."),
          ]}
        />
      </p>
      <p className="text-lg">
        <Typewriter
          variant="delete"
          cursorStyle="block"
          speed={35}
          text={t("逐字删除，再重新打出。", "Delete character by character, then type it out again.")}
        />
      </p>
    </div>
  );
}
