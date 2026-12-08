import { ShimmerText } from "@heikeson/starui";

/** 流光文字：默认 2.4s 扫一次，可换高光色与速度；关掉动画即普通文字。 */
export function ShimmerTextDemo() {
  return (
    <div className="flex flex-col gap-3">
      <ShimmerText className="text-lg">正在生成组件…</ShimmerText>
      <ShimmerText duration={1.4} className="text-lg">
        更快的流光
      </ShimmerText>
      <ShimmerText duration={3.2} highlight="var(--star-danger)" className="text-lg">
        自定义高光色
      </ShimmerText>
      <ShimmerText variant="glow" direction="right" className="text-lg">
        glow · 反向
      </ShimmerText>
      <ShimmerText animated={false} className="text-lg">
        关闭动画后就是普通文字
      </ShimmerText>
    </div>
  );
}
