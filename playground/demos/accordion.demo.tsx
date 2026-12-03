import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@starui/react";

const FAQ = [
  {
    value: "install",
    title: "怎么装到现有项目？",
    body: "npm install @starui/react，然后在全局 CSS 里 @import 令牌与 styles.css，再用 @source 指向产物目录即可。",
  },
  {
    value: "theme",
    title: "换主题要改什么？",
    body: "只动 tokens.css 里的 --star-* 变量；组件内部不出现字面色值，所以换色不需要碰组件。",
  },
  {
    value: "motion",
    title: "动效可以关掉吗？",
    body: "可以。CSS 过渡在 prefers-reduced-motion 下被压到 1ms，NumberTicker 与 HoldToConfirm 的 JS 动画会直接跳到终态。",
  },
];

/** 折叠面板：单开模式，默认展开第一项。 */
export function AccordionDemo() {
  return (
    <Accordion type="single" defaultValue={["install"]} className="max-w-xl">
      {FAQ.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger>{item.title}</AccordionTrigger>
          <AccordionContent>{item.body}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
