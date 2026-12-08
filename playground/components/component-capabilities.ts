import type { ComponentApi } from "virtual:star-api";

/** 一组从公开 API 推导出的能力 */
export interface ComponentCapability {
  /** 能力分组名 */
  label: string;
  /** 命中的公开字段 */
  fields: string[];
}

const rules: Array<{ label: string; test: RegExp }> = [
  {
    label: "受控与状态",
    test: /^(value|defaultValue|onValueChange|checked|defaultChecked|onCheckedChange|open|defaultOpen|onOpenChange|active|selected|loading|disabled|invalid|indeterminate|readOnly|status)$/i,
  },
  {
    label: "外观与密度",
    test: /^(variant|size|tone|color|shape|radius|density|appearance|fullWidth|block|inset|span|animated)$/i,
  },
  {
    label: "内容槽位",
    test: /(icon|prefix|suffix|header|footer|extra|action|render|children|description|title|label|fallback|empty|slot)/i,
  },
  {
    label: "布局与定位",
    test: /(align|gap|columns|orientation|side|placement|position|offset|width|height|popup|sticky|wrap|direction|justify|scroll|indent|dividerSize|centered|collisionPadding)/i,
  },
  {
    label: "行为与回调",
    test: /(^on[A-Z]|trigger|closeOn|restoreFocus|keyboard|preview|infinite|loop|autoPlay|draggable|longPress|sortable)/,
  },
  {
    label: "数据与格式",
    test: /(data|items|options|columns|series|format|decimals|duration|step|range|min|max|total|pageSize|valueFormatter|maxEventLanes)/i,
  },
];

/**
 * 把 API 字段按语义归组，让预览页的功能介绍随类型定义自动更新。
 * 每个字段只归入第一个命中的分组，不重复堆砌；没有命中规则的字段
 * 落到「其他能力」，避免 API 表里有、功能概览里看不到。
 * @param api 自动提取的组件 API
 * @returns 最多六组能力，组内按源码字段顺序
 */
export function describeCapabilities(api?: ComponentApi): ComponentCapability[] {
  if (!api) return [];
  const fields = [
    ...new Set(api.sections.flatMap((section) => section.fields.map((field) => field.name))),
  ];
  const grouped = rules.map((rule) => ({
    label: rule.label,
    fields: [] as string[],
  }));
  const rest = { label: "其他能力", fields: [] as string[] };

  for (const field of fields) {
    const index = rules.findIndex((rule) => rule.test.test(field));
    if (index >= 0) grouped[index].fields.push(field);
    else rest.fields.push(field);
  }

  if (rest.fields.length) grouped.push(rest);

  return grouped.filter((group) => group.fields.length > 0);
}
