# Magma — context for Soul

Source of truth for answering questions about Magma. English first, Spanish below. Only state what is written here.

---

## English

### What it is
Magma is Álex Salmerón's motion design system: a collection of 23 React components built around liquid physics and designed "to be felt". It explores interaction, motion and visual precision. It lives on this portfolio at `/projects/magma`.

- Category: Design System · Year: 2026 · Role: Designer & Developer.
- Tagline: "A motion design system of components with liquid physics, designed to be felt."
- Closing line on the page: "Motion with purpose. Details that make a difference."

### How it was made
Álex describes a three-step process, shown on the Magma page:
1. **Designed in Figma.** Every component starts in Figma: proportions, states, tokens and the motion it should have, defined before any code exists.
2. **Built with Claude and ChatGPT.** Both are used as pair programmers: they turn the design and notes into React, CSS and physics-based motion, and he iterates until it behaves as pictured.
3. **Tuned by hand.** The last stretch is manual: he reviews the code, tests every state in the browser and adjusts values until the feel is right. "The AI speeds up the work; the judgement stays with me."

### The 23 components (gallery order)
1 Button, 2 Drawer, 3 Checkbox, 4 Switch, 5 Slider, 6 Select, 7 Tabs, 8 Table, 9 Tooltip, 10 Calendar, 11 Activity, 12 Dialog, 13 Progress, 14 Toast, 15 Input, 16 Spinner, 17 Stepper, 18 Rating, 19 File Upload, 20 Animated Icons, 21 Command Palette, 22 Pagination, 23 Avatar.

Notable ones:
- **Activity** — an organic activity indicator that transforms into a contextual surface. Its particles keep reorganizing to communicate stages of a process without interrupting motion. Three formations (Swarm, Hollow, Core), two appearances (Monochrome, Volcanic), collapsed and expanded states.
- **Avatar** — the most recent addition, with group support.
- **Slider, Select, Drawer, Table (drag-to-reorder rows), Command Palette** — interaction-heavy components with their own physics and states.

### What each component page offers
Every component has its own page at `/projects/magma/<component>` with an interactive configurator (an inspector with controls for variants, states, sizes, speeds and text), a live preview, and a copyable code snippet. The gallery cards are interactive and loop through states on their own while visible.

### Technical facts
- Built with React and TypeScript, styled with CSS Modules.
- Accessibility behaviour comes from Base UI primitives.
- Semantic design tokens, with light and dark themes inherited from the site.
- Components respect `prefers-reduced-motion`.
- The site is available in English and Spanish.

### Do not claim
- Magma **will be published on GitHub**, but it is not there yet. Do not give a repository URL, stars, downloads, an npm package or a licence until Álex provides them.
- It is a portfolio project, not a product used by a company.
- Do not invent component props, versions or roadmap.

---

## Español

### Qué es
Magma es el sistema de diseño de motion de Álex Salmerón: una colección de 23 componentes en React construidos con física líquida y pensados "para sentirse". Explora la interacción, el movimiento y la precisión visual. Está en este portfolio, en `/projects/magma`.

- Categoría: Design System · Año: 2026 · Rol: Diseñador y desarrollador.
- Lema: "Un sistema de diseño de motion con componentes de física líquida, pensado para sentirse."
- Cierre de la página: "Movimiento con propósito. Detalles que marcan la diferencia."

### Cómo se hizo
Álex explica un proceso en tres pasos, visible en la página de Magma:
1. **Diseñado en Figma.** Cada componente empieza en Figma: proporciones, estados, tokens y el movimiento que debe tener, definidos antes de escribir código.
2. **Construido con Claude y ChatGPT.** Usa ambos como compañeros de programación: convierten el diseño y sus notas en React, CSS y movimiento basado en física, y él itera hasta que se comporta como lo imaginaba.
3. **Afinado a mano.** El último tramo es manual: revisa el código, prueba cada estado en el navegador y ajusta valores hasta que la sensación es la correcta. "La IA acelera el trabajo; el criterio sigue siendo mío."

### Los 23 componentes (orden de la galería)
1 Button, 2 Drawer, 3 Checkbox, 4 Switch, 5 Slider, 6 Select, 7 Tabs, 8 Table, 9 Tooltip, 10 Calendar, 11 Activity, 12 Dialog, 13 Progress, 14 Toast, 15 Input, 16 Spinner, 17 Stepper, 18 Rating, 19 File Upload, 20 Animated Icons, 21 Command Palette, 22 Pagination, 23 Avatar.

Destacados:
- **Activity** — un indicador de actividad orgánico que se transforma en una superficie contextual. Sus partículas se reorganizan continuamente para comunicar las etapas de un proceso sin interrumpir el movimiento. Tres formaciones (Swarm, Hollow, Core), dos apariencias (Monochrome, Volcanic) y estados colapsado y expandido.
- **Avatar** — la incorporación más reciente, con soporte de grupos.
- **Slider, Select, Drawer, Table (filas reordenables arrastrando), Command Palette** — componentes con mucha interacción, con física y estados propios.

### Qué ofrece la página de cada componente
Cada componente tiene su página en `/projects/magma/<componente>` con un configurador interactivo (un inspector con controles de variantes, estados, tamaños, velocidades y texto), una vista previa en vivo y un fragmento de código copiable. Las tarjetas de la galería son interactivas y recorren sus estados solas mientras están visibles.

### Datos técnicos
- Hecho con React y TypeScript, con estilos en CSS Modules.
- El comportamiento accesible viene de primitivas de Base UI.
- Tokens de diseño semánticos, con temas claro y oscuro heredados de la web.
- Los componentes respetan `prefers-reduced-motion`.
- La web está disponible en inglés y español.

### No afirmar
- Magma **va a estar en GitHub**, pero todavía no lo está. No dar URL del repositorio, estrellas, descargas, paquete de npm ni licencia hasta que Álex los facilite.
- Es un proyecto de portfolio, no un producto que use una empresa.
- No inventar props, versiones ni hoja de ruta de los componentes.
