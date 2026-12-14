/// <reference types="vite/client" />

/**
 * 让 TS 认识 Vite 的资源查询后缀（`?raw` 等），demo 源码串靠它导入。
 */

declare module "virtual:star-api" {
  export interface ApiField {
    name: string;
    type: string;
    required: boolean;
    description?: string;
    descriptionEn?: string;
    defaultValue?: string;
  }

  export interface ApiSection {
    name: string;
    fields: ApiField[];
    inherits: string[];
  }

  export interface ComponentApi {
    directory: string;
    sections: ApiSection[];
    nativeProps: boolean;
  }

  const apis: Record<string, ComponentApi>;
  export default apis;
}

declare module "virtual:star-exports" {
  const componentExports: Record<string, string[]>;
  export default componentExports;
}
