import { useState } from "react";
import { Pagination } from "@heikeson/starui";
import { useI18n } from "../../i18n";

/** 分页：页码 + 每页条数 + 跳页，越界自动夹到合法范围。 */
export function PaginationDemo() {
  const { t } = useI18n();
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
      <Pagination total={120} pageSize={10} defaultPage={6} simple align="left" />
      <Pagination total={238} pageSize={pageSize} page={page} onPageChange={setPage} align="center" />
      <Pagination total={8} pageSize={10} hideOnSinglePage />
      <p className="text-xs text-[var(--star-fg-3)]">
        {t(
          "total=8 且只有一页时，hideOnSinglePage 不渲染。",
          "With total=8 and only one page, hideOnSinglePage renders nothing.",
        )}
      </p>
      <p className="text-xs text-[var(--star-fg-3)]">
        {t(
          `当前第 ${page} 页，每页 ${pageSize} 条；切换每页条数会回到第 1 页。`,
          `Page ${page}, ${pageSize} per page; changing page size returns to page 1.`,
        )}
      </p>
    </div>
  );
}
