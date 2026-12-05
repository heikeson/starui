import { useState } from "react";
import { Pagination } from "@heikeson/starui";

/** 分页：首尾常驻、当前页两侧各留一个，断开处用省略号。 */
export function PaginationDemo() {
  const [page, setPage] = useState(4);

  return (
    <div className="flex flex-col gap-4">
      <Pagination total={238} pageSize={10} page={page} onPageChange={setPage} />
      <Pagination total={48} pageSize={10} defaultPage={2} compact />
      <p className="text-xs text-[var(--star-fg-3)]">当前第 {page} 页，每页 10 条。</p>
    </div>
  );
}
