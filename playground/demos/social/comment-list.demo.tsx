import { useState } from "react";
import { Button, CommentList, Tag, type CommentItem } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/**
 * 按当前语言构造评论数据
 * @param t 翻译函数
 * @param extraCount 已加载的追加回复数量
 * @returns 评论列表数据
 */
function buildItems(t: (zh: string, en: string) => string, extraCount: number): CommentItem[] {
  const posterName = t("林深", "Lin Shen");
  const anonymousName = t("匿名读者", "Anonymous Reader");
  const base: CommentItem[] = [
    {
      id: "c1",
      depth: 0,
      rootId: "c1",
      author: {
        name: posterName,
        badge: (
          <Tag color="primary" size="small">
            {t("楼主", "Author")}
          </Tag>
        ),
      },
      content: t(
        "分享面板现在桌面是弹层、窄屏是抽屉，二维码和海报都塞在扩展槽里。",
        "The share panel is a popover on desktop and a drawer on narrow screens; both the QR code and poster are tucked into extension slots.",
      ),
      time: t("2 小时前", "2 hours ago"),
      actions: (
        <Button size="sm" type="text">
          {t("回复", "Reply")}
        </Button>
      ),
    },
    {
      id: "c1-1",
      depth: 1,
      rootId: "c1",
      author: { name: t("阿岚", "A Lan") },
      content: t(
        "扫码入口默认展开会更好找，尤其是长文章末尾。",
        "Having the scan entry expanded by default would make it easier to find, especially at the end of long articles.",
      ),
      time: t("1 小时前", "1 hour ago"),
      replyTo: { name: posterName },
    },
    {
      id: "c2",
      depth: 0,
      rootId: "c2",
      author: { name: anonymousName },
      content: t(
        "这条还在审核，整条会降透明并带「待审核」徽标，不只靠颜色区分。",
        "This comment is still under review; it is dimmed and marked with a “Pending review” badge, not distinguished by color alone.",
      ),
      time: t("38 分钟前", "38 minutes ago"),
      status: "pending",
    },
    {
      id: "c2-1",
      depth: 2,
      rootId: "c2",
      author: { name: t("路人甲", "Passerby") },
      content: t(
        "depth 从 0 跳到 2 也不会报错，库不建树，顺序就是渲染顺序。",
        "Jumping from depth 0 to 2 won't error either; the library doesn't build a tree, and order is render order.",
      ),
      time: t("20 分钟前", "20 minutes ago"),
      replyTo: { name: anonymousName },
    },
  ];

  const extra: CommentItem[] = Array.from({ length: extraCount }, (_, index) => ({
    id: `c1-${base.length + index}`,
    depth: 1,
    rootId: "c1",
    author: { name: t("新回复", "New reply") },
    content: t(
      "加载更多的这一条会平铺回楼主的卡片里，而不是另起一张。",
      "This load-more reply flattens into the original poster's card instead of starting a new one.",
    ),
    time: t("刚刚", "Just now"),
    replyTo: { name: posterName },
  }));

  return [...base, ...extra];
}

/** 评论列表：扁平楼中楼、待审标记与加载更多。 */
export function CommentListDemo() {
  const { t } = useI18n();
  const [extraCount, setExtraCount] = useState(0);
  const [loadingMore, setLoadingMore] = useState(false);
  const items = buildItems(t, extraCount);
  const hasMore = extraCount < 3;

  function loadMore() {
    setLoadingMore(true);
    window.setTimeout(() => {
      setExtraCount((previous) => Math.min(previous + 1, 3));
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
            {t(`回复 ${item.author.name}`, `Reply to ${item.author.name}`)}
          </Button>
        )}
      />

      <p className="text-xs leading-relaxed text-[var(--star-fg-3)]">
        {t(
          "库只做列表渲染与加载更多；取数、表单、审核与敏感词都在宿主，`items` 已是扁平数组。",
          "The library only handles list rendering and load more; fetching, forms, moderation, and word filtering stay in the host, and `items` is already a flat array.",
        )}
      </p>
    </div>
  );
}
