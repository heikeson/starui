import { describe, expect, it } from "vitest";
import { buildApiManifest } from "../../scripts/starui-api-plugin";

describe("组件 API 清单", () => {
  const manifest = buildApiManifest();

  it("覆盖全部 69 个组件目录", () => {
    expect(Object.keys(manifest)).toHaveLength(69);
  });

  it("每个组件至少导出一组非空 Props", () => {
    for (const [directory, api] of Object.entries(manifest)) {
      expect(api.directory, directory).toBeTruthy();
      expect(api.sections.length, directory).toBeGreaterThan(0);
      expect(
        api.sections.some((section) => section.fields.length > 0),
        directory,
      ).toBe(true);
    }
  });

  it("每个 API 字段都有说明", () => {
    for (const [directory, api] of Object.entries(manifest)) {
      for (const section of api.sections) {
        for (const field of section.fields) {
          expect(field.description, `${directory}.${section.name}.${field.name}`).toBeTruthy();
        }
      }
    }
  });

  it("Calendar / Select / 主题与新布局组件的 API 已进入清单", () => {
    const calendar = manifest.calendar?.sections.find(
      (section) => section.name === "CalendarProps",
    );
    const select = manifest.select?.sections.find(
      (section) => section.name === "SelectProps",
    );
    const theme = manifest["theme-provider"]?.sections.find(
      (section) => section.name === "ThemeProviderProps",
    );
    const appShell = manifest["app-shell"]?.sections.find(
      (section) => section.name === "AppShellProps",
    );
    const stack = manifest.stack?.sections.find(
      (section) => section.name === "StackProps",
    );
    const stat = manifest.stat?.sections.find(
      (section) => section.name === "StatProps",
    );

    expect(calendar?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["size", "events", "range", "onEventClick", "maxEventLanes"]),
    );
    expect(select?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["popup", "placement", "matchTriggerWidth"]),
    );
    expect(theme?.fields.map((field) => field.name)).toContain("palette");
    expect(appShell?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining([
        "header",
        "sidebar",
        "footer",
        "sidebarPlacement",
        "contentWidth",
      ]),
    );
    expect(stack?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["direction", "gap", "align", "justify", "as"]),
    );
    expect(stat?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["label", "value", "trend", "loading"]),
    );
  });
});
