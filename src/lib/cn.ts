import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * 合并类名：clsx 处理条件值，tailwind-merge 消解同族冲突（后者覆盖前者）。
 * @param inputs 任意类名输入
 * @returns 合并后的 className
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
