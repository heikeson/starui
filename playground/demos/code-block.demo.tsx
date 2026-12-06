import { CodeBlock } from "@heikeson/starui";

const TSX = `import { Button } from "@heikeson/starui";

export function Save() {
  return <Button type="primary">保存</Button>;
}`;

const BASH = `npm install @heikeson/starui
npm run verify`;

const JSON_CODE = `{
  "name": "starui",
  "private": false,
  "version": "0.4.0"
}`;

const CSS = `@theme {
  --star-primary: #4f46e5;
  --star-radius-md: 10px;
}`;

/** 代码块：语言、主题、行号 / 换行 / 复制开关、高亮行与最大高度。 */
export function CodeBlockDemo() {
  return (
    <div className="flex flex-col gap-4">
      <CodeBlock title="save.tsx" code={TSX} highlight={[3]} />
      <div className="grid gap-4 lg:grid-cols-2">
        <CodeBlock title="terminal" code={BASH} language="bash" theme="light" lineNumbers={false} />
        <CodeBlock title="package.json" code={JSON_CODE} language="json" copyable={false} />
      </div>
      <CodeBlock
        title="theme.css"
        code={CSS}
        language="css"
        theme="light"
        wrap
        maxHeight="8rem"
        highlight={[2, 3]}
      />
    </div>
  );
}
