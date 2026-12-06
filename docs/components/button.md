# Button

## 引入

```tsx
import { Button } from "@heikeson/starui";
```

## 变体

| `variant` | 用途 |
|---|---|
| `primary` | 页面主操作，一屏最多一个 |
| `secondary` | 次要操作 |
| `outline` | 轻量操作，需要边界时 |
| `ghost` | 图标旁 / 列表内联操作 |
| `danger` | 删除、不可逆操作 |

## 尺寸

| `size` | 高度 | 场景 |
|---|---|---|
| `sm` | 32px | 表格行内、工具条 |
| `md` | 40px | 默认 |
| `lg` | 44px | 移动端主操作（满足 44px 触摸目标） |
| `icon` | 40×40 | 纯图标按钮，必须配 `aria-label` |

## 属性

| 属性 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `variant` | 见上表 | `primary` | 外观 |
| `size` | 见上表 | `md` | 尺寸 |
| `radius` | `sm` \| `md` \| `lg` \| `full` \| CSS 值 | `sm` | 圆角；预设映射到 `--star-radius-*`，也可传 `12px` 等任意值 |
| `fullWidth` | `boolean` | `false` | 占满父级宽度 |
| `loading` | `boolean` | `false` | 禁用交互、前置转圈、设置 `aria-busy` |
| `disabled` | `boolean` | — | 原生禁用；与 `loading` 同时存在时以 `loading` 为准 |

其余属性透传给原生 `<button>`。

## 示例

```tsx
<Button>保存</Button>
<Button variant="outline" size="sm">取消</Button>
<Button variant="danger" loading>正在删除</Button>
<Button radius="full">胶囊按钮</Button>
<Button size="icon" aria-label="关闭">×</Button>
```

## 注意事项

- `loading` 只阻止点击，不改变宽度：转圈会占位，避免文案左右跳。
- 图标按钮必须自己给 `aria-label`，组件不会猜。
- 自适应宽度时不要给 `fullWidth`，否则在栅格里会被拉满。
