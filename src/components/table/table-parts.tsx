"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { DURATION, EXIT_MARGIN } from "../../lib/motion";

/** 行收起动画走 --star-duration-fast，等待时长在动画之后再加一帧余量 */
const COLLAPSE_EXIT_MS = DURATION.fast + EXIT_MARGIN;

export function TableRowGroup({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

interface TableExpandRowProps {
  open: boolean;
  colSpan: number;
  children: ReactNode;
}

/**
 * 展开行
 * 表格行本身不能稳定地做高度动画，于是把内容放进 grid 行里：
 * 0fr → 1fr 过渡高度，退场结束再把整行卸载；关闭期间内容立即可访问性隐藏。
 */
export function TableExpandRow({ open, colSpan, children }: TableExpandRowProps) {
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(open);

  useEffect(() => {
    if (open) {
      setMounted(true);
      // 双 rAF：先让 0fr 的初始帧真正绘制出来，下一帧再切 1fr 才有过渡
      let innerFrame = 0;
      const frame = window.requestAnimationFrame(() => {
        innerFrame = window.requestAnimationFrame(() => setVisible(true));
      });
      return () => {
        window.cancelAnimationFrame(frame);
        window.cancelAnimationFrame(innerFrame);
      };
    }

    setVisible(false);
    if (!mounted) return;
    const timer = window.setTimeout(() => setMounted(false), COLLAPSE_EXIT_MS);
    return () => window.clearTimeout(timer);
  }, [mounted, open]);

  if (!mounted) return null;

  return (
    <tr
      data-star-table-expand-row=""
      data-state={visible ? "open" : "closed"}
      aria-hidden={!open}
      inert={!open}
      className={cn(
        "border-b border-dashed border-[var(--star-border)]",
        !visible && "border-transparent",
      )}
    >
      <td colSpan={colSpan} className="p-0">
        <div
          data-star-motion=""
          className={cn(
            "grid transition-[grid-template-rows,opacity] ease-[var(--star-ease-out)]",
            visible
              ? "grid-rows-[1fr] opacity-100 duration-[var(--star-duration)]"
              : "grid-rows-[0fr] opacity-0 duration-[var(--star-duration-fast)]",
          )}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="bg-[var(--star-surface-2)]/35 px-4 py-3">{children}</div>
          </div>
        </div>
      </td>
    </tr>
  );
}

