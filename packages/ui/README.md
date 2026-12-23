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

What `standard` does in each component:

| Component | In standard motion |
| --- | --- |
| Avatar, AvatarGroup | The face under the pointer grows a little; neighbours do not move; the tooltip does not deform; no pop on the status dot |
| AnimatedIcons | Calm icon physics: no elasticity, no overshoot |
| Calendar, DataTable, Slider | The liquid behaviours are switched off (`organicConnections`, `liquidSelection`, `liquid`…) |
| Checkbox, Select, Tooltip, Dialog, Drawer | The `flat` preset or variant |
| CommandPalette | A plain rounded bar slides between rows instead of the liquid shape |
| FileUpload | No amplitude and no viscosity in the drop |
| Pagination, Progress, Rating, Switch, Tabs | The liquid values are zeroed: no stretch, no overshoot |
| Spinner | The ribbon keeps a constant length and pace and does not wobble |
| Stepper | Buttons press without the elastic rebound; reaching a limit is a plain nudge; no drag inertia |
| Toast | Eased transitions instead of the spring |
| Input | Same in both modes. Only the floating label loses its overshoot |
| Button | No motion prop: it is always plain |
| LiquidButton, Activity | Liquid by design (a flood, a press-and-hold, a particle swarm). They have no standard mode; use `Button` for the plain one |

### Portalled overlays

Dialog, Drawer and Toast mount into `document.body`. To mount them inside a themed element, provide it with
`MagmaRootContext`.

## Naming

Every component is exported without a prefix (`Input`, `Dialog`, `Calendar`, `Tooltip`…), and so are its props and helper types
(`InputProps`, `DialogApi`…). `Select` is the compact popover select and `LiquidSelect` the liquid one; the toast hook is `useToast`.

The older `Magma*` names (`MagmaInput`, `useMagmaToast`, `MagmaDialogProps`…) still work: each is the same value under its old name,
marked `@deprecated` so your editor strikes it through. They are removed in 1.0. `MagmaRootContext` is not deprecated.

## Native attributes and refs

Components accept the attributes of the element they render (`id`, `data-*`, `aria-*`, events, `required`, `autoComplete`…) and a `ref`:
`Input` and `Checkbox` forward them to the `<input>`, `Switch` to its button (its `id`, `name` and `required` go to the hidden form input),
`Dialog` and `Drawer` to the surface, the rest to their root element.

## Components

23 components: Button (with its `LiquidButton` variant), Switch, Slider, Tabs, Select (and `LiquidSelect`), Checkbox, Tooltip, Input,
Toast, Dialog, Drawer, Stepper, DataTable, Calendar, Spinner, Progress, AnimatedIcons, FileUpload, Rating, CommandPalette,
Pagination, Avatar and Activity.

Every prop of every component, with its type and description, is in [API.md](./API.md).

## Accessibility

Each component is checked with [axe-core](https://github.com/dequelabs/axe-core) in both motion modes (and Dialog, Drawer, Toast and
CommandPalette while open), and the keyboard behaviour of Switch, Checkbox, Tabs, Slider, Select, the overlays and CommandPalette is tested.
axe in jsdom cannot judge colour contrast or layout, so those are not covered by the tests: check them in your theme.
Motion respects `prefers-reduced-motion`.

## Size

The bundle is tree-shakeable: importing only `Button` adds about 29 kB minified (about 224 kB for everything). The CSS is a single
`styles.css` (about 100 kB, 15 kB gzipped) and cannot be split per component yet.

## Compatibility

React 19. Developed against `@base-ui/react` 1.9, `motion` 15 and `lucide-react` 0.577. The full test suite and the type check also
pass at the lower ends of the peer ranges, `motion` 12.0.0 and `lucide-react` 0.400.0. Versions above those were not run.

## Versioning

0.x: the API can still change between minor versions, and every change is listed in [CHANGELOG.md](./CHANGELOG.md). Deprecated names
are removed in 1.0.

## Tokens

`tokens/tokens.json` is the source of truth (Figma variable names and values). `npm run tokens` regenerates
`tokens.css`; `npm run tokens:check` fails when they drift.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md).

## Licence

MIT
