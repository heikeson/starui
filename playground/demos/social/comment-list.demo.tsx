import { useState } from "react";
import { Button, CommentList, Tag, type CommentItem } from "@heikeson/starui";

const seed: CommentItem[] = [
  {
    id: "c1",
    depth: 0,
    rootId: "c1",
    author: { name: "林深", badge: <Tag color="primary" size="small">楼主</Tag> },
    content: "分享面板现在桌面是弹层、窄屏是抽屉，二维码和海报都塞在扩展槽里。",
    time: "2 小时前",
    actions: (
      <Button size="sm" type="text">
        回复
      </Button>
    ),
  },
  {
    id: "c1-1",
    depth: 1,
    rootId: "c1",
    author: { name: "阿岚" },
    content: "扫码入口默认展开会更好找，尤其是长文章末尾。",
    time: "1 小时前",
    replyTo: { name: "林深" },
  },
  {
    id: "c2",
    depth: 0,
    rootId: "c2",
    author: { name: "匿名读者" },
    content: "这条还在审核，整条会降透明并带「待审核」徽标，不只靠颜色区分。",
    time: "38 分钟前",
    status: "pending",
  },
  {
    id: "c2-1",
    depth: 2,
    rootId: "c2",
    author: { name: "路人甲" },
    content: "depth 从 0 跳到 2 也不会报错，库不建树，顺序就是渲染顺序。",
    time: "20 分钟前",
    replyTo: { name: "匿名读者" },
  },
];

/** 评论列表：扁平楼中楼、待审标记与加载更多。 */
export function CommentListDemo() {
  const [items, setItems] = useState<CommentItem[]>(seed);
  const [loadingMore, setLoadingMore] = useState(false);
  const hasMore = items.length < 7;

  function loadMore() {
    setLoadingMore(true);
    window.setTimeout(() => {
      setItems((previous) => [
        ...previous,
        {
          id: `c1-${previous.length}`,
          depth: 1,
          rootId: "c1",
          author: { name: "新回复" },
          content: "加载更多的这一条会平铺回楼主的卡片里，而不是另起一张。",
          time: "刚刚",
          replyTo: { name: "林深" },
        },
      ]);
      setLoadingMore(false);
    }, 600);
  }

  return (
    <div className="flex flex-col gap-4">
      <CommentList
        items={items}
        hasMore={hasMore}
        loadingMore={loadingMore}
        onLoadMore={loadMore}
        renderActions={(item) => (
          <Button size="sm" type="text">
            回复 {item.author.name}
          </Button>
        )}
      />

      <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
        库只做列表渲染与加载更多；取数、表单、审核与敏感词都在宿主，`items` 已是扁平数组。
      </p>
    </div>
  );
}
