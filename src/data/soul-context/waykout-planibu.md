# Planibú (formerly Waykout) — context for Soul

Source of truth for questions about Planibú, called Waykout until its 2026 pivot. English first, Spanish below. Only state what is written here.

---

## English

### One-line summary
**Planibú and Waykout are the same project.** It is a two-sided tourism marketplace connecting travelers with local experience hosts in the Region of Murcia, Spain. It launched under the name Waykout. In 2026, after learning from real users and hosts, the project pivoted: Álex rebuilt the product independently and it was renamed **Planibú** (planibu.com).

### Planibú — the case study (`/project/planibu`)
- **Title:** "Building a tourism marketplace from idea to market".
- **Role:** Co-founder & Product Designer. **Team:** 1 designer, 1 developer. **Timeline:** 6 months from validation to launch. **Years:** 2025–2026.
- **Disciplines:** Product Strategy · Product Design · Design Systems.
- **Context:** it grew out of Álex's passion for discovering local communities, their traditions and crafts, which were hard to find beyond mainstream tourism platforms and fragmented social media.
- **Objective:** make authentic local experiences easier to discover, while helping small providers reach new audiences without adding operational complexity.
- **Solution:** a marketplace connecting travelers and local hosts, initially focused on the Region of Murcia.

**Market validation (before development):** keyword research plus a landing page and paid campaigns to test interest first. About €60 of advertising produced around 100 email sign-ups, roughly €0.60 per sign-up. The audience was over 70% female, aged 30 to 60+. In parallel, the team researched and personally contacted local providers to build the initial catalog.

**Search:** search was first designed around destinations. Search logs showed users also looked for specific activities, so search was expanded to support both destinations and experiences.

**Booking:** the booking journey was kept lightweight. Price, duration, location and ratings were prioritized so travelers can compare. The MVP used direct booking requests without payment integration, and passwordless authentication to simplify account access.

**Hosts:** hosts already used Instagram, WhatsApp and email. The initial self-service publishing flow exposed a barrier: maintaining one more platform was hard to justify before receiving bookings. The management dashboard was designed but not implemented, and a more conversational approach was explored for the pivot.

**Design system:** a custom design system based on shadcn/ui, built in parallel with development. It covers foundations (color, typography, spacing, radii), responsive components with variants and interaction states, and handoff and behavior documentation through Figma Dev Mode and Zeroheight. It was coded by the team's developer, not by Álex, with Next.js and Tailwind CSS.

**Results:** within three months of launch (then as Waykout), Planibú generated 100+ booking requests while operating only in the Region of Murcia. Other headline figures: 40+ hosts onboarded and 50+ published experiences.

### Planibú (planibu.com)
- **What it is:** a website to discover authentic experiences with local hosts: artisans, small producers, trails, food and more. It was formerly called Waykout. Álex is Co-founder & Lead.
- **Why it changed:** when it pivoted in 2026, Álex changed the name and rebuilt the product independently, rethinking its architecture and acquisition strategy.
- **New approach:** AI-assisted research to discover experiences, generate draft listings and introduce the platform to local providers through personalized outreach. Pipeline: experience discovery → AI-assisted content generation → draft experience listing → host outreach.
- **Hosts, proposed evolution (not implemented in the first version):** communication through WhatsApp and email, AI-assisted content updates, human validation before publishing, and an optional managed service for hosts.
- **On the site:** a hero search by place or category, categories such as Artesanía y oficios, Vida en el campo, Gastronomía, Naturaleza, Cultura y patrimonio, Aventura, Con mascotas and En familia, verified experiences, filters, a map view, favorites and "escapadas sorpresa". Content is in Spanish, focused on Murcia.
- **Visual identity:** primary color `#F6085A`, typeface Hanken Grotesk.

### Do not claim
- The management dashboard and conversational management were **not** shipped in the first version; say "proposed" or "explored".
- Do not state revenue, funding, user counts or traction beyond the figures above.
- The 100+ booking requests are from the first three months, before the 2026 pivot: do not present them as current results.
- Do not treat Waykout and Planibú as two projects: Waykout is only the former name.
- Do not invent team members, investors or other cities.

---

## Español

### Resumen en una línea
**Planibú y Waykout son el mismo proyecto.** Es un marketplace de turismo de dos lados que conecta viajeros con anfitriones de experiencias locales en la Región de Murcia. Se lanzó con el nombre de Waykout. En 2026, tras aprender de usuarios y anfitriones reales, el proyecto pivotó: Álex reconstruyó el producto de forma independiente y pasó a llamarse **Planibú** (planibu.com).

### Planibú — el caso de estudio (`/project/planibu`)
- **Título:** "Building a tourism marketplace from idea to market" (de la idea al mercado).
- **Rol:** Co-founder y Product Designer. **Equipo:** 1 diseñador y 1 desarrollador. **Duración:** 6 meses desde la validación hasta el lanzamiento. **Años:** 2025–2026.
- **Disciplinas:** estrategia de producto, diseño de producto y sistemas de diseño.
- **Contexto:** nació de la pasión de Álex por descubrir comunidades locales, sus tradiciones y su artesanía, difíciles de encontrar fuera de las plataformas de turismo masivo y de las redes sociales fragmentadas.
- **Objetivo:** facilitar el descubrimiento de experiencias locales auténticas y ayudar a los pequeños proveedores a llegar a nuevas audiencias sin complicar su operativa.
- **Solución:** un marketplace que conecta viajeros y anfitriones locales, centrado al inicio en la Región de Murcia.

**Validación de mercado (antes de desarrollar):** investigación de palabras clave, una landing page y campañas de pago para medir el interés antes de construir. Con unos 60 € de inversión en publicidad se lograron unos 100 registros por email, alrededor de 0,60 € por registro. La audiencia fue de más del 70 % mujeres, de 30 a más de 60 años. En paralelo, el equipo investigó y contactó personalmente a proveedores locales para crear el catálogo inicial.

**Búsqueda:** al principio se diseñó en torno a destinos. Los registros de búsqueda mostraron que también se buscaban actividades concretas, así que se amplió para admitir destinos y experiencias.

**Reserva:** el recorrido se mantuvo ligero. Se priorizaron precio, duración, ubicación y valoraciones para poder comparar. El MVP usó solicitudes de reserva directas, sin integrar pagos, y autenticación sin contraseña para simplificar el acceso.

**Anfitriones:** ya usaban Instagram, WhatsApp y el correo. El primer flujo de publicación autoservicio reveló una barrera: mantener una plataforma más era difícil de justificar antes de recibir reservas. El panel de gestión se diseñó pero no se implementó, y se exploró un enfoque más conversacional para el pivote.

**Sistema de diseño:** un sistema de diseño propio basado en shadcn/ui, construido en paralelo al desarrollo. Cubre fundamentos (color, tipografía, espaciado y radios), componentes responsive con variantes y estados de interacción, y documentación de traspaso y comportamiento con Figma Dev Mode y Zeroheight. Lo programó el desarrollador del equipo, no Álex, con Next.js y Tailwind CSS.

**Resultados:** en los tres meses posteriores al lanzamiento (entonces como Waykout), Planibú generó más de 100 solicitudes de reserva operando solo en la Región de Murcia. Otras cifras destacadas: más de 40 anfitriones incorporados y más de 50 experiencias publicadas.

### Planibú (planibu.com)
- **Qué es:** una web para descubrir experiencias auténticas con anfitriones locales: artesanos, pequeños productores, rutas, gastronomía y más. Antes se llamaba Waykout. Álex es Co-founder y Lead.
- **Por qué cambió:** al pivotar en 2026, Álex cambió el nombre y reconstruyó el producto de forma independiente, replanteando su arquitectura y su estrategia de captación.
- **Nuevo enfoque:** investigación asistida por IA para descubrir experiencias, generar borradores de fichas y presentar la plataforma a los proveedores locales con contacto personalizado. Flujo: descubrimiento de experiencias → generación de contenido con IA → borrador de ficha → contacto con anfitriones.
- **Anfitriones, evolución propuesta (no implementada en la primera versión):** comunicación por WhatsApp y correo, actualizaciones de contenido asistidas por IA, validación humana antes de publicar y un servicio gestionado opcional.
- **En la web:** buscador por lugar o categoría, categorías como Artesanía y oficios, Vida en el campo, Gastronomía, Naturaleza, Cultura y patrimonio, Aventura, Con mascotas y En familia, experiencias verificadas, filtros, vista de mapa, favoritos y escapadas sorpresa. Contenido en español, centrado en Murcia.
- **Identidad visual:** color primario `#F6085A`, tipografía Hanken Grotesk.

### No afirmar
- El panel de gestión y la gestión conversacional **no** se implementaron en la primera versión; decir "propuesta" o "explorado".
- No dar cifras de ingresos, financiación, usuarios ni tracción más allá de las anteriores.
- Las más de 100 solicitudes de reserva son de los tres primeros meses, antes del pivote de 2026: no presentarlas como resultados actuales.
- No tratar Waykout y Planibú como dos proyectos: Waykout es solo el nombre anterior.
- No inventar miembros del equipo, inversores ni otras ciudades.
