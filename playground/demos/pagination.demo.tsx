import { useState } from "react";
import { Pagination } from "@heikeson/starui";

/** 分页：页码 + 每页条数 + 跳页，越界自动夹到合法范围。 */
export function PaginationDemo() {
  const [page, setPage] = useState(4);
  const [pageSize, setPageSize] = useState(10);

  return (
    <div className="flex flex-col gap-4">
      <Pagination
        total={238}
        pageSize={pageSize}
        page={page}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
        showPageSize
        showJumper
      />
      <Pagination total={48} pageSize={10} defaultPage={2} compact />
      <p className="text-xs text-[var(--star-fg-3)]">
        当前第 {page} 页，每页 {pageSize} 条；切换每页条数会回到第 1 页。
      </p>
    </div>
  );
}
