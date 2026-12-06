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
      <Image
        src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=640&q=60"
        alt="印章边框"
        width={180}
        variant="stamp"
        zoom={1.04}
      />
      <Image
        src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=640&q=60"
        alt="宽高比"
        ratio="16 / 9"
        variant="plain"
        className="w-44"
      />
      <Image src="/not-exist.png" alt="加载失败的示例" width={180} height={120} />
      <Image
        src="/not-exist.png"
        alt="自定义失败占位"
        width={180}
        height={120}
        fallback={<span className="text-xs">图片走丢了</span>}
      />
      <p className="max-w-xs text-xs leading-relaxed text-[var(--star-fg-3)]">
        前两张点击可放大；后两张分别演示印章边框、比例占位与自定义失败槽位。
      </p>
    </div>
  );
}
