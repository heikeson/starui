"use client";

import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import type {
  ContextMenuEntry,
  ContextMenuItem,
  ContextMenuRenderState,
} from "./context-menu";

interface ContextMenuItemsProps {
  items: ContextMenuEntry[];
  renderItem?: (item: ContextMenuItem, state: ContextMenuRenderState) => ReactNode;
  itemClassName?: string;
  separatorClassName?: string;
  onSelectItem: (item: ContextMenuItem) => void;
}

/** 右键菜单条目列表：分隔线、分组标题与可点击项 */
export function ContextMenuItems({
  items,
  renderItem,
  itemClassName,
  separatorClassName,
  onSelectItem,
}: ContextMenuItemsProps) {
  return (
    <>
                      {items.map((entry) => {
                  if (entry.type === "separator") {
                    return (
                      <div
                        key={entry.id}
                        role="separator"
                        className={cn("my-1 h-px bg-[var(--star-border)]", separatorClassName)}
                      />
                    );
                  }
                  if (entry.type === "label") {
                    return (
                      <div
                        key={entry.id}
                        role="presentation"
                        className="px-2.5 pb-1 pt-2 text-star-2xs font-semibold uppercase tracking-[0.12em] text-[var(--star-fg-3)]"
                      >
                        {entry.label}
                      </div>
                    );
                  }
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      role="menuitem"
                      tabIndex={-1}
                      aria-disabled={entry.disabled || undefined}
                      data-danger={String(Boolean(entry.danger))}
                      onClick={() => onSelectItem(entry)}
                      className={cn(
                        "flex w-full min-w-0 touch-manipulation items-center gap-2 rounded-[var(--star-radius-sm)] px-2.5 py-2 text-left",
                        "outline-none transition-colors duration-[var(--star-duration)]",
                        entry.disabled
                          ? "cursor-not-allowed text-[var(--star-fg-3)] opacity-55"
                          : "hover:bg-[var(--star-surface-2)] focus:bg-[var(--star-surface-2)]",
                        entry.danger && !entry.disabled && "text-[var(--star-danger)]",
                        itemClassName,
                      )}
                    >
                      {renderItem ? (
                        renderItem(entry, {
                          danger: Boolean(entry.danger),
                          disabled: Boolean(entry.disabled),
                        })
                      ) : (
                        <>
                          <span className="inline-flex size-4 shrink-0 items-center justify-center">
                            {entry.icon}
                          </span>
                          <span className="min-w-0 flex-1 truncate">{entry.label}</span>
                          {entry.shortcut ? (
                            <kbd className="shrink-0 font-mono text-star-2xs text-[var(--star-fg-3)]">
                              {entry.shortcut}
                            </kbd>
                          ) : null}
                        </>
                      )}
                    </button>
                  );
                })}
    </>
  );
}
