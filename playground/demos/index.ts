/**
 * 预览 demo 的目录约定。
 *
 * 每个 demo 按 `demoGroups` 的分组放在同名子目录里：
 * `demos/<group>/<component>.demo.tsx`。
 * 新增组件时先建目录再放文件，`registry.ts` 只负责元数据与导入，
 * 不再把所有 demo 堆在同一层。
 */
export const DEMO_GROUPS = [
  "basic",
  "framework",
  "container",
  "interface",
  "data",
  "interaction",
  "form",
  "feedback",
  "motion",
  "layout",
  "overlay",
  "share",
  "social",
  "navigation",
  "theme",
] as const;

/** demo 分组名 */
export type DemoGroupDir = (typeof DEMO_GROUPS)[number];

/**
 * 拼出 demo 文件路径，避免各处手写字符串
 * @param group 分组目录
 * @param id 组件 id
 * @returns 形如 `basic/button.demo.tsx` 的相对路径
 */
export function demoPath(group: DemoGroupDir, id: string): string {
  return `${group}/${id}.demo.tsx`;
}
