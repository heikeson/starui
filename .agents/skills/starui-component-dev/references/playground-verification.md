# Playground And Verification

## Architecture

- Vite's root is `playground/`; `@heikeson/starui` aliases to `src/index.ts`, so demos consume the public entry rather than internal files.
- `playground/registry.ts` is the route manifest. Every entry owns its id, group, summary, demo component, and `?raw` source string.
- `playground/components/demo-detail.tsx` renders the page header, bounded preview stage, API/source inspector, and previous/next navigation.
- `scripts/starui-api-plugin.ts` scans `src/components/<name>/<name>.tsx`, serves `virtual:star-api` for initial load / build, and exposes `GET /__starui/api?id=<name>` for the live dev manifest. When the derived manifest actually changes it emits the `starui:api-updated` HMR event and `demo-detail.tsx` refetches in place without a full reload. `src/components/api-metadata.test.ts` guards coverage and descriptions.
- `src/components/hooks-contract.test.ts` scans every public component directory for its `data-star-<component>` root hook and checks `docs/hooks.md` covers the same ids. New components must satisfy both before the API/demo work is considered complete.
- `playground/components/theme-studio.tsx` owns the preset/custom palette UI. The global theme lives on `html`; nested demos may use `ThemeProvider`.

## Preview Rules

- Keep layout dimensions on `--pg-*` variables and the 8pt spacing scale. The shell is 1440px max, sidebar 256px, header 64px, and gutters are 16/24/32px.
- A non-full viewport changes the demo's `max-width`; it must not scale the component.
- The preview stage may scroll horizontally for 320px demos, but must never create document-level horizontal overflow.
- The preview canvas uses `container-type: inline-size`, so it becomes the containing block for `position: fixed`
  descendants. Never render a fixed overlay inside a demo; portal it to `body` (see `BackTop`) or it will be pinned
  to the canvas instead of the viewport.
- Demos must use container-driven layout (`.pg-demo-grid*` or `@container`) rather than viewport breakpoints such as
  `sm:grid-cols-2`. The 320 canvas runs inside a 1440 viewport, so viewport breakpoints will still render two columns
  and squeeze the content.
- Mobile palette UI is a bottom sheet portaled to `body`. Do not place `fixed` panels under an ancestor with `backdrop-filter` without portaling.
- When a demo exposes a control, show the real state: empty, disabled, loading, selected, error, reduced motion, and narrow viewport where applicable.

## Browser Audit

Start an isolated preview server:

```powershell
npm run dev -- --host 127.0.0.1 --port 5180 --strictPort --bypassLock
```

For every affected route, check:

- `document.documentElement.scrollWidth - clientWidth <= 1`
- the expected `article h1` or equivalent title is present
- API and source tabs switch without layout jumps
- light/dark and each palette render with no stale surfaces
- custom primary persists after reload and derives hover/soft/ring/selection
- popovers, pickers, drawers, and mobile palette panels are inside the viewport
- Escape, outside click, keyboard focus, and focus return work
- the console has no errors

Use at least one desktop viewport around 1440px and one mobile viewport around 390px. For a broad change, iterate all registry ids rather than sampling only the edited page.

## Commands

Focused test:

```powershell
npm test -- src/components/<name>/<name>.test.tsx
```

Full gate:

```powershell
npm run verify
```

The build also produces `dist/styles.standalone.css` by scanning `dist` with
`@tailwindcss/oxide` and compiling the utilities the components actually use. This entry
must work without Tailwind installed; it intentionally excludes Preflight but must keep
`--tw-border-style: solid` and the `border: 0 solid` form reset. `scripts/verify-package.mjs`
guards those markers, and a real browser check should confirm primary background, outlined
button border, and input border all resolve.

Preview production build, keeping output outside the Vite root so ESLint does not scan it:

```powershell
npm run preview:build
npm run preview:serve
```

The output directory is `preview/dist` (relative to the repository root). The
`preview/` directory is git-ignored; do not place hand-written files there.

If the static server is already running, start a separate port with `npm run preview:serve -- --port 4174 --bypassLock` and audit that URL instead of killing the existing process. The default `vite preview` port is 4173.

`apply_patch` can introduce CRLF on Windows. Normalize changed text files before committing:

```powershell
$enc = New-Object System.Text.UTF8Encoding($false)
$text = [IO.File]::ReadAllText($path) -replace "`r`n", "`n"
[IO.File]::WriteAllText($path, $text, $enc)
git diff --check
```

If a build artifact lands under `playground/.tmp`, remove that verified path before running ESLint; the root `.tmp` is ignored, nested build output may not be.
