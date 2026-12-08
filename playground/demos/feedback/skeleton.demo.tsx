import { Card, CardContent, CardHeader, Skeleton } from "@heikeson/starui";

/** 骨架屏：卡片与段落两种占位形态。 */
export function SkeletonDemo() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row">
      <Card className="flex-1">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Skeleton shape="circle" className="size-10 shrink-0" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton shape="text" className="h-3 w-1/2" />
              <Skeleton shape="text" className="h-3 w-1/3" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <Skeleton shape="text" className="h-3 w-full" />
          <Skeleton shape="text" className="h-3 w-4/5" />
          <Skeleton className="mt-1 h-20 w-full" />
        </CardContent>
      </Card>

      <div className="flex flex-1 flex-col gap-2">
        <Skeleton shape="text" className="h-4 w-2/3" />
        <Skeleton shape="text" className="h-3 w-full" />
        <Skeleton shape="text" className="h-3 w-11/12" />
        <Skeleton shape="text" className="h-3 w-3/4" />
        <Skeleton className="mt-2 h-9 w-28" />
      </div>

      <div className="flex flex-1 flex-col gap-2">
        <Skeleton variant="rectangular" width="100%" height={24} />
        <Skeleton variant="rounded" width={160} height={36} />
        <Skeleton variant="circular" width={40} height={40} />
        <Skeleton variant="text" count={3} width="80%" />
      </div>
    </div>
  );
}
