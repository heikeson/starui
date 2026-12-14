import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 折叠面板：单开模式，默认展开第一项。 */
export function AccordionDemo() {
  const { t } = useI18n();
  const faq = [
    {
      value: "install",
      title: t("怎么装到现有项目？", "How do I install into an existing project?"),
      body: t(
        "npm install @heikeson/starui。已有 Tailwind v4 时引 styles.css 并用 @source 指向 dist；没有 Tailwind 时直接引 styles.standalone.css。",
        "npm install @heikeson/starui. With Tailwind v4, import styles.css and point @source at dist; without Tailwind, import styles.standalone.css directly.",
      ),
    },
    {
      value: "theme",
      title: t("换主题要改什么？", "What do I change to switch themes?"),
      body: t(
        "只动 tokens.css 里的 --star-* 变量；组件内部不出现字面色值，所以换色不需要碰组件。",
        "Only change the --star-* variables in tokens.css. Components contain no literal color values, so recoloring requires no component edits.",
      ),
    },
    {
      value: "motion",
      title: t("动效可以关掉吗？", "Can animations be turned off?"),
      body: t(
        "可以。CSS 过渡在 prefers-reduced-motion 下被压到 1ms，NumberTicker 与 HoldToConfirm 的 JS 动画会直接跳到终态。",
        "Yes. CSS transitions are reduced to 1ms under prefers-reduced-motion, and the JS animations in NumberTicker and HoldToConfirm jump straight to their final state.",
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <Accordion type="single" defaultValue={["install"]} className="max-w-xl">
        {faq.map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger>{item.title}</AccordionTrigger>
            <AccordionContent>{item.body}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div className="pg-demo-grid">
        <Accordion variant="bordered" size="sm" expandIconPosition="start">
          <AccordionItem value="a">
            <AccordionTrigger>{t("bordered / 图标在左", "bordered / icon on left")}</AccordionTrigger>
            <AccordionContent>{t("size=sm，展开图标在起始侧。", "size=sm, expand icon on the start side.")}</AccordionContent>
          </AccordionItem>
        </Accordion>
        <Accordion variant="ghost">
          <AccordionItem value="a">
            <AccordionTrigger>ghost</AccordionTrigger>
            <AccordionContent>{t("无外框，只保留内容层级。", "No outer border, only content hierarchy remains.")}</AccordionContent>
          </AccordionItem>
        </Accordion>
        <Accordion type="multiple" defaultValue={["a", "b"]}>
          <AccordionItem value="a">
            <AccordionTrigger>{t("多开 A", "Multiple A")}</AccordionTrigger>
            <AccordionContent>{t("可同时展开。", "Can be expanded together.")}</AccordionContent>
          </AccordionItem>
          <AccordionItem value="b">
            <AccordionTrigger>{t("多开 B", "Multiple B")}</AccordionTrigger>
            <AccordionContent>{t("type=multiple。", "type=multiple.")}</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
