export function defaultRowFilter<T>(row: T, query: string): boolean {
  const needle = query.toLowerCase();
  return Object.values(row as Record<string, unknown>).some((value) =>
    typeof value === "string" || typeof value === "number"
      ? String(value).toLowerCase().includes(needle)
      : false,
  );
}

export const ALIGN_CLASS = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
} as const;

export const CELL_PAD = {
  sm: "px-2.5 py-1.5",
  md: "px-4 py-2.5",
  lg: "px-5 py-3.5",
} as const;

export const CONTROL_CELL = "w-10 text-center align-middle";

export type SortState = { key: string; direction: "asc" | "desc" } | null;

