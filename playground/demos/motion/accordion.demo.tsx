import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@heikeson/starui";

const FAQ = [
  {
    value: "install",
    title: "怎么装到现有项目？",
    body: "npm install @heikeson/starui。已有 Tailwind v4 时引 styles.css 并用 @source 指向 dist；没有 Tailwind 时直接引 styles.standalone.css。",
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
    <div className="flex flex-col gap-5">
      <Accordion type="single" defaultValue={["install"]} className="max-w-xl">
        {FAQ.map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger>{item.title}</AccordionTrigger>
            <AccordionContent>{item.body}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div className="pg-demo-grid">
        <Accordion variant="bordered" size="sm" expandIconPosition="start">
          <AccordionItem value="a">
            <AccordionTrigger>bordered / 图标在左</AccordionTrigger>
            <AccordionContent>size=sm，展开图标在起始侧。</AccordionContent>
          </AccordionItem>
        </Accordion>
        <Accordion variant="ghost">
          <AccordionItem value="a">
            <AccordionTrigger>ghost</AccordionTrigger>
            <AccordionContent>无外框，只保留内容层级。</AccordionContent>
          </AccordionItem>
        </Accordion>
        <Accordion type="multiple" defaultValue={["a", "b"]}>
          <AccordionItem value="a">
            <AccordionTrigger>多开 A</AccordionTrigger>
            <AccordionContent>可同时展开。</AccordionContent>
          </AccordionItem>
          <AccordionItem value="b">
            <AccordionTrigger>多开 B</AccordionTrigger>
            <AccordionContent>type=multiple。</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
