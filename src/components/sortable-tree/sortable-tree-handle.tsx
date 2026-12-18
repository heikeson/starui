"use client";

import { cn } from "../../lib/cn";

export function DragHandle({ disabled = false }: { disabled?: boolean }) {
  return (
    <span
      aria-hidden="true"
      data-star-sortable-handle=""
      className={cn(
        "inline-flex size-7 shrink-0 touch-none items-center justify-center rounded-[var(--star-radius-xs)] text-[var(--star-fg-3)]",
        disabled ? "cursor-not-allowed opacity-35" : "cursor-grab active:cursor-grabbing",
      )}
    >
      <svg viewBox="0 0 20 20" className="size-3.5" fill="currentColor">
        {[5, 10, 15].map((y) => (
          <g key={y}>
            <circle cx="6" cy={y} r="1.2" />
            <circle cx="14" cy={y} r="1.2" />
          </g>
        ))}
      </svg>
    </span>
  );
}
