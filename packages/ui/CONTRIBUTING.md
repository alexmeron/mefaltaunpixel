# Contributing to @magmaui/ui

The package is built from `src/magma/ui` in this repository. The demos and docs pages live next to it in `src/magma`, outside the package.

## Setup

```bash
npm install
npm run dev        # the site, with a page per component
npm test           # vitest, jsdom
npx tsc -b         # types
npx eslint src/magma/ui
```

## Rules a change has to meet

- **Props are typed with JSDoc.** `npm run api` writes `packages/ui/API.md` from them. Run it and commit the result, or the package build fails.
- **Tokens come from `tokens/tokens.json`.** `npm run tokens` regenerates the CSS; do not edit the generated file.
- **Accept native attributes and a `ref`** through `WithNative` and `nativeProps` (`components/_internal/props.ts`), and say where they land.
- **Both motion modes.** A new motion prop gets its value in `STANDARD_MOTION` (`foundations/motionMode.ts`) and respects `prefers-reduced-motion`.
- **Hooks without suppressions.** Do not silence `react-hooks/exhaustive-deps`. For "react to X, read the latest Y" use `useEvent` (`_internal/useEvent.ts`); for controlled state use `useControllable`. A `ref` merged with `mergeRefs` must be memoised when its callback has side effects.
- **Tests.** A new component is added to the mount and axe lists (`__tests__/components.test.tsx`, `__tests__/a11y.test.tsx`) and gets keyboard tests if it is interactive.
- **Names.** Export the unprefixed name from `aliases.ts`. Do not add new `Magma*` public names.

## Releasing

1. Update `CHANGELOG.md`.
2. `cd packages/ui && npm run build` (checks tokens and API docs, builds, emits types).
3. Bump the version and publish. Publishing is manual.
