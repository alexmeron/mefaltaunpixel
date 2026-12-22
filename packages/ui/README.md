# @magmaui/ui

React components with liquid physics (**Magma** mode) and a calm, conventional **standard** mode. Built on
[Base UI](https://base-ui.com), [motion](https://motion.dev) and a set of design tokens named after the Figma library.

## Install

```bash
npm install @magmaui/ui @base-ui/react motion lucide-react react react-dom
```

## Use

```tsx
import '@magmaui/ui/tokens.css'   // colour, size, motion and typography tokens (light + dark)
import '@magmaui/ui/styles.css'   // component styles
import { Button, MagmaToastProvider, MotionProvider } from '@magmaui/ui'

export function App() {
  return (
    <MotionProvider mode="magma">
      <Button>Save</Button>
    </MotionProvider>
  )
}
```

The components read the Inter variable font through `--font-sans`; load it yourself
(for example `@fontsource-variable/inter`) or override the token.

### Theme

Tokens follow `data-theme="light" | "dark"` on any ancestor (`:root` by default).

### Motion modes

Magma is the default. `standard` removes the liquid physics: no stretch, no overshoot, no particles, only eased transitions.

```tsx
<MotionProvider mode="standard">…</MotionProvider>   // every component below
<Switch motion="standard" />                         // one component
```

Explicit props always win over the mode, so `<Slider motion="standard" liquid />` keeps its liquid fill.
`STANDARD_MOTION` exports the exact values each component receives in standard mode.

### Portalled overlays

Dialog, Drawer and Toast mount into `document.body`. To mount them inside a themed element, provide it with
`MagmaRootContext`.

## Naming

Every component is exported without a prefix (`Input`, `Dialog`, `Calendar`, `Tooltip`…). The older `Magma*` names are aliases of the same
components. `Select` is the compact popover select and `LiquidSelect` the liquid one.

## Native attributes and refs

Components accept the attributes of the element they render (`id`, `data-*`, `aria-*`, events, `required`, `autoComplete`…) and a `ref`:
`Input` and `Checkbox` forward them to the `<input>`, `Switch` to its button (its `id`, `name` and `required` go to the hidden form input),
`Dialog` and `Drawer` to the surface, the rest to their root element.

## Components

Button, LiquidButton, Switch, Slider, Tabs, Select, Checkbox, Tooltip, Input, Toast, Dialog, Drawer, Stepper, DataTable,
Calendar, Spinner, Progress, AnimatedIcons, FileUpload, Rating, CommandPalette, Pagination, Avatar, Activity.

## Tokens

`tokens/tokens.json` is the source of truth (Figma variable names and values). `npm run tokens` regenerates
`tokens.css`; `npm run tokens:check` fails when they drift.

## Licence

MIT
