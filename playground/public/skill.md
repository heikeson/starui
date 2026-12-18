---
name: starui
description: Use @heikeson/starui to build React interfaces. Trigger when a project depends on @heikeson/starui, when importing StarUI components, or when asked to add, restyle, theme, or debug StarUI UI. Covers installation, style entry choice, providers, the full component index, tokens, style packs, portals, scrolling, responsive behavior, and accessibility.
metadata:
  short-description: Build UI with the StarUI React library
---

# StarUI

This file is published at `/skill.md` by the StarUI preview site.

Use this skill when writing UI that imports from `@heikeson/starui`.
The library is token-driven, React 18.2+, and Tailwind v4 is optional.

- Repository: https://github.com/heikeson/starui
- Issues: https://github.com/heikeson/starui/issues

## Read The Project First

1. Read `package.json` and the global CSS entry before adding imports.
2. Confirm exactly one style entry is present:
   - `@heikeson/starui/styles.css` when the host already uses Tailwind v4.
   - `@heikeson/starui/styles.standalone.css` when it does not.
3. Never import both. `styles.css` requires the host to scan the package:

```css
@import "tailwindcss";
@import "@heikeson/starui/styles.css";
@source "../node_modules/@heikeson/starui/dist";
```

```css
/* No Tailwind: only this line */
@import "@heikeson/starui/styles.standalone.css";
```

4. Match the host's package manager instead of assuming npm:

```bash
npm install @heikeson/starui
pnpm add @heikeson/starui
yarn add @heikeson/starui
bun add @heikeson/starui
```

   Dev dependencies follow the same prefix: `pnpm add -D …`, `yarn add -D …`,
   `bun add -d …`. Read the existing lock file (`pnpm-lock.yaml`, `yarn.lock`,
   `bun.lockb`, `package-lock.json`) and use that manager.

   **pnpm and `@source`**: pnpm links `node_modules` with symlinks, and Tailwind
   v4's glob scan of a symlinked directory has had reported gaps (fixed in
   various releases). The failure is silent — the component renders without
   utilities and the build still succeeds. Verify before changing anything:
   `grep -c '\.items-center' dist/**/*.css` above 0 means it scanned. If it did
   not, either switch to `styles.standalone.css` (no scanning needed), or add
   `node-linker=hoisted` to `.npmrc`. Also recheck the `@source` depth: the path
   is resolved relative to the CSS file, so `src/app/globals.css` needs
   `../../node_modules/...`. Restart the dev server after editing `@source`;
   scanning is not hot-reloaded.

5. Check whether `ToastProvider` and `ThemeProvider` already exist before adding another.
6. Find out which surface (style pack) the host uses. If no `surface`,
   `data-star-surface`, or `StylePackProvider` is present, ask the user which
   material to use before adding one. Do not pick silently.
7. Look up the component before writing it. Do not guess a prop name.
8. Look at one working example before composing several components. The preview
   site has a runnable demo for every directory, and its source tab is the
   canonical usage, not a marketing snippet.

## Start By Task, Not By Alphabet

The library has 101 directories. Do not scan the whole index for every request.
Match the request to a task first, then open only those component pages.

| The user wants | Start with | Then add |
|---|---|---|
| A page or dashboard shell | `app-shell`, `page-header` | `grid`, `stack`, `card` |
| A form | `form`, `input`, `select`, `checkbox`, `switch` | `label`, `textarea`, `upload`, `toast` |
| Dates and times | `calendar`, `date-picker`, `time-picker`, `date-time-picker` | `CalendarAgenda` from `@heikeson/starui/calendar` on narrow screens |
| Data display | `table`, `chart`, `stat`, `description-list`, `timeline` | `empty-state`, `skeleton` |
| Dialogs and feedback | `dialog`, `drawer`, `popover`, `toast`, `alert` | `empty-state`, `tooltip` |
| Drag and drop | `sortable`, `sortable-board`, `sortable-tree` | `scroll-area` for long lists |
| Navigation | `tabs`, `accordion`, `steps`, `pagination`, `back-top` | `breadcrumb`, `route-progress` |
| Sharing and comments | `share-panel` | `qr-code`, `share-poster`, `comment-list`, `chat` |
| Music or audio playback | `music-player` | `card`, `scroll-area` |
| Motion and decoration | `blur-fade`, `stagger`, `tilt-card`, `typewriter`, `number-ticker` | `spotlight-card`, `marquee` |

The first twelve components most pages need:

`button`, `input`, `select`, `card`, `form`, `table`, `dialog`, `tabs`,
`toast`, `chart`, `calendar`, `sortable`.

The preview site shows the same task entries on `#overview`, and each component
page has the live props table, the exact import line, and the source.

## What The Skill Can And Cannot See

This document is a curated map, not the whole implementation. It can tell you:

- which directory owns a capability and what it exports;
- the props that are commonly guessed wrong;
- which defaults are deliberate (wrap, scroll, portal, placement);
- which pitfalls break layout, focus, or nested scrolling.

It cannot tell you:

- props added after this file was published;
- exact enum members that are not listed here;
- implementation details of a demo.

When this happens, read the installed declaration:

```text
node_modules/@heikeson/starui/dist/components/<directory>/index.d.ts
```

Never invent a prop because it "should" exist. If the declaration does not have
it, compose the component instead of patching the package.

## Response Shape For AI Agents

When asked to build UI with StarUI, answer in this order:

1. Name the components you will use and why.
2. Ask which material (style pack) the UI should use when the host has not chosen
   one. Ask once, offer a few fitting options with their light/dark limits, and
   wait for the answer instead of defaulting.
3. State the provider, the chosen `surface`, and the style entry the host needs.
4. Write the code using exact exported names and subpaths.
5. Call out any prop you could not verify, instead of silently guessing.
6. List the checks that were not run (typecheck, narrow viewport, keyboard).

Do not paste the whole component index into the answer. Use the task table, then
open only the directories that are relevant.

## Where The Real API Lives

Read the installed declaration instead of inventing props:

```text
node_modules/@heikeson/starui/dist/components/<directory>/index.d.ts
```

On the preview site, `#<directory>` shows the same Props table, the real demo,
the source, and an exact `import { ... } from "@heikeson/starui/<directory>"`
line that can be copied.

If this skill and the installed types disagree, the installed types win.

## Import Rules

```tsx
// One component: use the subpath
import { Button } from "@heikeson/starui/button";

// Mixed usage: the root entry still tree-shakes by chunk
import { Card, CardContent, ToastProvider } from "@heikeson/starui";
```

Subpaths are ESM only. Use the root entry when the host needs `require()`.
Every component subpath entry is marked `"use client"`, so it can be imported
directly from a React Server Component; the root entry is not marked, so
`cn` and the other helpers still work on the server.
Several directories export more than one component; import every part from the
same directory:

```tsx
import { Card, CardContent, CardHeader, CardTitle } from "@heikeson/starui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@heikeson/starui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@heikeson/starui/accordion";
import { Image, ImageLightbox } from "@heikeson/starui/image";
import { Popover, PopoverContent, PopoverTrigger } from "@heikeson/starui/popover";
import { Calendar, CalendarAgenda } from "@heikeson/starui/calendar";
import { SplitPane, SplitPaneMobile } from "@heikeson/starui/split-pane";
```

## Provider Rules

- `ToastProvider` is required for `useToast()` and renders toasts in a portal.
- `ThemeProvider` is optional; use it for a palette, dark mode, a surface style
  pack, or scoped token overrides.
- `StylePackProvider` owns style-pack registration and CSS injection. Without
  it, `ThemeProvider` can inject the packs passed to `stylePacks`. No built-in
  surface pack is registered implicitly; import the desired style-pack subpath
  and register only what the application uses.
- `transitionSurface` and `useSurfaceTransition` run a single global surface
  replacement with View Transitions. Put the root `data-star-surface` write and
  React state update in `apply`; style packs declare `transition`, and custom
  keyframes belong in `transition.css`, scoped by the pack's own effect id.

```tsx
<ToastProvider position="bottom-right">
  <ThemeProvider palette="indigo" colorScheme="dark">
    <App />
  </ThemeProvider>
</ToastProvider>
```

`palette` accepts `teal | indigo | amber | rose | forest | ocean | graphite`.
Dark mode also follows an ancestor `.dark` class or `data-theme="dark"`.

## Component Index

Every directory below is also a subpath, for example
`@heikeson/starui/sortable-tree`. Directory names use kebab-case; export names
use PascalCase.

| Group | Directory → exports |
|---|---|
| Basic | `button` → Button · `icon-button` → IconButton · `badge` → Badge · `avatar` → Avatar, AvatarGroup · `separator` → Separator · `breadcrumb` → Breadcrumb family · `image` → Image, ImageLightbox · `lens` → Lens · `title` → Title · `tag` → Tag · `icon` → Icon (64 SVG names, custom icon packs, and a full material-specific glyph set for every built-in surface) · `time` → Time |
| Framework | `app-shell` → AppShell · `page-header` → PageHeader |
| Container | `stack` → Stack · `grid` → Grid · `aspect-ratio` → AspectRatio |
| Interface | `toolbar` → Toolbar · `stat` → Stat |
| Data | `chart` → Chart · `description-list` → DescriptionList · `timeline` → Timeline · `sortable` → Sortable · `sortable-board` → SortableBoard |
| Interaction | `sortable-tree` → SortableTree · `split-pane` → SplitPane, SplitPaneMobile · `context-menu` → ContextMenu |
| Form | `form` → Form, FormItem, useForm · `form-section` → FormSection · `form-dialog` → FormDialog · `input` → Input · `textarea` → Textarea · `label` → Label · `select` → Select · `checkbox` → Checkbox · `radio-group` → RadioGroup, Radio · `switch` → Switch · `segmented` → Segmented · `rate` → Rate · `upload` → Upload · `calendar` → Calendar, CalendarAgenda · `date-picker` → DatePicker · `time-picker` → TimePicker · `date-time-picker` → DateTimePicker |
| Feedback | `toast` → ToastProvider, useToast · `alert` → Alert · `spinner` → Spinner · `progress` → Progress · `skeleton` → Skeleton · `empty-state` → EmptyState · `success-check` → SuccessCheck · `notification-badge` → NotificationBadge · `countdown` → Countdown · `loading-overlay` → LoadingOverlay · `page-loader` → PageLoader |
| Motion | `accordion` → Accordion family · `blur-fade` → BlurFade · `stagger` → Stagger · `tilt-card` → TiltCard · `spotlight-card` → SpotlightCard · `shine-border` → ShineBorder · `magnetic` → Magnetic · `marquee` → Marquee · `shimmer-text` → ShimmerText · `typewriter` → Typewriter · `number-ticker` → NumberTicker · `cursor` → Cursor · `hold-to-confirm` → HoldToConfirm · `copy-button` → CopyButton · `loading-button` → LoadingButton · `page-transition` → PageTransition · `swap-transition` → SwapTransition |
| Layout | `card` → Card family · `scroll-area` → ScrollArea · `table` → Table · `carousel` → Carousel · `code-block` → CodeBlock, CodeStyleProvider · `background` → Background · `dot-pattern` → DotPattern · `ornament` → Ornament, OrnamentDefs · `footer` → Footer |
| Overlay | `dialog` → Dialog family · `confirm-dialog` → ConfirmDialog, ConfirmProvider, useConfirm · `drawer` → Drawer, DrawerClose · `popover` → Popover family · `tooltip` → Tooltip |
| Share | `qr-code` → QRCode · `share-poster` → SharePoster, SharePosterDownload · `share-panel` → SharePanel |
| Social | `chat` → ChatList, ChatMessage · `comment-list` → CommentList · `music-player` → MusicPlayer |
| Navigation | `tabs` → Tabs family · `pagination` → Pagination · `steps` → Steps · `command` → Command, CommandDialog · `anchor` → Anchor · `route-progress` → RouteProgress · `back-top` → BackTop |
| Theme | `theme-provider` → ThemeProvider, StylePackProvider, useStylePacks, style packs · `theme-toggle` → ThemeToggle |

Prefer these over hand-rolled markup. A missing component is a reason to
compose the existing ones, not to copy their internals.

## Component Choice Cheat Sheet

| Need | Use |
|---|---|
| Actions, async actions, copy feedback | `Button`, `LoadingButton`, `CopyButton`, `IconButton` |
| Page frame and header | `AppShell`, `PageHeader`, `Toolbar`, `Breadcrumb` |
| Layout | `Stack`, `Grid`, `SplitPane`, `AspectRatio`, `Separator` |
| Cards, metrics, key-value, history | `Card`, `Stat`, `DescriptionList`, `Timeline` |
| Forms | `Form`, `FormSection`, `FormDialog`, `Input`, `Textarea`, `Label`, `Select`, `Checkbox`, `RadioGroup`, `Switch`, `Segmented`, `Rate`, `Upload` |
| Dates and time | `Calendar`, `CalendarAgenda`, `DatePicker`, `TimePicker`, `DateTimePicker`, `Countdown`, `Time` |
| Overlays | `Dialog`, `ConfirmDialog`, `Drawer`, `Popover`, `Tooltip`, `ContextMenu`, `ImageLightbox` |
| Feedback | `Toast`, `Alert`, `EmptyState`, `Skeleton`, `Spinner`, `Progress`, `SuccessCheck`, `NotificationBadge` |
| Loading states | `LoadingOverlay`, `PageLoader`, `PageTransition`, `SwapTransition`, `Skeleton`, `Spinner` |
| Navigation | `Tabs`, `Pagination`, `Accordion`, `Steps`, `Command`, `Anchor`, `BackTop` |
| Sharing and conversations | `SharePanel`, `QRCode`, `SharePoster`, `CommentList`, `ChatList`, `ChatMessage` |
| Music playback | `MusicPlayer` |
| Data and drag | `Table`, `Chart`, `Sortable`, `SortableBoard`, `SortableTree` |
| Motion and decoration | `BlurFade`, `Stagger`, `TiltCard`, `SpotlightCard`, `Marquee`, `Typewriter`, `NumberTicker`, `ShimmerText`, `ShineBorder`, `Magnetic`, `Cursor` |

## High-Value APIs

These are the ones most often guessed wrong.

**Select** — the default `inline` popup flips up/down and caps its height to
the nearest scrolling or clipping ancestor. `popup="portal"` mounts to the
nearest Dialog context (staying inside the native `<dialog>` top layer) or
`document.body`; pass `portalContainer` to choose an explicit mount node.
`placement` sets the preferred direction.

```tsx
<Select
  options={options}
  popup="portal"
  placement="auto"
  searchable
  clearable
  onValueChange={setValue}
/>
```

**DatePicker / TimePicker / DateTimePicker** — panels are portaled and flip
against the viewport. `TimePicker` and `DateTimePicker` accept
`infiniteScroll` (off by default). `DateTimePicker` combines both in one panel.

**CodeBlock** — wraps by default; `wrap={false}` scrolls horizontally.
`theme="auto"` follows the host, `maxHeight={false}` means natural height, and
`codeStyle` accepts an id or `{ light, dark, surface }`.

```tsx
<CodeBlock code={source} language="tsx" theme="auto" maxHeight={false} />
```

**ScrollArea** — natural height by default. `height` fixes it; `maxHeight` only
caps it. Do not set both unless the design needs a fixed viewport.

**BackTop** — bottom-right by default and portaled to `body`. Use `container`
only when the host wants a different mount point; do not place it inside a
`container-type` demo canvas.

**Calendar** — `size="lg"` renders the large month view with event lanes.
`events` accepts the old `Record<string, ReactNode[]>` or structured
`CalendarEvent[]`; `range` is visual-only, and `onEventClick` returns the event.
`CalendarAgenda` is the narrow-screen list.

**Chart** — one `Chart` API with `data`, `series`, and `variant`; do not import
Recharts primitives directly for a standard chart.

**Sortable family** — `Sortable` reorders one list, `SortableBoard` moves across
columns, `SortableTree` moves across depth. Use `dragBoundary` on `Sortable`
when the drag must stay inside a scroll container.

**SplitPane** — `SplitPaneMobile` replaces the draggable divider on narrow
screens with labelled tabs.

**MusicPlayer** — pass `tracks`; `variant` switches between `default`,
`compact`, `vinyl`, `card`, and `pill`. The `pill` style is a floating widget:
click the collapsed cover + title pill to expand it into three animated dots,
transport and loop controls (`expanded` / `defaultExpanded` / `onExpandedChange`).
With `src` it drives a real `<audio>`; without `src` progress advances by
`duration` unless `progress` is controlled. `compact` keeps only transport +
progress and never renders volume or the playlist.

## Styling Contract

- Use `var(--star-*)` tokens; do not hard-code colors, radii, or shadows.
- For one-off geometry, prefer props such as `radius`, `size`, `width`, `height`, `variant`.
  `width` / `height` accept px numbers or CSS lengths; `height="auto"` requires an explicit
  non-auto width, and width and height must not both be `auto`.
  `tone`, `surface`, `gap`, and `align`.
- `Button` and `Card` accept `radius="sm" | "md" | "lg" | "full"` or any CSS
  length. Prefer the preset so the value follows the active style pack.
- Use the 8pt spacing scale (`--star-space-*` or Tailwind steps), not arbitrary
  pixel values.
- Global overrides belong in the host theme CSS:

```css
:root {
  --star-primary: #2f6a8f;
  --star-primary-hover: #255a7a;
  --star-radius-md: 12px;
}
```

When changing a primary color, also provide hover / soft / ring variants,
otherwise derived states keep the old hue.

Token values reach the page through a scoped `<style>` tag, so `ThemeProvider`
validates them before writing: names accept letters, digits, underscores and
hyphens only, and any value containing `;`, `}`, `<` or `>` is skipped instead
of injected. Use `var(--star-sheen-rgb)` / `var(--star-shade-rgb)` for neutral
highlights and shadows instead of literal `255 255 255` / `0 0 0`.

**Links from data** — `Footer` and any link you build from CMS or user input
must pass `isSafeHref` from `@heikeson/starui`; `javascript:` and `data:` are
rejected, and `Footer` degrades such a link to a button.

## Style Packs

Built-ins: `plain`, `sketch`, `tech`, `pixel`, `brutal`, `neumorphic`, `organic`,
`vintage`, `geometric`, `comic`, `cel`, `clay`, `notion`, `liquid-glass`, `macos`.
`tech` and `macos` are dark-only; `vintage`, `geometric`, `comic`, `cel`, `clay`
are light-only; the rest ship both light and dark tokens.

### Ask Which Material First

Never choose a material for the user, and never inject all 15 by default.

- If the host already sets `surface`, `data-star-surface`, or `stylePacks`, follow
  it and do not ask again.
- If nothing is set, ask one short question before writing UI code, for example:
  "Which material should this UI use: `plain` (neutral), `sketch` (paper),
  `notion` (clean editorial), `tech` (dark HUD), or `liquid-glass` (premium)?"
- Offer 3-5 packs that fit the product, not the whole list, and state each
  option's light/dark limit in the same question.

| Product feel | Suggest |
|---|---|
| Neutral, must survive both modes | `plain`, `organic` |
| Editorial, paper, warm | `sketch`, `notion`, `vintage` |
| Technical, instrument, HUD | `tech`, `macos` |
| Soft, tactile, low contrast | `neumorphic`, `clay` |
| Playful, retro, high contrast | `pixel`, `comic`, `cel`, `brutal`, `geometric` |
| Glassy, premium | `liquid-glass` |

Pair the answer with the matching `colorScheme`: dark-only packs require
`colorScheme="dark"`, light-only packs require light, and packs with both tones
accept either. If the user has no preference, use `plain`, say that you did, and
keep both modes working.

```tsx
import { StylePackProvider, sketchStylePack, ThemeProvider } from "@heikeson/starui";

<StylePackProvider packs={[sketchStylePack]}>
  <ThemeProvider surface="sketch">
    <App />
  </ThemeProvider>
</StylePackProvider>;
```

Style packs own drawing and tokens. Components must not branch on a pack id.
Importing one pack from `@heikeson/starui/style-packs/<id>` keeps the other packs
out of the bundle; `inject` only narrows the CSS that reaches the page.

Custom packs are created in the consumer app and registered at runtime:

```ts
import { defineStylePack } from "@heikeson/starui/style-pack";

export const oceanInk = defineStylePack({
  id: "ocean-ink",            // lowercase, digits, hyphens; not "default"
  label: "Ocean Ink",
  tone: "both",               // add darkDesign for real dual mode
  design: { colors: { primary: "#0f6f86" }, radius: { md: 12 } },
  darkDesign: { colors: { primary: "#5fd0e6" } },
  css: `[data-star-surface="ocean-ink"] [data-star-card]{border:2px solid currentColor}`,
});
```

Register with `<ThemeProvider surface="ocean-ink" stylePacks={[...BUILTIN_STYLE_PACKS, oceanInk]}>`,
`useStylePacks().register(oceanInk)`, or `new StylePackRegistry([...])`.
Full flow: `docs/theming.md` → 自定义材质包.

Decoration is `Ornament` (`tape`, `pin`, `staple`, `scribble`, `circle`, `burst`,
`halftone`, `speed`, `sparkle`, `glint`, `blob`, `grid`, `stamp`, `torn`, `dots`).
It is absolutely positioned, so give the host `position: relative`. Packs can
recolour, rotate, or hide any kind. `StylePackProvider` mounts `OrnamentDefs`
once, which provides `filter: url(#star-liquid-refraction)` for glass packs.

## Interaction And Scrolling Pitfalls

- Floating panels must be portaled to `document.body`; ancestors with
  `transform`, `filter`, or `backdrop-filter` break `position: fixed`.
- Popovers, pickers, menus, dialogs, and drawers must support Escape, outside
  click where appropriate, focus return, and viewport clamping/flip.
- For nested scrolling, only intercept the axis that can actually scroll.
  Horizontal containers should use `overflow-y: clip` so vertical wheel input
  reaches the outer scroller.
- Use `ScrollArea` for tokenized thin scrollbars. Do not add
  `overscroll-contain` unless locking the scroll chain is intentional.
- Fullscreen overlays lock page scroll and restore it on close.
- Keep interactive non-native elements keyboard reachable and visible on
  `focus-visible`.
- Respect reduced motion. StarUI already degrades its own animations; do not add
  custom animation that ignores `prefers-reduced-motion`.

## Responsive Rules

- Test at 320, 768, 1024, and 1440 widths.
- Do not scale components to fit; change layout or max-width instead.
- Prefer stacking toolbars and page-header actions on narrow screens.
- Tables, code blocks, and wide demos may scroll inside their own container,
  but the document itself must not gain horizontal overflow.
- Swap `SplitPane` for `SplitPaneMobile` and `Calendar` for `CalendarAgenda`
  when the interaction cannot work with a touch target that narrow.
- Touch users need an alternative to right-click. Use long-press or an explicit
  menu button when a `ContextMenu` is the only path.

## Diagnose Before Changing

| Symptom | Likely cause | Fix |
|---|---|---|
| Structure but no styling | No style entry, or Tailwind did not scan `dist` | Import one entry; with `styles.css` add `@source` |
| Dark mode does nothing | No `.dark` / `data-theme="dark"` and no provider | Add the class or `ThemeProvider colorScheme="dark"` |
| Floating panel is clipped | Ancestor `overflow: hidden` / `transform` | Use the portaled picker / menu / dialog, or move the panel to `body` |
| Inner wheel does nothing | Inner container captured the wheel without vertical overflow | Let the wheel pass through; use `overflow-y: clip` on horizontal-only containers |
| Page overflows horizontally at 320px | A fixed-width child or unscoped table | Scroll inside the component; do not widen the document |
| Right-click is the only path | No touch alternative | Add long-press or a visible menu button |
| Animation feels broken | Reduced motion is on | Verify `prefers-reduced-motion`; this is expected |
| Select panel opens off-screen | Inline popup at a scroll edge or Dialog bottom | Inline now flips and caps to the clipping ancestor; use `popup="portal"` to mount inside the current Dialog or pass `portalContainer` |

## Accessibility Checklist

- Every input has a label or `aria-label`.
- Icon-only buttons have an accessible name.
- Dialogs and drawers restore focus to the trigger.
- Tabs, menus, and trees support arrow keys where the component advertises it.
- Disabled and loading states are visible, not only non-interactive.
- Status is not conveyed by color alone; add text or an icon.
- A collapsed tooltip is `aria-hidden`; assert it with `{ hidden: true }` in RTL
  queries instead of expecting it in the accessibility tree.

## Verification

1. Run the host typecheck and tests.
2. Open the page in a real browser at 320, 768, 1024, and 1440.
3. Check the console for errors.
4. Check `document.documentElement.scrollWidth - clientWidth <= 1`.
5. Exercise open/close, Escape, outside click, keyboard focus, and focus return.
6. Toggle light/dark and the selected palette; confirm surfaces and borders
   change together.

If the component behaves differently from this skill, trust the installed
package’s type declarations and the StarUI docs, then update the page rather
than patching library internals.
