import { describe, expect, it } from "vitest";
import { buildApiManifest } from "../../scripts/starui-api-plugin";

describe("组件 API 清单", () => {
  const manifest = buildApiManifest();

  it("覆盖全部 101 个组件目录", () => {
    expect(Object.keys(manifest)).toHaveLength(101);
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

  it("组件目录的 api.i18n.json 会合并为英文说明", () => {
    for (const [directory, api] of Object.entries(manifest)) {
      for (const section of api.sections) {
        for (const field of section.fields) {
          const key = `${directory}.${section.name}.${field.name}`;
          expect(field.descriptionEn, key).toBeTruthy();
          expect(field.descriptionEn, key).not.toMatch(/[\u4e00-\u9fff]/);
        }
      }
    }
  });

  it("Calendar / Select / 图表 / 排序与新布局组件的 API 已进入清单", () => {
    const calendar = manifest.calendar?.sections.find(
      (section) => section.name === "CalendarProps",
    );
    const select = manifest.select?.sections.find(
      (section) => section.name === "SelectProps",
    );
    const popoverContent = manifest.popover?.sections.find(
      (section) => section.name === "PopoverContentProps",
    );
    const theme = manifest["theme-provider"]?.sections.find(
      (section) => section.name === "ThemeProviderProps",
    );
    const stylePackProvider = manifest["theme-provider"]?.sections.find(
      (section) => section.name === "StylePackProviderProps",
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
    const chart = manifest.chart?.sections.find(
      (section) => section.name === "ChartProps",
    );
    const sortable = manifest.sortable?.sections.find(
      (section) => section.name === "SortableProps",
    );
    const sortableBoard = manifest["sortable-board"]?.sections.find(
      (section) => section.name === "SortableBoardProps",
    );
    const sortableTree = manifest["sortable-tree"]?.sections.find(
      (section) => section.name === "SortableTreeProps",
    );
    const splitPane = manifest["split-pane"]?.sections.find(
      (section) => section.name === "SplitPaneProps",
    );
    const contextMenu = manifest["context-menu"]?.sections.find(
      (section) => section.name === "ContextMenuProps",
    );
    const iconButton = manifest["icon-button"]?.sections.find(
      (section) => section.name === "IconButtonProps",
    );
    const alert = manifest.alert?.sections.find((section) => section.name === "AlertProps");
    const segmented = manifest.segmented?.sections.find(
      (section) => section.name === "SegmentedProps",
    );
    const steps = manifest.steps?.sections.find((section) => section.name === "StepsProps");
    const dotPattern = manifest["dot-pattern"]?.sections.find(
      (section) => section.name === "DotPatternProps",
    );
    const lens = manifest.lens?.sections.find((section) => section.name === "LensProps");
    const descriptionList = manifest["description-list"]?.sections.find(
      (section) => section.name === "DescriptionListProps",
    );
    const timeline = manifest.timeline?.sections.find(
      (section) => section.name === "TimelineProps",
    );
    const calendarAgenda = manifest.calendar?.sections.find(
      (section) => section.name === "CalendarAgendaProps",
    );
    const splitPaneMobile = manifest["split-pane"]?.sections.find(
      (section) => section.name === "SplitPaneMobileProps",
    );
    const tooltip = manifest.tooltip?.sections.find(
      (section) => section.name === "TooltipProps",
    );
    const ornament = manifest.ornament?.sections.find(
      (section) => section.name === "OrnamentProps",
    );
    const ornamentDefs = manifest.ornament?.sections.find(
      (section) => section.name === "OrnamentDefsProps",
    );
    const confirmDialog = manifest["confirm-dialog"]?.sections.find(
      (section) => section.name === "ConfirmDialogProps",
    );
    const formDialog = manifest["form-dialog"]?.sections.find(
      (section) => section.name === "FormDialogProps",
    );
    const formSection = manifest["form-section"]?.sections.find(
      (section) => section.name === "FormSectionProps",
    );
    const command = manifest.command?.sections.find(
      (section) => section.name === "CommandProps",
    );
    const anchor = manifest.anchor?.sections.find(
      (section) => section.name === "AnchorProps",
    );
    const routeProgress = manifest["route-progress"]?.sections.find(
      (section) => section.name === "RouteProgressProps",
    );
    const qrCode = manifest["qr-code"]?.sections.find(
      (section) => section.name === "QRCodeProps",
    );
    const sharePoster = manifest["share-poster"]?.sections.find(
      (section) => section.name === "SharePosterProps",
    );
    const sharePosterDownload = manifest["share-poster"]?.sections.find(
      (section) => section.name === "SharePosterDownloadProps",
    );
    const sharePanel = manifest["share-panel"]?.sections.find(
      (section) => section.name === "SharePanelProps",
    );
    const chatList = manifest.chat?.sections.find(
      (section) => section.name === "ChatListProps",
    );
    const chatMessage = manifest.chat?.sections.find(
      (section) => section.name === "ChatMessageProps",
    );
    const commentList = manifest["comment-list"]?.sections.find(
      (section) => section.name === "CommentListProps",
    );
    const musicPlayer = manifest["music-player"]?.sections.find(
      (section) => section.name === "MusicPlayerProps",
    );

    expect(calendar?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["size", "events", "range", "onEventClick", "maxEventLanes"]),
    );
    expect(select?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["popup", "placement", "matchTriggerWidth", "portalContainer"]),
    );
    expect(popoverContent?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["side", "align", "offset", "collisionPadding"]),
    );
    expect(theme?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining([
        "palette",
        "design",
        "darkDesign",
        "shape",
        "surface",
        "stylePacks",
      ]),
    );
    expect(stylePackProvider?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["packs", "registry", "inject"]),
    );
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
    expect(chart?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining([
        "data",
        "series",
        "variant",
        "legend",
        "stacked",
        "horizontal",
        "donut",
        "valueFormatter",
      ]),
    );
    expect(sortable?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining([
        "items",
        "value",
        "onValueChange",
        "orientation",
        "dragBoundary",
        "disabled",
        "renderItem",
      ]),
    );
    expect(sortableBoard?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining([
        "columns",
        "value",
        "onValueChange",
        "canMove",
        "columnWidth",
        "showCount",
        "highlightDropTarget",
        "renderItem",
        "empty",
      ]),
    );
    expect(sortableTree?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining([
        "items",
        "value",
        "draggableLevels",
        "canDrag",
        "maxDepth",
        "canDrop",
        "expandedIds",
        "indent",
        "dragThreshold",
        "autoScroll",
        "autoScrollSpeed",
        "previewWidth",
        "expandOnDrop",
        "renderItem",
        "renderDragPreview",
        "getNodeLabel",
        "onDrop",
      ]),
    );
    expect(splitPane?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining([
        "value",
        "defaultValue",
        "onResizeStart",
        "onResizeEnd",
        "orientation",
        "min",
        "max",
        "resetOnDoubleClick",
        "keyboardResizable",
        "dividerSize",
        "showHandle",
        "handleContent",
        "first",
        "second",
      ]),
    );
    expect(contextMenu?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining([
        "items",
        "trigger",
        "disabled",
        "open",
        "onSelect",
        "closeOnOutsideClick",
        "closeOnEscape",
        "restoreFocus",
        "longPress",
        "longPressDelay",
        "offset",
        "boundaryPadding",
        "renderItem",
        "menuLabel",
      ]),
    );
    expect(iconButton?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["icon", "label", "size", "shape", "tooltip", "tooltipSide"]),
    );
    expect(alert?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["tone", "title", "description", "action", "closable", "banner"]),
    );
    expect(segmented?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["options", "value", "defaultValue", "onValueChange", "size", "block"]),
    );
    expect(steps?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["items", "current", "status", "direction", "clickable", "onChange"]),
    );
    expect(dotPattern?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["width", "height", "cr", "glow", "fade", "tone"]),
    );
    expect(lens?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["zoomFactor", "lensSize", "isStatic", "position", "disabled"]),
    );
    expect(descriptionList?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["items", "columns", "layout", "bordered", "size", "tabular"]),
    );
    expect(timeline?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["items", "timePosition", "size", "pending", "reverse"]),
    );
    expect(calendarAgenda?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining([
        "month",
        "defaultMonth",
        "onMonthChange",
        "value",
        "onSelect",
        "events",
        "onEventClick",
      ]),
    );
    expect(splitPaneMobile?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining([
        "first",
        "second",
        "firstLabel",
        "secondLabel",
        "value",
        "defaultValue",
        "onValueChange",
        "showTabs",
      ]),
    );
    expect(tooltip?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["content", "side", "trigger", "touchHold"]),
    );
    expect(ornament?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["kind", "placement", "size", "rotate", "color", "animated"]),
    );
    expect(ornamentDefs?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["liquid"]),
    );
    expect(confirmDialog?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["open", "title", "onConfirm", "loading", "tone", "confirmText"]),
    );
    expect(formDialog?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["open", "title", "onSubmit", "loading", "submitText", "size"]),
    );
    expect(formSection?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["title", "description", "extra", "variant"]),
    );
    expect(command?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["items", "query", "onQueryChange", "onSelect", "shouldFilter", "renderItem"]),
    );
    expect(anchor?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["items", "activeId", "onActiveChange", "offset", "indent", "observe"]),
    );
    expect(routeProgress?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["active", "delay", "height", "position", "tone", "speed", "zIndex"]),
    );
    expect(qrCode?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["src", "status", "size", "value", "label", "fallback", "onRetry", "frame"]),
    );
    expect(sharePoster?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining([
        "src",
        "status",
        "aspect",
        "maxHeight",
        "fileName",
        "href",
        "onDownload",
        "showDownload",
      ]),
    );
    expect(sharePosterDownload?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["status", "src", "href", "fileName", "label", "onDownload"]),
    );
    expect(sharePanel?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining([
        "open",
        "onOpenChange",
        "onClose",
        "title",
        "link",
        "url",
        "linkLabel",
        "copiedLabel",
        "channels",
        "channelsLabel",
        "poster",
        "posterEnabled",
        "onShared",
        "extra",
        "footer",
      ]),
    );
    expect(chatList?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["autoScroll", "maxHeight", "empty", "loading", "busy"]),
    );
    expect(chatMessage?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining(["role", "status", "avatar", "name", "actions", "onRetry", "size"]),
    );
    expect(commentList?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining([
        "items",
        "renderAuthor",
        "renderActions",
        "loading",
        "hasMore",
        "loadingMore",
        "onLoadMore",
      ]),
    );
    expect(musicPlayer?.fields.map((field) => field.name)).toEqual(
      expect.arrayContaining([
        "tracks",
        "variant",
        "size",
        "index",
        "playing",
        "progress",
        "volume",
        "muted",
        "loop",
        "shuffle",
        "playlistOpen",
        "showPlaylist",
        "expanded",
        "defaultExpanded",
        "onExpandedChange",
        "animated",
      ]),
    );
  });
});
