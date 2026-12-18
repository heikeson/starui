"use client";

import { createContext, useContext } from "react";

export interface PopoverContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerId: string;
  contentId: string;
  trigger: "click" | "hover" | "focus";
  arrow: boolean;
  size: "sm" | "md";
}

export const PopoverContext = createContext<PopoverContextValue | null>(null);

/**
 * 读取气泡上下文
 * @returns 展开态与 id
 */
export function usePopover(): PopoverContextValue {
  const ctx = useContext(PopoverContext);
  if (!ctx) throw new Error("Popover 子组件必须放在 <Popover> 内部使用");
  return ctx;
}

