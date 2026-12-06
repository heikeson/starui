---
name: starui-component-dev
description: Develop or refine StarUI components in this repository, including token-driven styling, interaction states, motion, accessibility, tests, playground demos, and docs. Use for changes under src/components or playground in the StarUI repo.
metadata:
  short-description: Work on StarUI components
---

# StarUI Component Development

## Load Context

- Read `CONTRIBUTING.md` and inspect the closest existing component, test, and demo before designing an API.
- Preserve existing public props and behavior. Prefer additive changes; treat breakage as an explicit migration.
- Keep the implementation inside `src/components/<name>/` with the component, `index.ts`, and tests.

## Repo Invariants

- Use only `--star-*` tokens for colors, radii, and shadows. Do not add hex values, a global reset, or a new runtime dependency.
- Reuse `cn()`, `useControllableState`, `data-star-motion`, focus-visible rings, and the existing motion presets.
- Every interactive non-native element needs a keyboard path. Popovers must handle outside click, Escape, and focus return.
- Clip only the media layer when a root needs visible badges or status dots. Fullscreen overlays must lock page scroll and restore it.
- Empty, disabled, loading, selected, and reduced-motion states are part of the component, not demo-only styling.
- Playground demos must use deterministic local assets; do not depend on remote avatars or photos. Show the real states and useful density.
- Keep `playground/registry.ts`, `README.md`, and `docs/requirements/A5对齐方案.md` synchronized when adding components or capability.

## Verification

1. Run the focused Vitest file while iterating.
2. Run `npm run verify` before reporting completion.
3. Start the playground and inspect the affected hash routes in a real browser, including light/dark themes, narrow viewport, overflow, popover direction, keyboard focus, and console errors.
4. Check `git diff --check` and review the final diff for unrelated files or line-ending churn.

Do not commit, tag, or change the package version unless the user explicitly asks.
