/**
 * Soul's basic mode, questions about Álex himself: the ones recruiters ask, in their many wordings.
 * Every fact comes from soul-base.json. Patterns run on text in lower case and without accents.
 */
export interface Intent { match: RegExp; es: string; en: string }

const MAIL = '[pixel@mefaltaunpixel.es](mailto:pixel@mefaltaunpixel.es)';

/** Jobs with dates and role, but nothing else documented. */
const EARLY_JOBS: Intent[] = ([
  [/erasmusu/, 'Erasmusu', 'Product Designer', 'de octubre de 2017 a abril de 2018', 'from October 2017 to April 2018'],
  [/up ?close/, 'Upclose.me', 'Product Designer', 'de febrero a septiembre de 2017', 'from February to September 2017'],
  [/droiders|streye/, 'Droiders / Streye', 'UI/UX Designer', 'de abril de 2015 a enero de 2017', 'from April 2015 to January 2017'],
  [/placeband/, 'Placeband', 'UI/UX Designer', 'de abril de 2014 a marzo de 2015', 'from April 2014 to March 2015'],
  [/pc ?componentes/, 'PcComponentes', 'Web Designer', 'de septiembre de 2013 a abril de 2014', 'from September 2013 to April 2014'],
  [/pangea/, 'Pangea e-Solutions', 'Graphic & Web Designer', 'de noviembre de 2007 a noviembre de 2010', 'from November 2007 to November 2010'],
] as const).map(([match, company, role, es, en]) => ({
  match,
  es: `Álex estuvo en **${company}** como ${role}, ${es}. De esa etapa no tengo más detalles: si te interesa, pregúntaselo a él en ${MAIL}.`,
  en: `Álex was at **${company}** as ${role}, ${en}. I have no more details about that time: if it matters to you, ask him at ${MAIL}.`,
}));

export const ABOUT_INTENTS: Intent[] = [
  // ── Soul ──
  {
    match: /(que|como) (puedes|sabes) (hacer|ayudar|contar|responder)|en que (me )?(puedes|ayudas)|que (te )?puedo preguntar|what can (you|i) (do|ask|help|tell)|how can you help/,
    es: 'Puedo contarte la experiencia de Álex, sus proyectos (Planibú, Magma, Cella…), cómo trabaja, qué herramientas usa, qué busca ahora y cómo contactar con él. También te hablo de Bronx, que es más interesante que yo.',
    en: 'I can tell you about Álex’s experience, his projects (Planibú, Magma, Cella…), how he works, the tools he uses, what he is looking for and how to reach him. I also do Bronx, who is more interesting than me.',
  },
  {
    match: /eres (una? )?(ia|ai|robot|bot|chatbot|persona|human|real)|are you (an? )?(ai|robot|bot|human|real|chatbot)/,
    es: 'Sí, soy una IA: Soul, el asistente de la web de Álex. Hablo de él, pero no soy él.',
    en: 'Yes, I’m an AI: Soul, the assistant on Álex’s website. I talk about him, but I’m not him.',
  },
  {
    match: /(como|quien|con que).*(hecha|hecho|hizo|creado|creada|construid|programad|desarrollad).*\b(web|pagina|portfolio|sitio)\b|\b(esta|la) web\b.*(hech|hizo|tecnolog|stack)|(how|who|what).*(built|made|build|stack|tech).*\b(site|website|portfolio|page)\b/,
    es: 'Esta web la ha diseñado y desarrollado Álex con ayuda de la IA. Está hecha en React y usa componentes de [Magma](/es/projects/magma/), su propio sistema de diseño. Y a mí me tiene de asistente.',
    en: 'Álex designed and developed this website himself, with help from AI. It is built in React and uses components from [Magma](/projects/magma/), his own design system. And he has me as the assistant.',
  },

  {
    match: /\b(web|pagina|portfolio)\b.*(mola|gusta|encanta|bonit|chul|guap|preciosa)|(nice|love|great|cool|beautiful).*\b(site|website|portfolio)\b/,
    es: 'Se lo diré a Álex. Se pondrá contento, y luego se irá a mover algo un píxel.',
    en: 'I’ll tell Álex. He’ll be happy, and then go and move something by one pixel.',
  },

  // ── Why him ──
  {
    match: /punt(o|os) fuerte|fortaleza|virtud|cualidad|(que|en que) (le )?(hace|es).*(diferente|especial|mejor|bueno)|destaca(?!d)|que (aporta|ofrece|puede aportar)|por que (deberia|debo|tendria|habria|fichar|contratar|elegir)|razones|motivos para|(merece|vale) la pena|\bes (muy )?(buen[oa]?|crack)\b(?!.*\btio\b)|(lo|le) recomiendas|strength|good at|why (should|would) (i|we)|why hire|reasons|stand ?s? out|makes him (different|special|unique)|what (can|does|would) (he|alex) (bring|offer)|is (he|alex) (any )?good/,
    es: `Tres razones, con hechos:

- **Sistemas de diseño:** ha construido 4 desde cero, dos de ellos multimarca, en DisplayNote y en Cella.
- **Puente con desarrollo:** entiende el código, involucra a ingeniería desde el principio y ha formado a equipos de producto y de desarrollo.
- **Producto de principio a fin:** cofundó [Planibú](/es/project/planibu/), que validó la demanda con unos 60 € de publicidad, se lanzó en unos seis meses y generó más de 100 solicitudes de reserva en los tres siguientes.`,
    en: `Three reasons, with facts:

- **Design systems:** he has built 4 from scratch, two of them multibrand, at DisplayNote and Cella.
- **A bridge to development:** he understands code, involves engineering from the start and has trained product and development teams.
- **Product, end to end:** he co-founded [Planibú](/project/planibu/), which tested demand with about €60 of ads, launched in around six months and generated 100+ booking requests in the next three.`,
  },
  {
    match: /debilidad|punt(o|os) debil|defecto|(que|en que) (le )?(cuesta|falla)|(cosas|areas|aspectos|que) (a|puede|deberia|de) mejora|weakness|shortcoming|flaws?\b|bad at|areas? (to|for|of) improve/,
    es: 'Dos, sin adornos. Su inglés es un B1, camino del B2: se maneja, pero no es bilingüe. Y le cuesta dar algo por terminado: siempre ve un píxel más que mover. Para el resto, mejor una entrevista.',
    en: 'Two, plainly. His English is B1, working towards B2: he gets by, but he isn’t bilingual. And he finds it hard to call something finished: there is always one more pixel to move. For the rest, better an interview.',
  },
  {
    match: /(por que|motivo|razon|why).*(se fue|se va|dejo|deja|salio|sale|abandon|cambi(o|a) de (trabajo|empresa)|leave|left|leaving|quit)|\bwhy did he leave|(despid|echaron|despedido|laid off|fired)/,
    es: `Los motivos de sus cambios de trabajo no los tengo documentados: mejor que te los cuente él en ${MAIL}. Lo que sí sé es que está abierto a ofertas y {{availability}}.`,
    en: `The reasons behind his job changes are not documented: better to hear them from him at ${MAIL}. What I do know is that he is open to offers and {{availability}}.`,
  },

  // ── Personality and the way he works ──
  {
    match: /\bes (buen tio|majo|simpatico)|trabaja(r|ndo)? (en|con( un)?) equipo|como es (trabajar|alex|el|de caracter)\b|(que tal|como) es\b.*(trabaj|companer|equipo|persona)|personalidad|caracter|forma de ser|team ?(player|work)|personality|what is (he|alex) like|what'?s (he|alex) like|like to work with|work(s|ing)? (well )?(with|in) (a |others|teams?)/,
    es: 'Álex es cercano, pragmático y curioso: va al grano, escucha y tiene un humor algo sarcástico. En un equipo hace de pegamento entre diseño y desarrollo, no se casa con ninguna herramienta y busca que todos trabajen más rápido y con menos fricción.',
    en: 'Álex is approachable, pragmatic and curious: he gets to the point, listens and has a slightly dry sense of humour. In a team he is the glue between design and development, isn’t married to any tool and looks for ways to work faster with less friction.',
  },
  {
    match: /(entrevista|investiga|research|test|habla|usabilidad|interview|usability).*(usuari|users?|cliente|customer|ux\b)|(usuari|\buser|\bux\b).*(entrevista|investiga|research|test|interview)/,
    es: `Sí, la investigación con usuarios es parte de su trabajo:

- **Cella:** se {{ha enfocado|enfocó}} en UX Research para herramientas de planificación quirúrgica.
- **Planibú:** probó la demanda antes de construir y rediseñó el buscador a partir de lo que la gente buscaba de verdad.

Qué técnicas usa en cada caso no lo tengo detallado: eso, mejor en ${MAIL}.`,
    en: `Yes, user research is part of his work:

- **Cella:** he {{has focused|focused}} on UX Research for surgical planning tools.
- **Planibú:** he tested demand before building and reshaped search around what people really looked for.

The exact techniques are not documented: ask him at ${MAIL}.`,
  },
  {
    match: /(como|how).*(mide|medir|valida|validar|measure|validate|evaluat).*|\bkpis?\b|metricas? (usa|de exito)|success metrics/,
    es: 'No tengo documentado un método general, pero sí un buen ejemplo. En [Planibú](/es/project/planibu/) midió la demanda con una landing y unos 60 € de publicidad (unos 100 registros), después contó solicitudes de reserva reales y usó los registros de búsqueda para rediseñar el buscador.',
    en: 'A general method is not documented, but there is a good example. At [Planibú](/project/planibu/) he measured demand with a landing page and about €60 of ads (around 100 sign-ups), then counted real booking requests and used search logs to redesign search.',
  },
  {
    match: /como (trabaja|curra|disena|aborda|se organiza)\b|(manera|forma|metodo|metodologia|estilo) de (trabaj|disen)|how does (he|alex) (work|design|approach)|(his|working) (way of working|method|approach|style)/,
    es: 'Álex parte de la investigación: primero entiende a los usuarios y el problema, y luego piensa en sistemas y no en pantallas sueltas. Involucra a desarrollo desde el principio para valorar juntos límites, esfuerzo y alternativas, y deja documentados los flujos y los componentes. La IA le acompaña a diario, desde la investigación hasta el código.',
    en: 'Álex starts from research: first the users and the problem, then systems rather than loose screens. He involves development from the start to weigh limits, effort and alternatives together, and documents flows and components. AI is with him every day, from research to code.',
  },
  {
    match: /(sabe|usa|conoce|maneja|domina|experiencia (en|con)|knows?|use|uses|experience (in|with)).*(react|vue|angular|javascript|typescript|html|\bcss\b|front ?end|codigo)\b|does he know (how to code|code)/,
    es: 'Es diseñador, no desarrollador, pero entiende el código: conoce HTML, CSS y JavaScript, entre sus herramientas está Vue, y construye en React apoyándose mucho en la IA. Así ha hecho esta web y los 23 componentes de [Magma](/es/projects/magma/).',
    en: 'He is a designer, not a developer, but he understands code: he knows HTML, CSS and JavaScript, Vue is among his tools, and he builds in React with a lot of help from AI. That is how he made this website and the 23 components of [Magma](/projects/magma/).',
  },
  {
    match: /accesib|accessib|\ba11y\b|\bwcag\b/,
    es: `Busca que sus productos sean accesibles, y el mejor ejemplo es [Magma](/es/projects/magma/): sus componentes se apoyan en primitivas accesibles de Base UI y respetan la preferencia de movimiento reducido. No tengo documentadas certificaciones ni auditorías de accesibilidad.`,
    en: `He aims for accessible products, and the best example is [Magma](/projects/magma/): its components rely on accessible Base UI primitives and respect the reduced-motion preference. No accessibility certifications or audits are documented.`,
  },
  {
    match: /(gestiona|dirig|coordina|lleva)\w* (a )?(gente|personas|equipos?|un equipo)|gente a (su )?cargo|(manage|led|lead|run)[ds]? (a |any |other )?(people|others|designers|teams?)|people manage|direct reports/,
    es: 'Ha formado a los equipos con los que ha trabajado, de producto (4 personas) y de desarrollo (de 6 a 16), y ha sido mentor de equipos de desarrollo para que incorporaran sistemas de diseño. Si además fue su responsable directo no lo tengo documentado.',
    en: 'He has trained the teams he worked with, product (4 people) and development (6 to 16), and mentored development teams so they could adopt design systems. Whether he was also their direct manager is not documented.',
  },

  // ── Career ──
  ...EARLY_JOBS,
  {
    match: /(cuanto (tiempo|estuvo|lleva)|cuantos anos|cuando|how long|when|how many years).*displaynote|displaynote.*(cuanto|how long)/,
    es: 'Más de cinco años: de febrero de 2020 a mayo de 2025, como Senior Product Designer.',
    en: 'Over five years: from February 2020 to May 2025, as Senior Product Designer.',
  },
  {
    match: /(cuanto (tiempo|estuvo|lleva)|cuando|how long|when).*cella|cella.*(cuanto|how long)/,
    es: '{{Está en Cella desde julio de 2025|Estuvo en Cella de julio de 2025 a enero de 2027}}, como Lead Product Designer.',
    en: '{{He has been at Cella since July 2025|He was at Cella from July 2025 to January 2027}}, as Lead Product Designer.',
  },
  {
    match: /\b(ver|acceso|acceder|contrasena|password|clave|see|access|view|caso|case).*cella|cella.*(caso|case|acceso|access|contrasena|password|nda|privad|private)/,
    es: 'El caso de Cella es privado. Puedes pedir acceso desde [Proyectos](/es/projects/), en "Solicitar acceso". Lo que sí puedo contarte: UX Research para herramientas de planificación quirúrgica 3D y un sistema de diseño multimarca, hecho desde cero, que comparten 3 productos.',
    en: 'The Cella case study is private. You can ask for access from [Projects](/projects/), under "Request access". What I can tell you: UX Research for 3D surgical planning tools, and a multibrand design system built from scratch and shared by 3 products.',
  },
  {
    match: /staymyway|stay my way|operto|hotel|hosteler|hospitality|alojamiento/,
    es: 'En **StaymyWay / Operto** (septiembre de 2018 - febrero de 2020), Álex fue Senior Product Designer. Diseñó experiencias digitales para hoteles y sus huéspedes, sobre todo sistemas de reserva y gestión hotelera.',
    en: 'At **StaymyWay / Operto** (September 2018 - February 2020), Álex was Senior Product Designer. He designed digital experiences for hotels and their guests, mainly booking systems and hotel management.',
  },
  {
    match: /\bsalud\b|sanita|sanidad|medic(o|a|al|ina)\b|hospital|quirurg|cirug|health|medical|surg|medtech/,
    es: 'Sí, en **Cella Medical Solutions**: UX Research para herramientas de planificación quirúrgica 3D y un sistema de diseño multimarca, construido desde cero, que comparten 3 productos. El caso es privado, pero puedes pedir acceso en [Proyectos](/es/projects/).',
    en: 'Yes, at **Cella Medical Solutions**: UX Research for 3D surgical planning tools, and a multibrand design system built from scratch and shared by 3 products. The case study is private, but you can request access in [Projects](/projects/).',
  },
  {
    match: /^(?!.*(planibu|waykout)).*(turis|tourism|travel (sector|industry|product)|marketplace)/,
    es: 'Sí, por dos lados: cofundó [Planibú](/es/project/planibu/), un marketplace que conecta viajeros con anfitriones locales, y en **StaymyWay / Operto** diseñó sistemas de reserva y gestión para hoteles.',
    en: 'Yes, on two fronts: he co-founded [Planibú](/project/planibu/), a marketplace connecting travelers with local hosts, and at **StaymyWay / Operto** he designed booking and management systems for hotels.',
  },
  {
    match: /\bb2b\b|\bsaas\b|software (profesional|empresarial)|enterprise/,
    es: 'Buena parte de su carrera son herramientas profesionales: planificación quirúrgica en **Cella**, software colaborativo en **DisplayNote** y gestión hotelera en **StaymyWay / Operto**.',
    en: 'Much of his career is professional tools: surgical planning at **Cella**, collaborative software at **DisplayNote** and hotel management at **StaymyWay / Operto**.',
  },
  {
    match: /startups?|emprend|entrepreneur|desde cero.*(producto|empresa)|founded|fundado/,
    es: 'Sabe lo que es empezar de cero: cofundó [Planibú](/es/project/planibu/) con un equipo de dos personas, validó la demanda antes de construir y lo lanzó en unos seis meses. En 2026 lo pivotó y lo reconstruyó de forma independiente.',
    en: 'He knows what starting from zero means: he co-founded [Planibú](/project/planibu/) with a team of two, tested demand before building and launched in about six months. In 2026 he pivoted and rebuilt it independently.',
  },
  {
    match: /\bsector(es)?\b|industrias?\b|industr(y|ies)|fintech|banca\b|banco|bank|seguros|insurance|gaming|videojuego|automocion|automotive|crypto|e-?commerce|retail/,
    es: `Los sectores que tengo documentados son salud (Cella), turismo (Planibú), hoteles (StaymyWay / Operto) y software colaborativo (DisplayNote). También fue Web Designer en PcComponentes. Si buscas otro en concreto, pregúntale en ${MAIL}.`,
    en: `The industries I have documented are health (Cella), tourism (Planibú), hotels (StaymyWay / Operto) and collaborative software (DisplayNote). He was also a Web Designer at PcComponentes. For a different one, ask him at ${MAIL}.`,
  },
  {
    match: /internacional|extranjero|otros paises|multicultural|international|abroad|global teams?|distributed/,
    es: 'Trabaja en remoto con equipos de cualquier parte del mundo. Es nativo en español y tiene un nivel B1 de inglés, camino del B2.',
    en: 'He works remotely with teams anywhere in the world. He is a native Spanish speaker with a B1 level of English, working towards B2.',
  },
  {
    match: /(ultimo|actual|anterior) (trabajo|puesto|empleo|curro)|(esta|sigue) trabajando|trabaja (ahora|actualmente)|(tiene|esta en) (trabajo|activo) (ahora|actualmente)|preaviso|(last|current|latest|previous) (job|role|position|company)|notice period|is he (still )?(working|employed)/,
    es: '{{Ahora es Lead Product Designer en **Cella Medical Solutions**, desde julio de 2025|Su último puesto ha sido Lead Product Designer en **Cella Medical Solutions**, de julio de 2025 a enero de 2027}}. Además es Co-founder & Lead de Planibú. Está abierto a ofertas y {{availability}}.',
    en: '{{He is currently Lead Product Designer at **Cella Medical Solutions**, since July 2025|His latest job was Lead Product Designer at **Cella Medical Solutions**, from July 2025 to January 2027}}. He is also Co-founder & Lead at Planibú. He is open to offers and {{availability}}.',
  },
  {
    match: /cuando (empezo|comenzo)|(empezo|comenzo) (a|en|como)|cuanto (tiempo )?lleva (disen|trabaj|en)|when did (he|alex) (start|begin)|(started|began) (designing|his career)/,
    es: 'Empezó en 2007, en diseño gráfico y web, y lleva más de 15 años de experiencia. Desde 2014 se dedica a UI/UX y producto, y desde 2018 ha sido Senior y Lead Product Designer.',
    en: 'He started in 2007, in graphic and web design, and has 15+ years of experience. Since 2014 he has worked in UI/UX and product, and since 2018 he has been a Senior and Lead Product Designer.',
  },
  {
    match: /^(su )?(trabajos?|empleos?|work|jobs?)\??$|(que|cual|cuanta|toda) (es )?(su |la )?experiencia( laboral| profesional| tiene| de alex)*\??$|resume (su|la) (experiencia|carrera|trayectoria)|(what'?s?|what is|tell me about|describe) (his|alex'?s?) (work |professional )?(experience|background|career)/,
    es: 'Álex lleva más de 15 años diseñando productos digitales. Lo más reciente:\n\n- **Cella Medical Solutions** ({{desde 2025|2025-2027}}): Lead Product Designer.\n- **Planibú** (desde 2026): Co-founder & Lead.\n- **DisplayNote** (2020-2025): Senior Product Designer.\n- **StaymyWay / Operto** (2018-2020): Senior Product Designer.\n\nAntes pasó por Erasmusu, Upclose.me, Droiders, Placeband, PcComponentes y Pangea. Está todo en su [CV](/cv-alex-salmeron.pdf).',
    en: 'Álex has spent 15+ years designing digital products. Most recently:\n\n- **Cella Medical Solutions** ({{since 2025|2025-2027}}): Lead Product Designer.\n- **Planibú** (since 2026): Co-founder & Lead.\n- **DisplayNote** (2020-2025): Senior Product Designer.\n- **StaymyWay / Operto** (2018-2020): Senior Product Designer.\n\nBefore that: Erasmusu, Upclose.me, Droiders, Placeband, PcComponentes and Pangea. It is all in his [resume](/cv-alex-salmeron.pdf).',
  },
  {
    match: /senior o lead|lead o senior|(que|cual es su) (nivel|seniority|cargo)\b(?!.*(ingles|english))|es (senior|lead|junior)|seniority|(is he|senior) (a )?(senior|lead|junior|or lead)/,
    es: 'Es Senior Product Designer, con más de 15 años de experiencia, y su puesto en Cella {{es|ha sido}} Lead Product Designer.',
    en: 'He is a Senior Product Designer with 15+ years of experience, and his role at Cella {{is|was}} Lead Product Designer.',
  },
  {
    match: /(que|cual|tipo de) (puesto|rol|cargo|trabajo|posicion)s?.*(busca|quiere|interesa)|what (role|job|position|kind of (role|job|position)).*(looking|want|interest)/,
    es: 'Álex es Senior Product Designer, especializado en producto y sistemas de diseño. Le encajan tanto el contrato como el trabajo freelance, en remoto, en híbrido o presencial, en empresas que quieran construir sobre una buena base y probar nuevas formas de trabajar. {{Está disponible a partir del 7 de enero de 2027|Tiene disponibilidad inmediata}}.',
    en: 'Álex is a Senior Product Designer specialised in product and design systems. Both employment and freelance work suit him, remote, hybrid or on-site, at companies that want to build on a solid foundation and try new ways of working. {{He is available from January 7, 2027|He is available immediately}}.',
  },
  {
    match: /muda(r|ria|rse)|trasladar|reubic|cambiar(ia|se)? de (ciudad|pais)|vivir en otr|relocat|move to|puede viajar|viajar por trabajo|travel for work|can (he|alex) travel|willing to (travel|move)/,
    es: 'En principio no se plantea mudarse. Lo que sí: puede viajar, y está abierto a trabajar en remoto, en híbrido o presencial. Para el híbrido le da igual la ciudad.',
    en: 'In principle he is not planning to relocate. He can travel, though, and is open to remote, hybrid or on-site work. For hybrid, any city works.',
  },
  {
    match: /salarial|economicas|pretension|compensation|pay expect|how much (does|would) he (charge|cost|want)/,
    es: `Del dinero, mejor hablarlo directamente con Álex: por [LinkedIn](https://www.linkedin.com/in/alexsalmeron/) o en ${MAIL}.`,
    en: `Money is best discussed with Álex directly: on [LinkedIn](https://www.linkedin.com/in/alexsalmeron/) or at ${MAIL}.`,
  },
  {
    match: /contract (work|role|position)|contractor|part ?time|media jornada|jornada (completa|parcial)|full ?time|indefinido/,
    es: `A Álex le encajan tanto el contrato como el trabajo freelance, y {{availability}}. El tipo de jornada no lo tengo documentado: coméntaselo en ${MAIL}.`,
    en: `Both employment and freelance or contract work suit Álex, and he {{availability}}. Working hours are not documented: ask him at ${MAIL}.`,
  },
  {
    match: /tiene (una |alguna )?(carrera|titulo|master|grado)|titulacion|certifica|universi|\bdegree\b|\bgraduate|college|qualification|diploma/,
    es: 'Álex es principalmente autodidacta. Ha completado su formación con workshops en **Neoland**, **Instituto Tramontana**, **Figma Camp** y **DesignOps Latam**. No tengo documentada una carrera universitaria ni certificaciones.',
    en: 'Álex is mainly self-taught. He has added workshops at **Neoland**, **Instituto Tramontana**, **Figma Camp** and **DesignOps Latam**. No university degree or certifications are documented.',
  },

  // ── Projects ──
  {
    match: /cambi(o|aron|ado|ar) (de|el) nombre|(antes|former|old) (se llamaba|name)|renam|change(d)? (its|the) name/,
    es: 'Planibú se lanzó como **Waykout**. Al pivotar en 2026, Álex reconstruyó el producto de forma independiente, replanteó su arquitectura y cómo llega a los anfitriones, y le cambió el nombre. Es el mismo proyecto. [Caso de estudio](/es/project/planibu/).',
    en: 'Planibú launched as **Waykout**. When it pivoted in 2026, Álex rebuilt the product independently, rethought its architecture and how it reaches hosts, and changed the name. It is the same project. [Case study](/project/planibu/).',
  },
  {
    match: /dribbble/,
    es: 'Sí: su [Dribbble](https://dribbble.com/mefaltaunpixel) está abierto, y en esta web hay [una selección de sus shots](/es/project/dribbble/).',
    en: 'Yes: his [Dribbble](https://dribbble.com/mefaltaunpixel) is public, and this site has [a selection of his shots](/project/dribbble/).',
  },
  {
    match: /(ensena|muestra|ensename|muestrame)(me)?\b.*(algo|suyo|trabajo|proyecto|ejemplo)|(que|algo) (puedo|para) ver|show me (something|some|an example|what)|(any|some) (examples?|samples?)|ejemplos? de (su )?trabajo/,
    es: 'Empieza por [Planibú](/es/project/planibu/), un producto llevado de la idea al lanzamiento, y sigue con [Magma](/es/projects/magma/), 23 componentes que se pueden tocar. El resto está en [Proyectos](/es/projects/).',
    en: 'Start with [Planibú](/project/planibu/), a product taken from idea to launch, and then [Magma](/projects/magma/), 23 components you can play with. The rest is in [Projects](/projects/).',
  },

  // ── Personal ──
  {
    match: /(cuantos anos|edad|how old).*(bronx|perr|dog)|(bronx|perr[oa]|dog).*(edad|\banos\b|old|age)/,
    es: '[img:/bronx.jpg]Su edad exacta no la tengo, pero Bronx lleva más de 16 años al lado de Álex. Un veterano.',
    en: '[img:/bronx.jpg]I don’t have his exact age, but Bronx has been by Álex’s side for over 16 years. A veteran.',
  },
  {
    match: /\bhij[oa]s?\b|casad[oa]|familia\b|\bnovi[oa]\b|\bkids\b|children|married|\bwife\b|husband|girlfriend|boyfriend|\bfamily\b/,
    es: 'De su vida personal y familiar no hablo. De Bronx sí, si quieres.',
    en: 'I don’t talk about his personal or family life. I can talk about Bronx, if you like.',
  },
  {
    match: /\blibros?\b|\blee\b|lectura|biblioteca|\bbooks?\b|\bread(s|ing)?\b/,
    es: 'En su biblioteca de diseño están **La psicología de los objetos cotidianos**, de Don Norman, **El método Lean Startup**, de Eric Ries, **Manual de DesignOps**, de Irene Beitia, y **Diseño desde Marte**, de Cris Busquets, entre otros. La lista completa está en [Sobre mí](/es/about/).',
    en: 'His design library includes **The Design of Everyday Things** by Don Norman, **The Lean Startup** by Eric Ries, **Manual de DesignOps** by Irene Beitia and **Diseño desde Marte** by Cris Busquets, among others. The full list is in [About](/about/).',
  },
  {
    match: /(cuenta|dime|hablame|sabes|saber)\w*( algo)?( mas)? (de|sobre) (el|alex)\b|(haz|dame|hazme)\w* un resumen( de (el|alex|su perfil))?\??$|resumen de (alex|su perfil)|(tell me|know) (more )?about (him|alex)\b|summar(y|ize|ise) (him|alex|his profile)/,
    es: 'Álex Salmerón es Senior Product Designer, con más de 15 años de experiencia, especializado en producto y sistemas de diseño. {{Es Lead Product Designer en Cella Medical Solutions|Su último puesto ha sido Lead Product Designer en Cella Medical Solutions}}, cofundó [Planibú](/es/project/planibu/) y ha creado [Magma](/es/projects/magma/), un sistema de diseño de motion. Vive en Murcia, trabaja en remoto y {{availability}}.',
    en: 'Álex Salmerón is a Senior Product Designer with 15+ years of experience, specialised in product and design systems. {{He is Lead Product Designer at Cella Medical Solutions|His latest job was Lead Product Designer at Cella Medical Solutions}}, he co-founded [Planibú](/project/planibu/) and created [Magma](/projects/magma/), a motion design system. He lives in Murcia, works remotely and {{availability}}.',
  },
];

// ── Follow-ups ──

const SUBJECTS: [RegExp, string][] = [
  [/magma/, 'magma'],
  [/planibu|waykout/, 'planibu'],
  [/cella/, 'cella'],
  [/displaynote/, 'displaynote'],
  [/gaztelugatxe/, 'gaztelugatxe'],
  [/incendios|animal|wildfire/, 'incendios'],
  [/bronx/, 'bronx'],
];
const subjectIn = (text: string) => SUBJECTS.find(([match]) => match.test(text))?.[1];

/** "¿y cuánto duró?", "¿quién lo programó?", "and the results?": they only make sense with what came before. */
const POINTS_BACK = /^(y|e|and|pero|but)\b|\b(eso|esto|este|ese|esta|esa|alli|ahi|lo (hizo|hicieron|programo|creo|diseno|lanzo|construyo)|duro|tardo|tardaron|this|that|it|there|them)\b/;
const NAMES_THIS = /\b(eso|esto|ese|este|alli|ahi|this|that|it|there)\b/;

/** The project a question is about without naming it: the last one in the conversation or, for "this", the page being read. */
export const impliedSubject = (question: string, earlier: string[], page = ''): string | null => {
  if (subjectIn(question) || !POINTS_BACK.test(question)) return null;
  for (const text of earlier) {
    const subject = subjectIn(text);
    if (subject) return subject;
  }
  return (NAMES_THIS.test(question) && subjectIn(page.replace('animal-rescue', 'incendios'))) || null;
};

// ── Typos ──

const VOCABULARY = `experiencia trabajo trabaja trabajar proyecto proyectos diseno disenador design designer system systems sistema sistemas
herramientas contacto contactar disponible disponibilidad freelance remoto hibrido salario sueldo ingles english idiomas curriculum
portfolio figma magma planibu waykout cella displaynote gaztelugatxe incendios plugins recursos componentes desarrolladores developers
programar investigacion usuarios resultados fortalezas debilidades empresa empresas equipo equipos liderado mentor estudios formacion
experience available availability salary remote hybrid strengths weaknesses projects process proceso research skills habilidades bronx
libros musica aficiones hobbies quiere donde cuando accesibilidad accessibility tokens storybook linkedin contratar contratarlo`.split(/\s+/);
const KNOWN = new Set(VOCABULARY);

/** Edits between two words, counting two swapped letters as one. */
const distance = (a: string, b: string): number => {
  const rows = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) rows[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
    }
  }
  return rows[a.length][b.length];
};

/** "expereincia en desing systems" → "experiencia en design systems". Only for questions nothing matched as written. */
export const fixTypos = (text: string): string =>
  text.replace(/[a-z]{5,}/g, (word) => {
    if (KNOWN.has(word)) return word;
    const limit = word.length >= 9 ? 2 : 1;
    return VOCABULARY.find((known) => Math.abs(known.length - word.length) <= limit && distance(word, known) <= limit) ?? word;
  });
