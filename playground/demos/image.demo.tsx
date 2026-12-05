import { Image } from "@heikeson/starui";

/** 图片：加载淡入、失败占位；开启 preview 点击进灯箱（Esc / 点遮罩关闭）。 */
export function ImageDemo() {
  return (
    <div className="flex flex-wrap items-start gap-4">
      <Image
        src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=640&q=60"
        alt="雪山夜景"
        width={180}
        height={120}
        preview
      />
      <Image
        src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=640&q=60"
        alt="湖畔小屋"
        width={180}
        height={120}
        preview
      />
      <Image src="/not-exist.png" alt="加载失败的示例" width={180} height={120} />
      <p className="max-w-xs text-xs leading-relaxed text-[var(--star-fg-3)]">
        前两张点击可放大；第三张演示失败占位，不会出现破图图标。
      </p>
    </div>
  );
}
