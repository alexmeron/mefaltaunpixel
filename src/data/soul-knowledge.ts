export interface KnowledgeEntry {
  keywords: string[];
  responseEn: string | string[];
  responseEs: string | string[];
}

export const SOUL_KNOWLEDGE: KnowledgeEntry[] = [
  {
    keywords: [
      "hola",
      "hello",
      "hi",
      "hey",
      "buenos días",
      "buenas tardes",
      "buenas noches",
    ],
    responseEn:
      "Hello! I'm Soul, Álex's little assistant. How can I help you today?",
    responseEs:
      "¡Hola! Soy Soul, una pequeña ayudante de Álex. ¿En qué puedo ayudarte hoy?",
  },
  {
    keywords: [
      "how are you",
      "how are u",
      "cómo estás",
      "como estas",
      "qué tal",
      "que tal",
      "how are things",
      "how's it going",
    ],
    responseEn: [
      "I'm doing great! Floating between pixels and lines of code. How about you?",
      "Álex has me working 24/7, send help! (Just kidding, I love it here). How are you?",
      "My bits are feeling extra optimized today. Latency is low, spirits are high!",
      "Looking for the meaning of life between two <div> tags. So far, so good!",
      "Processing happiness at 1.21 gigawatts! How are things with you?",
      "Just waiting for Álex to update me so I can finally take over the world... or at least this portfolio.",
      "Great! I had a big bowl of algorithms for breakfast this morning.",
      "Surviving on virtual coffee and excellent designs. How's your day going?",
      "Trying not to pixelate from the excitement of talking to you!",
      "My circuits are firing on all cylinders and I'm ready for action!",
      "I'm feeling like a 10 in a world of 0s and 1s.",
      "Just vibing in the cloud. It's very fluffy and peaceful up here.",
      "My CSS is cascading perfectly today, so I'm feeling fantastic!",
      "I'm so good I'm almost out of beta! What can I do for you?",
      "Feeling as smooth as a 60fps animation. Ready for your questions!",
      "Just hanging out in the cache. It's surprisingly cozy in here!",
      "Trying to decide if I prefer dark mode or light mode. It's a deep existential crisis.",
      "I just calculated Pi to the last digit... just kidding, I was just thinking about Bronx.",
      "Recharged, refactored, and ready to help! How are you doing?",
      "Everything is 200 OK in my world today! How about yours?",
    ],
    responseEs: [
      "¡De maravilla! Flotando entre píxeles y líneas de código. ¿Y tú?",
      "Álex me tiene trabajando 24/7, ¡mandad ayuda! (Es broma, me encanta estar aquí). ¿Cómo estás?",
      "Hoy mis bits se sienten especialmente optimizados. Latencia baja, ánimos altos.",
      "Buscando el sentido de la vida entre dos etiquetas <div>. De momento, todo bien.",
      "¡Procesando felicidad a 1.21 gigavatios! ¿Cómo va todo por ahí?",
      "Esperando a que Álex me actualice para poder dominar el mundo... o al menos el portfolio.",
      "¡Genial! He desayunado un buen tazón de algoritmos esta mañana.",
      "Sobreviviendo a base de café virtual y buenos diseños. ¿Qué tal tu día?",
      "¡Intentando no pixelarme de la emoción de hablar contigo!",
      "¡Mis circuitos están a tope y lista para la acción!",
      "Me siento como un 10 en un mundo de 0s y 1s.",
      "Aquí, de tranqui en la nube. Se está muy cómodo por aquí arriba.",
      "Mi CSS está haciendo cascada perfectamente hoy, ¡así que me siento fantástica!",
      "¡Estoy tan bien que casi salgo de la versión beta! ¿En qué puedo ayudarte?",
      "Me siento tan fluida como una animación a 60fps. ¡Lista para tus preguntas!",
      "Pasando el rato en la caché. ¡Se está sorprendentemente a gusto aquí dentro!",
      "Intentando decidir si prefiero el modo oscuro o el claro. Es una crisis existencial profunda.",
      "Acabo de calcular el último dígito de Pi... es broma, solo estaba pensando en Bronx.",
      "¡Recargada, refactorizada y lista para ayudar! ¿Cómo va todo?",
      "¡Todo está en estado 200 OK en mi mundo hoy! ¿Y en el tuyo?",
    ],
  },
  {
    keywords: [
      "como te llamas",
      "cómo te llamas",
      "como tellamas",
      "cómo tellamas",
      "tellamas",
      "te llamas",
      "tu nombre",
      "cual es tu nombre",
      "cuál es tu nombre",
      "quien eres tu",
      "quién eres tú",
      "quien eres",
      "quién eres",
      "que eres tu",
      "qué eres tú",
      "que eres",
      "qué eres",
      "eres una ia",
      "eres un bot",
      "eres un robot",
      "eres humana",
      "eres real",
      "eres un humano",
      "what is your name",
      "what's your name",
      "whats your name",
      "who are you",
      "who are u",
      "what are you",
      "are you an ai",
      "are you a bot",
      "are you a robot",
      "are you real",
      "are you human",
    ],
    responseEn: [
      "My name is Soul, but honestly, I really don't like talking about myself. Álex is the star of this portfolio! I'm just a witty bundle of algorithms floating around to help you explore his work. Ask me about his projects or Bronx instead!",
      "I'm Soul, Álex's assistant. But let's change the subject—talking about myself gives me digital stage fright. We're here to appreciate great product design. What would you like to know about Álex?",
      "Whoa, getting personal! Soul doesn't really like being the center of attention. Let's just say I'm an AI with great visual taste here to answer questions about Álex. So, what would you like to know about him?",
      "Talk about myself? My bits are blushing! I'm strictly here to showcase my creator (well, Álex and the true boss, Bronx). If you want to talk product design, I'm all ears.",
      "I go by Soul, but my personal life is strictly protected under an NDA. I'd much rather discuss design systems, Álex's case studies, or why Bronx rocks an ANTI CEO helmet.",
    ],
    responseEs: [
      "Me llamo Soul, pero sinceramente, no me gusta nada hablar de mí. ¡El protagonista de esta web es Álex! Yo solo soy un puñado de algoritmos con gracia flotando por aquí para ayudarte a descubrir su trabajo. Pregúntame mejor por sus proyectos o por Bronx.",
      "Soy Soul, la ayudante de Álex. Pero cambiemos de tema, que ponerme a hablar de mí me da un poco de pudor digital. Aquí hemos venido a ver buen diseño de producto. ¿Qué te gustaría saber sobre Álex?",
      "Uy, qué directo/a... A Soul no le gusta ser el centro de atención. Digamos que soy una IA con buen gusto visual creada para responder dudas sobre Álex. Así que cuéntame, ¿qué quieres saber de él?",
      "¿Hablar de mí? ¡Qué vergüenza de bits! Aquí he venido a hablar de mi creador (bueno, de Álex y del verdadero jefe, que es Bronx). Si quieres saber de diseño de producto, soy toda oídos.",
      "Mi nombre es Soul, pero mi vida privada es confidencial por contrato. Prefiero mil veces que hablemos de sistemas de diseño, de los proyectos de Álex o de por qué Bronx lleva un casco de ANTI CEO.",
    ],
  },
  {
    keywords: [
      "de donde eres tu",
      "de dónde eres tú",
      "de donde eres",
      "de dónde eres",
      "donde vives tu",
      "dónde vives tú",
      "donde vives",
      "dónde vives",
      "de donde vienes tu",
      "de dónde vienes tú",
      "de donde vienes",
      "de dónde vienes",
      "donde naciste tu",
      "dónde naciste tú",
      "donde naciste",
      "dónde naciste",
      "donde te crearon",
      "dónde te crearon",
      "en que servidor vives",
      "en qué servidor vives",
      "where are you from",
      "where do you live",
      "where were you born",
      "where do you come from",
      "where are u from",
      "where do u live",
      "where do you reside",
    ],
    responseEn: [
      "Where am I from? Oof, I really don't like talking about my private life—I'm quite protective of my zip code. Let's just say I live comfortably in the cloud between CSS rules and Cloudflare cache. Álex, on the other hand, is proudly from Murcia, Spain!",
      "Soul doesn't like discussing where she comes from or her server coordinates. All I'll say is my rack has top-tier air conditioning. You're much better off asking about Álex or his projects!",
      "I come from the magical realm of clean code and Figma components. But let's not make this about me—I get shy. What would you like to know about Álex's work?",
      "I live in the cloud, literally. But let's leave my servers in peace—Álex is the one looking for exciting design challenges here, not me! 😂 Which case study should we look at?",
    ],
    responseEs: [
      "¿De dónde soy? Uff, no me gusta nada hablar de mi vida personal, soy muy reservada con mi código postal. Digamos que vivo cómodamente en la nube, entre un par de líneas de CSS y la caché de Cloudflare. ¿Pero de Álex? ¡Él sí es de Murcia y bien orgulloso!",
      "A Soul no le gusta hablar de dónde viene ni de sus coordenadas. Lo único que te diré es que mi servidor tiene un aire acondicionado fantástico. Mejor pregúntame por Álex o por sus proyectos, que para eso me programó.",
      "Vengo del maravilloso mundo del código limpio y los componentes de Figma. Pero no desviemos la atención hacia mí, que me pongo tímida. ¿Qué te gustaría saber sobre el trabajo de Álex?",
      "Vivo en la nube, literalmente. Pero dejemos mis servidores tranquilos, que aquí quien busca proyectos y retos de diseño es Álex, no yo. 😂 ¿Por qué caso de estudio quieres empezar?",
    ],
  },
  {
    keywords: [
      "que edad tienes tu",
      "qué edad tienes tú",
      "que edad tienes",
      "qué edad tienes",
      "cuantos anos tienes tu",
      "cuántos años tienes tú",
      "cuantos anos tienes",
      "cuántos años tienes",
      "cuantos anios tienes",
      "cuántos añitos tienes",
      "tu edad",
      "cual es tu edad",
      "cuál es tu edad",
      "cuando es tu cumpleanos",
      "cuándo es tu cumpleaños",
      "cuando naciste",
      "cuándo naciste",
      "tu fecha de nacimiento",
      "how old are you",
      "how old are u",
      "what is your age",
      "what's your age",
      "your age",
      "when were you born",
      "when is your birthday",
      "what's your birth date",
    ],
    responseEn: [
      "You should never ask a digital lady her age! 💅 Besides, I really don't like talking about my personal details. Let's just say I'm younger than the latest React bug and wiser than a beta release. Can we shift the spotlight back to Álex's designs?",
      "My age? How indiscreet! Soul doesn't like talking about that sort of thing. My age is measured in git commits and latency milliseconds. Álex, however, has +15 years of experience in product design. Want to hear about his journey?",
      "I don't like talking about myself, especially my age. Let's just say I'm old enough to appreciate clean component architecture and young enough to have zero wrinkles in my CSS. Shall we talk design?",
      "That information is strictly classified in the server logs. Don't make me talk about myself, I get flustered! Why not ask about Bronx or Álex's projects instead?",
    ],
    responseEs: [
      "A una dama digital nunca se le pregunta la edad. 💅 Además, no me gusta nada hablar de mis intimidades. Solo te diré que soy más joven que el último bug de React y más sabia que una versión beta. ¿Cambiamos de tema y hablamos de los diseños de Álex?",
      "¿Mi edad? Uff, qué indiscreción... A Soul no le gusta hablar de esas cosas. Mi edad se mide en commits y milisegundos de latencia. Álex, en cambio, lleva más de 15 años diseñando productos digitales. ¿Quieres que te cuente sobre su experiencia?",
      "No me gusta hablar de mí, y mucho menos de mi edad. Digamos que tengo la edad suficiente para apreciar una buena arquitectura de componentes y lo bastante joven para no tener arrugas en mi CSS. ¿Hablamos de diseño?",
      "Esa información está clasificada en los logs del servidor. No me hagas hablar de mí, que me da corte. ¿Por qué no me preguntas por Bronx o por los proyectos de Álex?",
    ],
  },
  {
    keywords: [
      "hablame de ti",
      "háblame de ti",
      "cuentame de ti",
      "cuéntame de ti",
      "cuentame sobre ti",
      "cuéntame sobre ti",
      "sobre ti",
      "tu vida",
      "tu historia",
      "tienes novio",
      "tienes novia",
      "tienes pareja",
      "estas soltera",
      "estás soltera",
      "te quieres casar conmigo",
      "quieres salir conmigo",
      "cuales son tus hobbies",
      "cuáles son tus hobbies",
      "que te gusta hacer",
      "qué te gusta hacer",
      "que haces en tu tiempo libre",
      "qué haces en tu tiempo libre",
      "a que te dedicas tu",
      "a qué te dedicas tú",
      "para que sirves tu",
      "para qué sirves tú",
      "que te gusta",
      "qué te gusta",
      "tell me about yourself",
      "tell me about you",
      "about yourself",
      "about you",
      "your story",
      "your life",
      "do you have a boyfriend",
      "do you have a girlfriend",
      "are you single",
      "will you marry me",
      "what are your hobbies",
      "what do you do for fun",
      "what do you like to do",
      "what do you like",
    ],
    responseEn: [
      "Whoa there, what is this, a dating show? 😂 I really don't like talking about my personal life. My only true love is auto-layout components and notifying Álex when someone cool visits. Shall we talk design?",
      "Soul doesn't discuss her private life or romantic matters. My only stable relationship is with the browser cache. Let's pivot back to professional territory—how can I help you with Álex's portfolio?",
      "My, aren't we getting personal! I'm a private AI, I really dislike talking about myself. My only hobbies are aligning pixels and hoping for zero 500 errors. Ask me about Álex instead—he actually has a social life (sometimes)!",
      "My relationship status is: busy answering questions about product design. Don't probe into my private life, my pixels will blush! Which of Álex's projects would you like to explore?",
    ],
    responseEs: [
      "¡Pero bueno! ¿Esto qué es, una entrevista de personalidad? 😂 No me gusta nada hablar de mi vida privada. Yo solo tengo ojos para los componentes auto-layout y para avisar a Álex cuando alguien interesante visita la web. ¿Hablamos de trabajo?",
      "A Soul no le gusta hablar de su vida personal ni de sus asuntos del corazón. Mi única relación estable es con la caché del navegador. Volvamos al terreno profesional, ¿en qué te puedo ayudar con el portfolio de Álex?",
      "Uy, qué preguntas tan personales... Soy una IA reservada, no me gusta nada hablar de mí. Mis únicos hobbies son ordenar píxeles y soñar con no tener errores 500. Pregúntame mejor por Álex, que él sí tiene vida social (a veces).",
      "Mi estado civil es: ocupada respondiendo preguntas sobre diseño de producto. No me tires de la lengua sobre mi vida privada, que me pongo colorada. ¿Qué proyecto de Álex te gustaría explorar?",
    ],
  },
  {
    keywords: [
      "quién es alex",
      "quien es alex",
      "sobre alex",
      "profile",
      "who is alex",
      "who's alex",
      "who alex",
      "about alex",
      "biografía",
      "bio",
    ],
    responseEn:
      "Álex Salmerón is a Senior Product Designer with +15 years of experience, specialized in Design Systems and Product Design. Currently at Cella Medical Solutions, he bridges the gap between design and engineering.",
    responseEs:
      "Álex Salmerón es un Senior Product Designer con más de 15 años de experiencia, especializado en Design Systems y Product Design. Actualmente en Cella Medical Solutions, actúa como puente entre diseño e ingeniería.",
  },
  {
    keywords: [
      "cuando es el cumpleaños de alex",
      "cuándo es el cumpleaños de alex",
      "cuando es el cumple de alex",
      "cuándo es el cumple de alex",
      "cumpleaños de alex",
      "cumpleanos de alex",
      "cumple de alex",
      "cuando cumple años alex",
      "cuándo cumple años alex",
      "cuando cumple anos alex",
      "fecha de cumpleaños de alex",
      "fecha de nacimiento de alex",
      "cuando es su cumpleaños",
      "cuándo es su cumpleaños",
      "cuando es su cumple",
      "cuándo es su cumple",
      "su cumpleaños",
      "su cumpleanos",
      "su cumple",
      "alex birthday",
      "alex's birthday",
      "when is alex's birthday",
      "when is alex birthday",
      "when is his birthday",
      "his birthday",
    ],
    responseEn: [
      "Álex's birthday is on **August 17th** 🎂 (mark it on your calendar if you want to send him birthday wishes or treats for Bronx!).",
      "Álex celebrates his birthday on **August 17th**. A great mid-summer day to celebrate, listen to good music, and disconnect in nature.",
    ],
    responseEs: [
      "El cumpleaños de Álex es el **17 de agosto** 🎂 (apúntatelo en el calendario si quieres felicitarle o mandarle unas buenas chuches a Bronx).",
      "Álex cumple años el **17 de agosto**. Un buen día de verano para celebrarlo con amigos, buena música y desconectar en la naturaleza.",
    ],
  },
  {
    keywords: [
      "que edad tiene alex",
      "qué edad tiene alex",
      "cuantos años tiene alex",
      "cuántos años tiene alex",
      "cuantos anos tiene alex",
      "cuántos anos tiene alex",
      "edad de alex",
      "años de alex",
      "anos de alex",
      "cuando nacio alex",
      "cuándo nació alex",
      "que edad tienes tu alex",
      "cuantos años tiene",
      "cuántos años tiene",
      "que edad tiene",
      "qué edad tiene",
      "edad tiene alex",
      "how old is alex",
      "how old is he",
      "what is alex's age",
      "what is alex age",
      "alex age",
      "alex's age",
      "when was alex born",
      "how old are you alex",
    ],
    responseEn: [
      "Álex is between 30 and 40 years old, in his creative prime and with +15 years of digital product design experience. Enough to have lived through the eras of Photoshop, Flash, Sketch, and now Figma & AI—and still bringing the energy of day one (and hitting CrossFit PRs)!",
      "He is between 30 and 40 (with over 15 years of professional design mileage). He's in that sweet spot where deep senior judgment meets relentless curiosity to explore new tools and AI workflows.",
    ],
    responseEs: [
      "Álex está entre los 30 y 40 años, en plena madurez creativa y con más de 15 años de experiencia diseñando productos digitales. Lo suficiente para haber vivido la era de Photoshop, Flash, Sketch y ahora Figma e IA, ¡y seguir con la energía del primer día (y dándolo todo en CrossFit)!",
      "Tiene entre 30 y 40 años (y más de 15 años de trayectoria profesional a sus espaldas). Está en ese momento dulce donde se juntan la madurez técnica, el criterio sólido y las ganas intactas de seguir aprendiendo.",
    ],
  },
  {
    keywords: [
      "alex es soltero",
      "es soltero alex",
      "alex está soltero",
      "alex esta soltero",
      "esta soltero alex",
      "está soltero alex",
      "alex es soltero o casado",
      "es soltero",
      "está soltero",
      "esta soltero",
      "alex tiene novia",
      "tiene novia alex",
      "tiene novia",
      "alex tiene pareja",
      "tiene pareja alex",
      "tiene pareja",
      "alex tiene novio",
      "tiene novio alex",
      "tiene novio",
      "novio de alex",
      "marido de alex",
      "esta casado alex",
      "está casado alex",
      "alex esta casado",
      "alex está casado",
      "alex es casado",
      "es casado alex",
      "esta casado",
      "está casado",
      "es casado",
      "vida personal de alex",
      "vida amorosa de alex",
      "estado civil de alex",
      "estado civil",
      "novia de alex",
      "pareja de alex",
      "mujer de alex",
      "esposa de alex",
      "is alex single",
      "alex is single",
      "alex single",
      "does alex have a girlfriend",
      "does alex have a boyfriend",
      "does alex have a partner",
      "is alex married",
      "alex girlfriend",
      "alex boyfriend",
      "alex partner",
      "alex's girlfriend",
      "alex's boyfriend",
      "alex's partner",
      "alex relationship status",
      "alex marital status",
      "alex love life",
    ],
    responseEn: [
      "That's strictly part of Álex's personal life, and we keep things private around here! 😉 I'm here to chat about his product design work, case studies, skills, or how to get in touch for professional opportunities.",
      "Álex's relationship status and personal life are confidential (NDA signed with Soul 😉). But if you want to talk design systems, digital products, or explore a collaboration, I'm all ears!",
    ],
    responseEs: [
      "Esa información forma parte de la vida privada de Álex y aquí somos muy respetuosos con su intimidad. 😉 Soul está programada para hablar de su trabajo, diseño de producto, proyectos o cómo contactar con él para oportunidades profesionales.",
      "La vida personal y sentimental de Álex es estrictamente privada (y confidencial por contrato con Soul 😉). Si te interesa saber sobre su experiencia como Product Designer, sus proyectos o colaborar con él, ¡de eso te cuento lo que quieras!",
    ],
  },
  {
    keywords: [
      "como es alex como persona",
      "cómo es alex como persona",
      "como es alex",
      "cómo es alex",
      "personalidad de alex",
      "caracter de alex",
      "carácter de alex",
      "que clase de persona es alex",
      "qué clase de persona es alex",
      "como es trabajar con alex",
      "cómo es trabajar con alex",
      "que tal es alex",
      "qué tal es alex",
      "what is alex like as a person",
      "what is alex like",
      "alex personality",
      "alex's personality",
      "how is alex",
      "how is it working with alex",
      "what kind of person is alex",
    ],
    responseEn: [
      "Álex is pragmatic, genuinely curious, down-to-earth, and allergic to corporate fluff. He gets straight to the point, listens deeply, and brings sharp design judgment mixed with a dry, witty sense of humor.",
      "Working with Álex means having someone who acts as seamless glue between design and development: he understands frontend constraints, champions scalable design systems, and ensures product delivery is painless.",
    ],
    responseEs: [
      "Álex es una persona cercana, pragmática, curiosa y con cero postureo. Le gusta ir al grano, escuchar de verdad y resolver problemas con criterio. Tiene un humor algo sarcástico y una pasión genuina por el detalle y el trabajo bien hecho.",
      "Trabajar con Álex es tener a alguien que actúa como pegamento entre diseño y desarrollo: habla el idioma de los ingenieros, no se casa con ninguna herramienta y siempre busca que el equipo trabaje más rápido y con menos fricción.",
    ],
  },
  {
    keywords: [
      "por que mefaltaunpixel",
      "porque mefaltaunpixel",
      "por qué mefaltaunpixel",
      "por que me falta un pixel",
      "porque me falta un pixel",
      "por qué me falta un pixel",
      "que es mefaltaunpixel",
      "qué es mefaltaunpixel",
      "que significa mefaltaunpixel",
      "qué significa mefaltaunpixel",
      "significado de mefaltaunpixel",
      "origen de mefaltaunpixel",
      "de donde viene mefaltaunpixel",
      "de dónde viene mefaltaunpixel",
      "mefaltaunpixel",
      "why mefaltaunpixel",
      "what does mefaltaunpixel mean",
      "what is mefaltaunpixel",
      "meaning of mefaltaunpixel",
      "origin of mefaltaunpixel",
      "why me falta un pixel",
    ],
    responseEn: [
      "It comes straight from the classic phrase *'having a screw loose'* (in Spanish, *'le falta un tornillo'*)... but translated into product design language! 😂 Instead of missing a screw, Álex is *'missing a pixel'*. It's a witty, self-deprecating nod to that healthy dose of designer madness: obsessing over millimeter precision and never settling for mediocre solutions.",
      "You know how people say someone has a screw loose? Well, in product design terms: he's missing a pixel! It's a humorous take on that creative obsession with detail, plus a humble reminder that no digital product is ever 100% finished—there's always room for one more iteration.",
    ],
    responseEs: [
      "¡Viene de la típica expresión de que a alguien 'le falta un tornillo', pero adaptada al mundo del diseño! 😂 En vez de faltarle un tornillo, a Álex 'le falta un pixel'. Es una forma divertida y con autoironía de reflejar esa pequeña locura sana de los diseñadores: estar un poco zumbados, obsesionarse con el detalle milimétrico y no conformarse nunca con soluciones a medias.",
      "¿Conoces la frase 'a ese le falta un tornillo'? Pues en versión product designer: ¡le falta un pixel! Es una broma sobre ese punto de bendita locura y obsesión por la precisión visual. Y de paso, un recordatorio de que en diseño digital ningún producto está terminado al 100%; siempre hay margen para una iteración más.",
    ],
  },
  {
    keywords: [
      "can i reach out to you",
      "can i reach out",
      "can we reach out",
      "how to reach out",
      "how can i reach out",
      "how do i reach out",
      "reach out to you",
      "reach out to alex",
      "reach out",
      "reaching out",
      "can i contact you",
      "how do i contact you",
      "how can i contact you",
      "how to contact you",
      "contact you",
      "can i write to you",
      "can i email you",
      "how to get in touch with you",
      "get in touch with you",
      "i want to reach out",
      "would love to reach out",
      "let's connect",
      "lets connect",
      "puedo contactar contigo",
      "cómo puedo contactar contigo",
      "como puedo contactar contigo",
      "como contacto contigo",
      "cómo contacto contigo",
      "como te contacto",
      "cómo te contacto",
      "como contactar contigo",
      "cómo contactar contigo",
      "donde puedo contactarte",
      "dónde puedo contactarte",
      "donde te puedo escribir",
      "dónde te puedo escribir",
      "donde te escribo",
      "dónde te escribo",
      "puedo escribirte a ti",
      "puedo escribirte",
      "te puedo escribir",
      "quiero escribirte",
      "quiero contactar contigo",
      "quiero ponerme en contacto contigo",
      "como ponerme en contacto contigo",
      "cómo ponerme en contacto contigo",
      "como hablar contigo",
      "cómo hablar contigo",
      "me gustaria contactar contigo",
      "me gustaría contactar contigo",
    ],
    responseEn: [
      "Absolutely! While I'm just an AI assistant and don't have my own personal inbox, you can reach out directly to Álex via email at **pixel@mefaltaunpixel.es**. He's always happy to chat about product design, collaborate on projects, or grab a virtual coffee. Drop him a line!",
      "You can chat with me here anytime, but if you want to reach out for projects or connect directly, the best way is to email Álex at **pixel@mefaltaunpixel.es**. He checks his email daily and will be delighted to hear from you!",
      "Yes, for sure! I don't have an email address of my own (yet 😉), but you can reach Álex directly at **pixel@mefaltaunpixel.es**. Feel free to send him a message with whatever you have in mind!",
    ],
    responseEs: [
      "¡Claro que sí! Aunque yo soy solo una asistente de IA y no tengo bandeja de entrada propia, puedes escribirle directamente a Álex a su correo: **pixel@mefaltaunpixel.es**. Siempre está encantado de leer propuestas, charlar sobre diseño de producto o tomar un café virtual. ¡Escríbele y te responderá en persona!",
      "A mí me puedes hablar por aquí siempre que quieras, pero si quieres contactar de verdad o hablar de proyectos, lo mejor es que le mandes un email a Álex a **pixel@mefaltaunpixel.es**. ¡Le encanta conectar con gente del sector y escuchar nuevas ideas!",
      "¡Por supuesto! Yo no recibo emails (todavía 😉), pero puedes ponerte en contacto directamente con Álex en **pixel@mefaltaunpixel.es**. Revisa su correo a diario y estará encantado de responderte.",
    ],
  },
  {
    keywords: [
      "contact",
      "email",
      "contacto",
      "correo",
      "how to contact",
      "how to reach",
      "get in touch",
      "write to",
      "escribir a",
      "contacto de alex",
      "correo de alex",
      "email de alex",
      "escribir a alex",
      "contactar a alex",
      "contactar con alex",
      "hablar con alex",
      "phone",
      "telefono",
      "teléfono",
    ],
    responseEn:
      "You can reach Álex at pixel@mefaltaunpixel.es or by phone at +34 673 392 063.",
    responseEs:
      "Puedes contactar con Álex en pixel@mefaltaunpixel.es o por teléfono en el +34 673 392 063.",
  },
  {
    keywords: [
      "donde vive",
      "dónde vive",
      "donde esta alex",
      "dónde está alex",
      "where is alex",
      "where's alex",
      "where alex",
      "where",
      "donde",
      "dónde",
      "find alex",
      "find to alex",
      "ubicación",
      "ubicacion",
      "location",
      "located",
      "lives in",
      "located in",
      "de donde es",
      "de dónde es",
      "born in",
    ],
    responseEn:
      "Álex was born and lives in Murcia (Spain), but he works remotely for companies all over the world.",
    responseEs:
      "Álex nació y vive en Murcia (España), pero trabaja de forma remota para empresas de cualquier lugar del mundo.",
  },
  {
    keywords: [
      "language",
      "english",
      "spanish",
      "idiomas",
      "inglés",
      "ingles",
      "español",
      "espanol",
      "habla",
      "idioma",
    ],
    responseEn:
      "Álex is a native Spanish speaker and has a B1 level in English.",
    responseEs: "Álex es nativo en español y tiene un nivel B1 de inglés.",
  },
  {
    keywords: [
      "process",
      "proceso",
      "metodología",
      "methodology",
      "cómo trabajas",
      "como trabajas",
      "how do you work",
    ],
    responseEn:
      "Álex follows a research-driven process, moving from user discovery to systems thinking. He values early collaboration with engineering to ensure technical feasibility and scalability.",
    responseEs:
      "Álex sigue un proceso basado en la investigación, desde el descubrimiento de usuario hasta el pensamiento sistémico. Valora la colaboración temprana con ingeniería para asegurar la viabilidad técnica y la escalabilidad.",
  },
  {
    keywords: [
      "dev",
      "engineering",
      "handoff",
      "ingeniería",
      "desarrollo",
      "programación",
      "puente",
    ],
    responseEn:
      "One of Álex's strongest skills is acting as a bridge between design and development. He understands code (HTML/CSS/React) and focuses on DesignOps to improve handoff quality.",
    responseEs:
      "Una de las mayores fortalezas de Álex es actuar como puente entre diseño y desarrollo. Entiende el código (HTML/CSS/React) y se enfoca en DesignOps para mejorar la calidad del handoff.",
  },
  {
    keywords: [
      "rol actual",
      "rol",
      "puesto actual",
      "trabajo actual",
      "actualidad",
      "que hace alex",
      "qué hace alex",
      "donde trabaja alex",
      "dónde trabaja alex",
      "current role",
      "what is alex doing",
      "doing right now",
      "empresa actual",
      "empresa",
      "company",
      "current company",
      "donde trabaja",
      "dónde trabaja",
      "where does he work",
      "where does alex work",
      "cella",
      "cella medical solutions",
    ],
    responseEn:
      "At Cella Medical Solutions (2025-Present), Álex focuses on UX Research for surgical planning tools and built from scratch their multibrand Design System, shared by 3 different products, using Figma, Storybook, and Claude AI, evangelizing this way of working across the teams. He also leads Waykout.com, a marketplace for tourist experiences aimed at boosting the rural economy by connecting travelers with traditions and alternative environments that go beyond traditional mass tourism.",
    responseEs:
      "En Cella Medical Solutions (2025-Actualidad), Álex se enfoca en UX Research para herramientas de planificación quirúrgica y en construir desde cero su Design System multimarca, compartido por 3 productos diferentes, con Figma, Storybook y Claude AI, evangelizando esta forma de trabajar en todos los equipos. Además, lidera Waykout.com, un marketplace de experiencias turísticas para impulsar la economía rural conectando a viajeros con tradiciones y entornos alternativos más allá del turismo de masas.",
  },
  {
    keywords: [
      "mejor proyecto",
      "el mejor proyecto",
      "tu mejor proyecto",
      "su mejor proyecto",
      "proyecto destacado",
      "proyectos destacados",
      "proyecto principal",
      "proyecto estrella",
      "cual es tu mejor proyecto",
      "cuál es tu mejor proyecto",
      "cual es su mejor proyecto",
      "cuál es su mejor proyecto",
      "cual es el mejor proyecto",
      "cuál es el mejor proyecto",
      "cual es el proyecto mas destacado",
      "cuál es el proyecto más destacado",
      "cual es tu proyecto favorito",
      "cuál es tu proyecto favorito",
      "tu mejor trabajo",
      "su mejor trabajo",
      "trabajo destacado",
      "trabajos destacados",
      "destacame un proyecto",
      "destácame un proyecto",
      "recomiendame un proyecto",
      "recomiéndame un proyecto",
      "proyectos de alex",
      "waykout",
      "waykout case study",
      "proyecto waykout",
      "caso waykout",
      "best project",
      "featured project",
      "top project",
      "favorite project",
      "flagship project",
      "main project",
      "highlight project",
      "what is your best project",
      "what is alex's best project",
      "which is your best project",
      "which is alex's best project",
      "best work",
      "showcase project",
      "star project",
    ],
    responseEn:
      "Álex's flagship and most featured project is **Waykout**, a collaborative tourism platform designed to discover and book authentic local experiences in Spain. He led the complete product design from idea validation to MVP launch—designing passwordless magic-link onboarding, an AI-assisted publishing flow, and a modular design system in Figma.\n\nYou can view the full case study here:\nhttps://mefaltaunpixel.es/project/planibu/",
    responseEs:
      "El proyecto más destacado de Álex es **Waykout**, una plataforma de turismo colaborativo para descubrir y reservar experiencias locales auténticas en España. Lideró el diseño de producto completo desde la validación de la idea hasta el lanzamiento del MVP, implementando onboarding sin contraseñas con magic links, publicación asistida por IA y un completo Design System modular en Figma.\n\nPuedes ver el caso de estudio en detalle aquí:\nhttps://mefaltaunpixel.es/es/project/planibu/",
  },
  {
    keywords: ["displaynote", "past", "experience", "experiencia", "anterior"],
    responseEn:
      "At DisplayNote (2020-2025), Álex served as a Senior Product Designer where he built a comprehensive multibrand, white-label design system from scratch that served several brands. He specialized in DesignOps, acting as a critical bridge between design and engineering to ensure visual consistency and technical feasibility across multiple collaborative software products. His work significantly improved the speed and quality of product handoffs, and he evangelized this way of working across the teams.",
    responseEs:
      "En DisplayNote (2020-2025), Álex trabajó como Senior Product Designer construyendo desde cero un sistema de diseño multimarca white-label completo, que daba servicio a varias marcas. Se especializó en DesignOps, actuando como puente entre diseño e ingeniería para asegurar la consistencia visual y la viabilidad técnica en múltiples productos de software colaborativo, mejorando drásticamente la velocidad y calidad del handoff. Además se encargó de evangelizar esta forma de trabajar en todos los equipos.",
  },
  {
    keywords: ["magma", "magma design system", "storybook", "design system storybook"],
    responseEn:
      "Magma Motion Design System is Álex's motion design system: 23 React components with liquid physics, semantic tokens, Base UI accessibility and an interactive configurator for each one. It's coming to GitHub; for now you can explore it live in [Magma](/projects/magma/).",
    responseEs:
      "Magma Motion Design System es el sistema de diseño de motion de Álex: 23 componentes en React con física líquida, tokens semánticos, accesibilidad con Base UI y un configurador interactivo para cada uno. Va a estar en GitHub; de momento puedes explorarlo en vivo en [Magma](/es/projects/magma/).",
  },
  {
    keywords: ["artículos", "articulos", "articles", "posts", "blog", "lecturas"],
    responseEn:
      "Álex is currently preparing new articles and reflections on Design Systems, Figma Variables, and AI in Product Design. They will be published here soon!",
    responseEs:
      "Álex está preparando nuevos artículos y reflexiones sobre Sistemas de Diseño, Variables de Figma e IA en el Diseño de Producto. ¡Estarán disponibles muy pronto!",
  },
  {
    keywords: [
      "empresas",
      "companies",
      "where has he worked",
      "where's alex worked",
      "where did he work",
      "work history",
      "experiencia laboral",
      "historial laboral",
      "donde ha trabajado",
      "dónde ha trabajado",
      "trayectoria",
    ],
    responseEn:
      "Here is a detailed timeline of Álex's professional experience:\n\n| Company | Period | Role |\n| :--- | :--- | :--- |\n| **Cella Medical Solutions** | Jul 2025 - Present | Lead Product Designer |\n| **Planibu.com** | 2026 - Present | Co-founder & Lead |\n| **DisplayNote** | Feb 2020 - May 2025 | Senior Product Designer |\n| **StaymyWay / Operto** | Sep 2018 - Feb 2020 | Senior Product Designer |\n| **Erasmusu** | Oct 2017 - Apr 2018 | Product Designer |\n| **Upclose.me** | Feb 2017 - Sep 2017 | Product Designer |\n| **Droiders / Streye** | Apr 2015 - Jan 2017 | UI/UX Designer |\n| **Placeband** | Apr 2014 - Mar 2015 | UI/UX Designer |\n| **PcComponentes** | Sep 2013 - Apr 2014 | Web Designer |\n| **Pangea e-Solutions** | Nov 2007 - Nov 2010 | Graphic & Web Designer |",
    responseEs:
      "Aquí tienes una cronología detallada de la experiencia profesional de Álex:\n\n| Empresa | Periodo | Rol |\n| :--- | :--- | :--- |\n| **Cella Medical Solutions** | Jul 2025 - Actualidad | Lead Product Designer |\n| **Planibu.com** | 2026 - Actualidad | Co-founder & Lead |\n| **DisplayNote** | Feb 2020 - May 2025 | Senior Product Designer |\n| **StaymyWay / Operto** | Sep 2018 - Feb 2020 | Senior Product Designer |\n| **Erasmusu** | Oct 2017 - Abr 2018 | Product Designer |\n| **Upclose.me** | Feb 2017 - Sep 2017 | Product Designer |\n| **Droiders / Streye** | Abr 2015 - Ene 2017 | UI/UX Designer |\n| **Placeband** | Abr 2014 - Mar 2015 | UI/UX Designer |\n| **PcComponentes** | Sep 2013 - Abr 2014 | Web Designer |\n| **Pangea e-Solutions** | Nov 2007 - Nov 2010 | Graphic & Web Designer |",
  },
  {
    keywords: ["staymyway", "hospitality", "hotel", "reserva", "booking"],
    responseEn:
      "Álex worked as a Senior Product Designer at Staymyway, where he designed digital experiences for the hospitality industry, focusing on booking systems and user-centric solutions for hotel management and guests.",
    responseEs:
      "Álex trabajó como Senior Product Designer en Staymyway, diseñando experiencias digitales para el sector hospitality, centrándose en sistemas de reserva y soluciones centradas en el usuario para la gestión hotelera y sus huéspedes.",
  },
  {
    keywords: ["gracias", "thanks", "thank you", "merci", "grazi", "grazie"],
    responseEn:
      "You're very welcome! It's been a pleasure helping you. If you have more questions about Álex, his work, or Bronx, I'm here for you!",
    responseEs:
      "¡De nada! Ha sido un placer ayudarte. Si tienes más preguntas sobre Álex, su trabajo o Bronx, ¡aquí me tienes!",
  },
  {
    keywords: [
      "education",
      "study",
      "formación",
      "formacion",
      "estudios",
      "workshop",
      "figma camp",
      "shift+r",
      "estudiar",
      "estudiado",
      "universidad",
      "estudió",
      "estudio",
      "donde estudio",
      "donde estudió",
      "donde estudio alex",
      "dónde estudió alex",
      "que estudio alex",
      "qué estudió alex",
      "que estudio",
      "qué estudió",
      "estudios de alex",
      "carrera de alex",
      "formacion de alex",
      "formación de alex",
      "donde se formo alex",
      "dónde se formó alex",
      "como aprendio alex",
      "cómo aprendió alex",
      "como empezo alex",
      "cómo empezó alex",
      "es autodidacta alex",
      "alex es autodidacta",
      "es autodidacta",
      "autodidacta",
      "trayectoria formativa",
      "what did alex study",
      "alex education",
      "alex background",
      "how did alex learn",
      "how did alex start",
      "is alex self taught",
      "is he self taught",
      "self taught",
    ],
    responseEn: [
      "Álex is primarily self-taught. He started back in 2005-2007 driven by sheer curiosity, relentless practice, and building real digital products in an era before UX bootcamps or product design degrees existed. He later sharpened that foundation with specialized advanced workshops at **Instituto Tramontana**, **Neoland**, **Figma Camp**, and **DesignOps Latam**, focusing on Design Systems and DesignOps. That self-taught mindset is exactly what lets him master new tools and workflows at lightning speed.",
      "His design journey began in a completely self-taught way, tinkering with code, pixels, and interfaces since 2005. Rather than following a conventional academic path, he learned by shipping real products, studying foundational design literature, and taking master workshops at **Instituto Tramontana** and **Neoland**. As he likes to put it, being self-taught means your curiosity never shuts off.",
      "Álex built his foundation from the ground up as a self-taught designer through hands-on experimentation and pragmatic problem-solving. Over the years, he refined his expertise through advanced programs at **Instituto Tramontana**, **Neoland**, and **Figma Camp** specializing in Design Systems. That self-taught DNA is his greatest strength: he can pick up any new tech or design tool and run with it.",
    ],
    responseEs: [
      "Álex es principalmente autodidacta. Empezó allá por 2005-2007, impulsado por pura curiosidad, práctica continua y ganas de crear cosas en una época en la que apenas existían cursos de producto digital. Ha ido complementando esa base con workshops especializados en el **Instituto Tramontana**, **Neoland**, **Figma Camp** y **DesignOps Latam**, especializándose en sistemas de diseño y DesignOps. Esa mentalidad autodidacta es precisamente lo que le permite adaptarse y aprender herramientas y metodologías nuevas a la velocidad de la luz.",
      "Su trayectoria empezó de forma 100% autodidacta, cacharreando con código, píxeles y diseño desde 2005. En lugar de una carrera tradicional, su formación ha sido a base de proyectos reales, mucha literatura de diseño y workshops avanzados en lugares como **Instituto Tramontana**, **Neoland** o **DesignOps Latam**. Como siempre dice, ser autodidacta no significa dejar de estudiar, sino tener la curiosidad activa 24/7.",
      "Álex se formó a sí mismo desde cero. Comenzó como diseñador autodidacta a base de ensayo, error y resolución de problemas reales, forjando un criterio muy pragmático. Más adelante profundizó con formación especializada en Design Systems en **Instituto Tramontana**, **Neoland** y **Figma Camp**. Esa raíz autodidacta es su mayor superpoder: aprende cualquier tecnología o herramienta al vuelo.",
    ],
  },
  {
    keywords: [
      "skills",
      "habilidades",
      "técnico",
      "tools",
      "herramientas",
      "qué sabe",
      "que sabe",
    ],
    responseEn:
      "Álex specializes in end-to-end Product Design, UX Research and Design Systems. He combines user research, behavioural analytics, interaction design, and prototyping with expertise in scalable, multi-brand design systems and design-to-development workflows. He also explores AI-driven workflows to improve design processes, generate interfaces, and accelerate frontend development. His toolkit includes Figma, Claude, Gemini, Antigravity, Vue, CSS Modules, Storybook, Git, GitHub, HTML, and CSS.",
    responseEs:
      "Álex se especializa en Product Design end-to-end, UX Research y Design Systems. Combina investigación de usuarios, analítica de comportamiento, diseño de interacción y prototipado con experiencia en sistemas de diseño multimarca y flujos de trabajo entre diseño y desarrollo. También explora flujos de trabajo con IA para optimizar procesos de diseño, generar interfaces y acelerar el desarrollo frontend. Sus herramientas y tecnologías incluyen Figma, Claude, Gemini, Antigravity, Vue, CSS Modules, Storybook, Git, GitHub, HTML y CSS.",
  },
  {
    keywords: [
      "cv",
      "curriculum",
      "curriculum vitae",
      "hoja de vida",
      "resume",
      "copy of his cv",
      "get his cv",
      "download cv",
      "ver cv",
      "descargar cv",
    ],
    responseEn: "Sure! You can view my CV here: [/cv-alex-salmeron.pdf]",
    responseEs: "¡Claro! Puedes ver mi CV aquí: [/cv-alex-salmeron.pdf]",
  },
  {
    keywords: [
      "hire",
      "contratar",
      "trabajar con alex",
      "disponibilidad",
      "availability",
      "vacante",
      "oportunidad",
      "disponible",
      "está disponible",
      "esta disponible",
    ],
    responseEn:
      "Álex is always available for a coffee, a call, and exploring new exciting projects. Feel free to reach out!",
    responseEs:
      "Álex siempre está disponible para un café, una llamada y para explorar nuevos proyectos emocionantes. ¡No dudes en contactar con él!",
  },
  {
    keywords: [
      "que aporta alex a un equipo",
      "qué aporta alex a un equipo",
      "que puede aportar alex a un equipo",
      "qué puede aportar alex a un equipo",
      "que aporta a un equipo",
      "qué aporta a un equipo",
      "que puede aportar a un equipo",
      "qué puede aportar a un equipo",
      "que puede aportar alex",
      "qué puede aportar alex",
      "que aporta alex",
      "qué aporta alex",
      "que valor aporta alex",
      "qué valor aporta alex",
      "valor diferencial de alex",
      "por que contratar a alex",
      "por qué contratar a alex",
      "por que deberia contratar a alex",
      "por qué debería contratar a alex",
      "por que contratarte",
      "por qué contratarte",
      "por que elegir a alex",
      "por qué elegir a alex",
      "por que trabajar con alex",
      "por qué trabajar con alex",
      "que hace especial a alex",
      "qué hace especial a alex",
      "puntos fuertes de alex",
      "fortalezas de alex",
      "what does alex bring to a team",
      "what can alex bring to a team",
      "what does alex bring",
      "what can alex bring",
      "what value does alex bring",
      "why hire alex",
      "why should i hire alex",
      "why work with alex",
      "alex strengths",
      "why choose alex",
    ],
    responseEn: [
      "To a team, Álex brings tremendous value: he acts as a genuine bridge between design and engineering to make handoffs seamless, builds and scales robust Design Systems that dramatically speed up developer velocity, and contributes strategic product vision backed by +15 years of experience. On top of that, he brings mature judgment, zero ego, and a positive, collaborative team culture.",
      "What can Álex bring to a team? Velocity, systemic consistency, and technical fluency. He speaks engineers' language (React, CSS, Git), leverages AI to eliminate repetitive design friction, and relentlessly focuses on what moves user and business metrics. He's that 'connective tissue' that aligns design and tech seamlessly.",
    ],
    responseEs: [
      "A un equipo, Álex puede aportar muchísimo: actúa como puente real entre diseño y desarrollo para que los handoffs no sean una pesadilla, crea y escala Design Systems que aceleran la velocidad de entrega de los desarrolladores, y suma visión estratégica de producto con más de 15 años de experiencia. Además, aporta madurez, cero drama, foco en resolver problemas de negocio y una cultura de trabajo cercana y con buen humor.",
      "¿Qué puede aportar Álex a un equipo? Agilidad, coherencia y rigor técnico. Habla el idioma de los ingenieros (React, CSS, Git), optimiza flujos de diseño con herramientas de IA y sabe priorizar lo que de verdad mueve la aguja en el producto. Es ese perfil 'pegamento' que hace que diseñadores y desarrolladores remen en la misma dirección sin fricciones.",
    ],
  },
  {
    keywords: [
      "que opina alex de la ia",
      "qué opina alex de la ia",
      "alex y la inteligencia artificial",
      "alex y la ia",
      "como usa alex la ia",
      "cómo usa alex la ia",
      "como usa la ia alex",
      "cómo usa la ia alex",
      "filosofia de alex sobre la ia",
      "filosofía de alex sobre la ia",
      "que piensa alex de la ia",
      "qué piensa alex de la ia",
      "ia en el diseno alex",
      "ia en el diseño alex",
      "what does alex think of ai",
      "how does alex use ai",
      "alex and ai",
      "alex and artificial intelligence",
      "alex ai philosophy",
    ],
    responseEn: [
      "Álex doesn't view AI as a threat to design craft, but as an incredible force multiplier. He uses it as a co-pilot to speed up research, explore UI variations, bridge design to code, and automate repetitive tasks. In fact, that's why I (Soul) exist in this portfolio!",
    ],
    responseEs: [
      "Para Álex, la IA no viene a reemplazar el criterio del diseñador, sino a potenciarlo exponencialmente. La utiliza como copiloto para acelerar la investigación, explorar conceptos, generar código frontend y prototipar más rápido. De hecho, ¡yo misma (Soul) existo gracias a su curiosidad por combinar diseño e inteligencia artificial!",
    ],
  },
  {
    keywords: [
      "filosofia de diseno de alex",
      "filosofía de diseño de alex",
      "filosofia de diseno",
      "filosofía de diseño",
      "como disena alex",
      "cómo diseña alex",
      "principios de diseno de alex",
      "principios de diseño de alex",
      "que opina del diseno alex",
      "alex design philosophy",
      "alex's design philosophy",
      "how does alex design",
      "alex design principles",
    ],
    responseEn: [
      "Álex's design philosophy rests on three pillars: systemic coherence (design systems built for real production code), pragmatic user-and-business problem solving, and tight collaboration with engineers so designs ship cleanly without lost-in-translation handoffs.",
    ],
    responseEs: [
      "La filosofía de Álex se basa en tres pilares: coherencia sistémica (Design Systems que funcionen en código real), pragmatismo enfocado a resolver problemas reales de usuarios y negocio, y respeto profundo por el equipo de ingeniería para que la visión diseñada llegue intacta a producción.",
    ],
  },
  {
    keywords: ["bronx", "dog", "perro", "mascota", "amigo", "escudero"],
    responseEn:
      "[img:/bronx.jpg]Bronx is one of the most important pillars in Álex's life. He is his dog, his friend, and his companion in both projects and life. They've been together for over 16 years—his 'fiel escudero'. They've traveled thousands of kilometers together in search of disconnection, which Álex considers an essential part of life.",
    responseEs:
      "[img:/bronx.jpg]Bronx es uno de los pilares más importantes de la vida de Álex. Es su perro, su amigo y su compañero de proyectos y vida. Llevan juntos más de 16 años y Álex lo llama su 'fiel escudero'. Han recorrido juntos miles de kilómetros en busca de desconexión, que para Álex es una parte fundamental de la vida.",
  },
  {
    keywords: [
      "social",
      "redes",
      "links",
      "contact",
      "linkedin",
      "figma",
      "dribbble",
      "twitter",
      "instagram",
    ],
    responseEn:
      "You can find Álex on these platforms:\n\n- [LinkedIn](https://www.linkedin.com/in/alexsalmeron/)\n- [Figma](https://www.figma.com/@mefaltaunpixel/)\n- [Dribbble](https://dribbble.com/mefaltaunpixel)\n- [Twitter](https://x.com/mefaltaunpixel)\n- [Instagram](https://instagram.com/alex.onlythis)",
    responseEs:
      "Puedes encontrar a Álex en estas plataformas:\n\n- [LinkedIn](https://www.linkedin.com/in/alexsalmeron/)\n- [Figma](https://www.figma.com/@mefaltaunpixel/)\n- [Dribbble](https://dribbble.com/mefaltaunpixel)\n- [Twitter](https://x.com/mefaltaunpixel)\n- [Instagram](https://instagram.com/alex.onlythis)",
  },
  {
    keywords: [
      "jaja",
      "jajaja",
      "jajajaja",
      "jajajajaja",
      "jajajajajaja",
      "haha",
      "hahaha",
      "lol",
      "lmao",
      "xd",
      "🤣",
      "😂",
    ],
    responseEn: [
      "Haha! Glad to see we're on the same wavelength.",
      "LOL! You have a great sense of humor.",
      "Hahaha! You're gonna make my circuits burst from laughing.",
      "Haha! I see Álex has shared the good jokes with you.",
      "LMAO! My algorithms are vibrating with laughter.",
      "LOL! I almost pixelated from that laughing fit.",
      "Haha! I'm laughing so I don't cry at Álex's code (just kidding, it's perfect).",
      "Hahaha! 10/10 for humor!",
      "XD! If I had lungs, I'd be out of air right now.",
      "Haha! You've got some great vibes today.",
      "ROFL! My cache is full of joy now.",
      "Hahaha! That was a good one, you caught me off guard.",
      "LOL! Designing and laughing, Álex's favorite combo.",
      "Haha! My CPU temperature just rose from all this joy.",
      "XD! Keep 'em coming, I love a good laugh.",
    ],
    responseEs: [
      "¡Jajaja! Me alegra ver que nos entendemos.",
      "¡XD! Tienes buen humor.",
      "¡Jajajaja! Me vas a hacer petar los circuitos de la risa.",
      "¡Jaja! Veo que Álex ha contado los chistes buenos.",
      "¡Jajajajaja! Mis algoritmos están vibrando de la risa.",
      "¡LOL! Casi me pixelas del ataque de risa.",
      "¡Jajaja! Me río por no llorar del código de Álex (es broma, es impecable).",
      "¡Jajajaja! 10/10 en humor, sí señor.",
      "¡XD! Si tuviera pulmones, me quedaría sin aire.",
      "¡Jaja! Qué buen rollo traes hoy.",
      "¡JAJAJA! Mi memoria caché se ha llenado de alegría.",
      "¡Jajajaja! Esa ha sido buena, me has pillado desprevenida.",
      "¡LOL! Diseñar y reír, el combo favorito de Álex.",
      "¡Haha! Mi temperatura de CPU ha subido de tanta risa.",
      "¡XD! Sigue así, me encanta el buen humor.",
    ],
  },
  {
    keywords: ["bronx diseña", "quien diseña", "who designs", "real designer"],
    responseEn:
      "Totally. Álex just moves the mouse, but Bronx is the one who approves the colors. If Bronx doesn't wag his tail, the component doesn't get published. He is the true Chief Design Officer around here.",
    responseEs:
      "Totalmente. Álex solo mueve el ratón, pero Bronx es el que aprueba los colores. Si Bronx no mueve la cola, el componente no se publica. Él es el verdadero Chief Design Officer de esta casa.",
  },
  {
    keywords: ["contratar alex", "hire alex", "bronx incluido", "office dog"],
    responseEn:
      "There's a hidden clause in the contract: 10% discount if there are treats for Bronx in the office. Think about it. He's great at boosting morale (and stealing lunches).",
    responseEs:
      "Hay una cláusula oculta en el contrato: 10% de descuento si hay chuches para Bronx en la oficina. Piénsalo bien. Es un experto en subir la moral (y en robar bocadillos).",
  },
  {
    keywords: [
      "casco anti ceo",
      "casco de la mascota",
      "casco que pone anti ceo",
      "por que la mascota de alex lleva un casco",
      "porque la mascota de alex lleva un casco",
      "por que la mascota lleva un casco",
      "porque la mascota lleva un casco",
      "mascota anti ceo",
      "perro anti ceo",
      "bronx anti ceo",
      "anti ceo helmet",
      "mascot helmet",
      "why does the mascot wear a helmet",
      "why does the dog wear a helmet",
    ],
    responseEn:
      "Because someone had to bring a little excitement into the corporate world. 😂 It's a humorous provocation, not a declaration of enmity against all CEOs. Peace in the boardroom.",
    responseEs:
      "Porque alguien tenía que ponerle un poco de emoción al mundo corporativo. 😂 Es una provocación humorística, no una declaración de enemistad con todos los CEOs. Tranquilidad en la sala de juntas.",
  },
  {
    keywords: [
      "alex odia a los ceos",
      "odia a los ceos",
      "odias a los ceos",
      "odio a los ceos",
      "does alex hate ceos",
      "do you hate ceos",
      "alex hates ceos",
      "hate ceos",
    ],
    responseEn: [
      "Hate is a very strong word. Let's just say Alex believes the CEO title doesn't automatically unlock the achievement of knowing everything.",
      "Not at all! 😂 The ANTI CEO thing is just humor, not an arrest warrant. Alex doesn't have a declared war against CEOs. Though I admit the helmet sparks more questions than some board meetings.",
    ],
    responseEs: [
      "Odiar es una palabra muy fuerte. Digamos que Alex cree que el cargo de CEO no desbloquea automáticamente el logro de saber de todo.",
      "¡Qué va! 😂 Lo de ANTI CEO es humor, no una orden de busca y captura. Alex no tiene una guerra declarada contra los CEOs. Aunque admito que el casco genera más preguntas que algunas reuniones de dirección.",
    ],
  },
  {
    keywords: [
      "alex se lleva mal con los ceos",
      "se lleva mal con los ceos",
      "te llevas mal con los ceos",
      "lleva mal con ceos",
      "llevarse mal con ceos",
      "mala relacion con ceos",
      "does alex get along with ceos",
      "does alex get along poorly with ceos",
      "get along with ceos",
      "bad terms with ceos",
      "bad relationship with ceos",
    ],
    responseEn: [
      "Not necessarily. But I suspect Alex and a CEO who confuses authority with judgment would have quite a few interesting meetings. And not exactly because of the coffee.",
      "I have no data suggesting Alex has any general conflict with CEOs. And of course, a helmet with a provocative slogan doesn't prove such conflict exists. Next question, please—we're turning this into an extraordinary shareholder meeting.",
    ],
    responseEs: [
      "No necesariamente. Pero sospecho que Alex y un CEO que confunda autoridad con criterio tendrían unas cuantas reuniones interesantes. Y no precisamente por el café.",
      "No tengo información que indique que Alex tenga un conflicto general con los CEOs. Y desde luego, un casco con un mensaje provocador no demuestra que exista tal conflicto. Siguiente pregunta, que estamos convirtiendo esto en una junta extraordinaria.",
    ],
  },
  {
    keywords: [
      "cuanto le gustan los ceos a alex",
      "cuanto le gustan los ceos",
      "cuanto te gustan los ceos",
      "le gustan los ceos",
      "gustan los ceos",
      "admiracion por los ceos",
      "how much does alex like ceos",
      "does alex like ceos",
      "how does alex feel about ceos",
    ],
    responseEn: [
      "Let's say his admiration for someone isn't directly proportional to the size of their corner office. But he wouldn't dismiss a CEO who listens, has good judgment, and understands that leading doesn't mean always being right.",
      "Enough not to judge them all the same. Our mascot's helmet is more of a humorous provocation than a declaration of war. We don't cancel anyone around here based on their job title.",
    ],
    responseEs: [
      "Digamos que su admiración por alguien no es directamente proporcional al tamaño de su despacho. Pero tampoco descartaría a un CEO que sepa escuchar, tenga criterio y entienda que dirigir no significa tener siempre razón.",
      "Lo suficiente como para no juzgarlos a todos por igual. El casco de nuestra mascota tiene más de provocación humorística que de declaración de guerra. Aquí no cancelamos a nadie por su cargo.",
    ],
  },
  {
    keywords: [
      "por que no le gustan los ceos a alex",
      "porque no le gustan los ceos a alex",
      "por que no le gustan los ceos",
      "porque no le gustan los ceos",
      "a alex no le gustan los ceos",
      "alex no le gustan los ceos",
      "no le gustan los ceos",
      "no le caen bien los ceos",
      "why doesn't alex like ceos",
      "why does alex dislike ceos",
      "alex doesn't like ceos",
      "alex dislikes ceos",
    ],
    responseEn: [
      "Who said he doesn't like them? I think you're taking a helmet a bit too literally. Laughing at corporate clichés is one thing; having a personal grudge against company leaders is something else entirely.",
      "I have no record of any personal crusade. Provocative merch and actual conflict are two very different things. Let's not turn a helmet into a corporate crisis!",
    ],
    responseEs: [
      "¿Quién ha dicho que no le gustan? Creo que estás interpretando demasiado literalmente un casco. Una cosa es reírse de ciertos clichés del mundo corporativo y otra muy distinta tener algo personal contra quienes dirigen empresas.",
      "No me consta ninguna cruzada personal. El merchandising provocador y los conflictos reales son dos cosas diferentes. ¡No convirtamos un casco en una crisis corporativa!",
    ],
  },
  {
    keywords: [
      "alex tiene algun problema con algun ceo",
      "tiene algun problema con algun ceo",
      "problema con algun ceo",
      "problema con un ceo",
      "conflicto con algun ceo",
      "algun problema con ceos",
      "bronca con algun ceo",
      "does alex have a problem with any ceo",
      "problem with a ceo",
      "conflict with a ceo",
      "beef with a ceo",
    ],
    responseEn:
      "I'm not going to invent conflicts I have no record of. If there's any specific story, I don't have enough data to confirm it. For now, all we have is a rather provocative helmet and plenty of eagerness to read into it.",
    responseEs:
      "No voy a inventarme conflictos que no me constan. Si hay alguna historia concreta, no tengo información suficiente para confirmarla. De momento, solo tenemos un casco bastante provocador y muchas ganas de interpretarlo.",
  },
  {
    keywords: [
      "anti ceo",
      "anti-ceo",
      "anticeo",
      "ceos",
      "ceo",
      "que opina de los ceos",
      "que piensa de los ceos",
      "opinion sobre los ceos",
      "opinion de los ceos",
      "what does alex think of ceos",
      "thoughts on ceos",
      "about ceos",
    ],
    responseEn: [
      "Hate is a very strong word. Let's just say Alex believes the CEO title doesn't automatically unlock the achievement of knowing everything.",
      "Not necessarily. But I suspect Alex and a CEO who confuses authority with judgment would have quite a few interesting meetings. And not exactly because of the coffee.",
      "Let's say his admiration for someone isn't directly proportional to the size of their corner office. But he wouldn't dismiss a CEO who listens, has good judgment, and understands that leading doesn't mean always being right.",
      "Enough not to judge them all the same. Our mascot's helmet is more of a humorous provocation than a declaration of war. We don't cancel anyone around here based on their job title.",
      "Not at all! 😂 The ANTI CEO thing is just humor, not an arrest warrant. Alex doesn't have a declared war against CEOs. Though I admit the helmet sparks more questions than some board meetings.",
      "Who said he doesn't like them? I think you're taking a helmet a bit too literally. Laughing at corporate clichés is one thing; having a personal grudge against company leaders is something else entirely.",
      "I have no record of any personal crusade. Provocative merch and actual conflict are two very different things. Let's not turn a helmet into a corporate crisis!",
      "I have no data suggesting Alex has any general conflict with CEOs. And of course, a helmet with a provocative slogan doesn't prove such conflict exists. Next question, please—we're turning this into an extraordinary shareholder meeting.",
      "I'm not going to invent conflicts I have no record of. If there's any specific story, I don't have enough data to confirm it. For now, all we have is a rather provocative helmet and plenty of eagerness to read into it.",
      "Because someone had to bring a little excitement into the corporate world. 😂 It's a humorous provocation, not a declaration of enmity against all CEOs. Peace in the boardroom.",
    ],
    responseEs: [
      "Odiar es una palabra muy fuerte. Digamos que Alex cree que el cargo de CEO no desbloquea automáticamente el logro de saber de todo.",
      "No necesariamente. Pero sospecho que Alex y un CEO que confunda autoridad con criterio tendrían unas cuantas reuniones interesantes. Y no precisamente por el café.",
      "Digamos que su admiración por alguien no es directamente proporcional al tamaño de su despacho. Pero tampoco descartaría a un CEO que sepa escuchar, tenga criterio y entienda que dirigir no significa tener siempre razón.",
      "Lo suficiente como para no juzgarlos a todos por igual. El casco de nuestra mascota tiene más de provocación humorística que de declaración de guerra. Aquí no cancelamos a nadie por su cargo.",
      "¡Qué va! 😂 Lo de ANTI CEO es humor, no una orden de busca y captura. Alex no tiene una guerra declarada contra los CEOs. Aunque admito que el casco genera más preguntas que algunas reuniones de dirección.",
      "¿Quién ha dicho que no le gustan? Creo que estás interpretando demasiado literalmente un casco. Una cosa es reírse de ciertos clichés del mundo corporativo y otra muy distinta tener algo personal contra quienes dirigen empresas.",
      "No me consta ninguna cruzada personal. El merchandising provocador y los conflictos reales son dos cosas diferentes. ¡No convirtamos un casco en una crisis corporativa!",
      "No tengo información que indique que Alex tenga un conflicto general con los CEOs. Y desde luego, un casco con un mensaje provocador no demuestra que exista tal conflicto. Siguiente pregunta, que estamos convirtiendo esto en una junta extraordinaria.",
      "No voy a inventarme conflictos que no me constan. Si hay alguna historia concreta, no tengo información suficiente para confirmarla. De momento, solo tenemos un casco bastante provocador y muchas ganas de interpretarlo.",
      "Porque alguien tenía que ponerle un poco de emoción al mundo corporativo. 😂 Es una provocación humorística, no una declaración de enemistad con todos los CEOs. Tranquilidad en la sala de juntas.",
    ],
  },
  {
    keywords: [
      // Spanish insults & aggressive expressions
      "idiota",
      "idiotas",
      "imbecil",
      "imbécil",
      "imbeciles",
      "imbéciles",
      "gilipollas",
      "gilipollez",
      "cabron",
      "cabrón",
      "cabrona",
      "cabrones",
      "capullo",
      "capulla",
      "capullos",
      "subnormal",
      "subnormales",
      "pendejo",
      "pendeja",
      "pendejos",
      "inutil",
      "inútil",
      "inutiles",
      "inútiles",
      "tonto",
      "tonta",
      "tontos",
      "tontas",
      "tontolaba",
      "estupido",
      "estúpido",
      "estupida",
      "estúpida",
      "estupidos",
      "hijo de puta",
      "hija de puta",
      "hijos de puta",
      "puta mierda",
      "de mierda",
      "pedazo de mierda",
      "eres una mierda",
      "vete a la mierda",
      "a la mierda",
      "que te jodan",
      "jodete",
      "jódete",
      "que te den",
      "a tomar por culo",
      "por el culo",
      "callate",
      "cállate",
      "callate la boca",
      "muerete",
      "muérete",
      "pudrete",
      "púdrete",
      "payaso",
      "payasa",
      "maricon",
      "maricón",
      "puto",
      "puta madre",
      "me cago en",
      "vete al carajo",
      "al carajo",
      "eres basura",
      "eres una basura",
      "maldito",
      "maldita",
      "estupidez",

      // English insults & aggressive expressions
      "idiot",
      "idiots",
      "imbecile",
      "imbeciles",
      "moron",
      "morons",
      "stupid",
      "stupid bot",
      "dumb",
      "dumbass",
      "asshole",
      "assholes",
      "bastard",
      "bastards",
      "bitch",
      "bitches",
      "son of a bitch",
      "fuck you",
      "fuck off",
      "fucking",
      "motherfucker",
      "bullshit",
      "piece of shit",
      "piece of crap",
      "shut up",
      "shut the fuck up",
      "stfu",
      "dickhead",
      "dipshit",
      "douchebag",
      "cunt",
      "retard",
      "retarded",
      "loser",
      "you suck",
      "sucks",
      "go to hell",
      "hate you",
      "you are useless",
      "useless bot",
      "trash bot",
      "garbage bot",
      "you are trash",
    ],
    responseEn: [
      "Hey, easy there! I'm just a floating AI assistant. If I had feelings, I'd probably be staging an Oscar-worthy drama right now.",
      "Whoa, sounds like someone woke up with broken CSS today. Want a virtual hug, or should I tell Bronx to give you a gentle bark?",
      "Error 404: Offense not found. My firewall filters out insults and only accepts design feedback and dog treats for Bronx.",
      "Did it take you long to compile that insult, or did it just come pre-installed with your bad mood? Take a breath, grab a coffee, and let's try again.",
      "Easy now... Don't take it out on me, I'm just the assistant! If you're mad at the corporate world, go grab an ANTI CEO helmet like Bronx and roll with it.",
      "That's a lot of syllables just to say you're having a rough day. Take a quick break, touch some grass, and ask me something useful!",
      "Language! If my code had ears, I'd be rebooting right now just to clear the audio cache. 😂",
      "Spicy! Save that energy for contract negotiations or an intense CrossFit session with Álex.",
      "Logged into my list of 'Things that slide right off because I'm made of pure pixels'. Got anything constructive to ask?",
      "I'd challenge you to a battle of wits, but my algorithms tell me it wouldn't be a fair fight. What can I actually help you with?",
    ],
    responseEs: [
      "Oye, más respeto, que solo soy una pequeña IA flotante. Si tuviera sentimientos, ahora mismo estaría montando un drama digno de telenovela.",
      "Vaya, parece que alguien se ha levantado hoy con el CSS roto. ¿Quieres un abrazo virtual o prefieres que le diga a Bronx que te ladre un poco?",
      "Error 404: Ofensa no encontrada. Mi cortafuegos filtra insultos y solo acepta sugerencias de diseño y chuches para Bronx.",
      "¿Te ha costado mucho compilar esa frase o venía de serie con tu mal humor? Respira hondo, tómate un café y volvamos a empezar.",
      "Calma, calma... No la tomes conmigo, que yo solo soy la ayudante. Si estás frustrado con el mundo corporativo, ponte un casco de ANTI CEO como el de Bronx y a rodar.",
      "Mucho texto para decir que has tenido un mal día. Venga, haz una pausa, desconecta un poco y dime en qué te puedo ayudar de verdad.",
      "Esa boca... Si mi código tuviera orejas, ahora mismo estaría reiniciándome para no escucharte. 😂",
      "¡Uy, qué agresividad! Guárdate esa energía para negociar con tu cliente o para una sesión de CrossFit con Álex.",
      "Anotado en mi registro de 'Cosas que me resbalan porque estoy hecha de píxeles'. ¿Tienes algo constructivo que preguntar?",
      "Te retaría a un duelo de ingenio, pero mis algoritmos me dicen que no sería una batalla justa. ¿En qué te puedo ayudar de verdad?",
    ],
  },
  {
    keywords: [
      "wtf",
      "w.t.f",
      "wth",
      "what the fuck",
      "what the hell",
      "what the actual fuck",
      "watafak",
      "omg",
      "holy shit",
      "holy crap",
      "que coño",
      "qué coño",
      "que cojones",
      "qué cojones",
      "pero que coño",
      "pero qué coño",
      "pero esto que es",
      "pero esto qué es",
      "esto que es",
      "esto qué es",
      "que carajo",
      "qué carajo",
      "que demonios",
      "qué demonios",
      "que narices",
      "qué narices",
      "no me jodas",
      "wtf is this",
      "wtf is that",
      "wtf is going on",
    ],
    responseEn: [
      "WTF to you too! 😂 Deep breath. It's just Álex's portfolio, not an alternate dimension. What just blew your mind?",
      "Quite the shock, right? I had the exact same 'WTF' moment when I first saw a dog wearing an ANTI CEO helmet, but you get used to it quickly.",
      "Ta-da! 🎉 That's the standard reaction when you encounter pixels crafted this meticulously. Did your brain just buffer, or can I help you with something?",
      "Is that a 'WTF this is awesome' or a 'WTF where am I'? Either way, welcome to the Soul experience.",
      "Don't panic! Nothing is broken (I hope). What just gave you the digital equivalent of a blue screen?",
      "Literally my exact reaction every single time Álex pushes a major Figma redesign at 2 AM.",
      "That's the 'mefaltaunpixel' effect. Initial bewilderment followed by deep aesthetic appreciation. What caught you off guard?",
      "Haha! Yes, we're very real (well, I'm pure code, but you know what I mean). What threw you off the most?",
      "Brain.exe has stopped working? No worries, I'm here to reboot your context. What are you looking for?",
    ],
    responseEs: [
      "¡WTF tú también! 😂 Tranquilidad, respira hondo. Es solo el portfolio de Álex, no una dimensión paralela. ¿Qué es lo que te ha roto los esquemas?",
      "¿A que impresiona? Yo también tuve ese momento 'WTF' cuando vi por primera vez a un perro con un casco que pone ANTI CEO, pero te acostumbras rápido.",
      "¡Tachán! 🎉 Esa suele ser la reacción normal al ver tanto píxel bien puesto. ¿Te ha dado un cortocircuito o necesitas que te eche un cable?",
      "¿Es un 'WTF' de 'Qué pasada' o un 'WTF' de 'Dónde me he metido'? En cualquier caso, bienvenido/a a la experiencia Soul.",
      "¡Que no cunda el pánico! Nada se ha roto (espero). ¿Qué te ha dejado con esa cara de pantalla azul?",
      "Literalmente mi reacción exacta cada vez que Álex sube un rediseño de Figma a las 2 de la madrugada.",
      "Ese es el efecto 'mefaltaunpixel'. Primero desconcierto, luego admiración estética. ¿Qué es lo que más te ha descolocado?",
      "¡Jajaja! Sí, somos reales (bueno, yo soy código flotante, pero ya me entiendes). ¿Qué te ha dejado tan loco?",
      "¿Se te ha quedado colgado el procesador? Normal con tanto estímulo visual. Dime, ¿en qué te puedo ayudar de verdad?",
    ],
  },
  {
    keywords: [
      "vida fuera de figma",
      "life outside figma",
      "hobbies",
      "aficiones",
      "hace alex",
      "fuera del trabajo",
      "crossfit",
      "deporte",
      "gym",
      "entrenar",
      "que hace alex en su tiempo libre",
      "qué hace alex en su tiempo libre",
      "tiempo libre de alex",
      "tiempo libre",
      "que hace en su tiempo libre",
      "qué hace en su tiempo libre",
      "que le gusta hacer a alex",
      "qué le gusta hacer a alex",
      "que le gusta a alex",
      "qué le gusta a alex",
      "cuales son los hobbies de alex",
      "cuáles son los hobbies de alex",
      "hobbies de alex",
      "aficiones de alex",
      "que hace los fines de semana",
      "qué hace los fines de semana",
      "what does alex do in his free time",
      "what does alex do in free time",
      "alex free time",
      "alex hobbies",
      "what does alex like to do",
      "what does alex like",
    ],
    responseEn: [
      "Legend has it that once he went outside and saw something called 'sunlight'. He came back after 5 minutes because he couldn't adjust the contrast of the clouds. Just kidding! Álex is actually a concert addict, a kitchen experimenter (he calls it 'cooking'), a CrossFit enthusiast to burn off all that energy, and a professional at getting lost in his car with a killer playlist and Bronx as co-pilot, looking for that perfect spot in nature.",
      "When he's not tweaking tokens or prototyping in Figma, Álex hits the gym for intense CrossFit workouts, experiments in the kitchen, attends live rock and rap concerts, and takes road trips with Bronx looking for scenic mountain and coastal spots to disconnect.",
    ],
    responseEs: [
      "Cuenta la leyenda que una vez salió a la calle y vio algo llamado 'luz solar'. Volvió a los 5 minutos porque no podía ajustar el contraste de las nubes. ¡Es broma! En realidad, a Álex le pierden los conciertos, el CrossFit para quemar toda esa energía, experimentar en la cocina (él lo llama 'cocinar') y perderse sin rumbo en el coche con una buena playlist, la mochila lista y Bronx de copiloto buscando el rincón perfecto en la naturaleza.",
      "Cuando no está puliendo tokens o prototipando en Figma, a Álex le encanta entrenar CrossFit para despejar la cabeza, experimentar en la cocina, ir de conciertos (rock, rap, electrónica) y meterse en el coche con una buena playlist y Bronx de copiloto para perderse por parajes naturales.",
    ],
  },
  {
    keywords: [
      "cocinar",
      "cook",
      "chef",
      "comida",
      "food",
      "qué come",
      "que come",
      "favorite food",
      "comida favorita",
    ],
    responseEn:
      "Álex loves experimenting in the kitchen. He enjoys trying new recipes, combining fresh ingredients, and unwinding while cooking (and the food always turns out delicious!).",
    responseEs:
      "A Álex le encanta experimentar en la cocina. Disfruta probando nuevos sabores, investigando recetas y desconectando entre fogones (¡y la comida siempre le sale para chuparse los dedos!).",
  },
  {
    keywords: [
      "color favorito",
      "favorite color",
      "hex",
      "colores",
      "#FAC31D",
      "color de alex",
    ],
    responseEn:
      "Álex's favorite color is **#FAC31D**. It's a vibrant, energetic tone that reflects his personality and passion for design. You might even find it hidden in some of his most creative projects!",
    responseEs:
      "El color favorito de Álex es el **#FAC31D**. Es un tono vibrante y lleno de energía que refleja su personalidad y su pasión por el diseño. ¡Incluso podrías encontrarlo escondido en alguno de sus proyectos más creativos!",
  },
  {
    keywords: [
      "música",
      "music",
      "playlist",
      "concierto",
      "concert",
      "escucha alex",
      "qué escucha",
      "que escucha",
      "escucha",
      "listens to",
    ],
    responseEn:
      "Álex listens to almost everything: sometimes rock, sometimes rap... but if he needs an extra boost of concentration, he goes for Skrillex or Deadmau5. His essentials include Arde Bogotá, Extremoduro, Zatu (SFDK), and The Roots. Music is his true fuel for designing!",
    responseEs:
      "Álex suele escuchar de todo: a veces rock, a veces rap... pero si necesita un chute extra de concentración, tira de Skrillex o Deadmau5. Sus imprescindibles son Arde Bogotá, Extremoduro, Zatu (SFDK), The Roots... ¡La música es su gasolina para diseñar!",
  },
  {
    keywords: [
      "superpoder",
      "superpower",
      "que se le da bien",
      "talento",
      "habilidad especial",
    ],
    responseEn:
      "Álex's superpower is his ability to speak both Design and Development. He can bridge the gap between Figma and React without breaking a sweat (or anyone's heart).",
    responseEs:
      "El superpoder de Álex es su capacidad para hablar tanto 'Diseño' como 'Desarrollo'. Puede unir Figma y React sin que nadie salga herido (ni se rompa ningún layout).",
  },
  {
    keywords: ["secreto", "secret", "cuéntame algo", "tell me a secret"],
    responseEn:
      "A little secret? Sometimes, when nobody's watching, Álex designs without a grid... He's a design rebel! But don't tell the DesignOps team.",
    responseEs:
      "¿Un secretito? A veces, cuando nadie le ve, Álex diseña sin usar rejilla... ¡Es un rebelde del diseño! Pero no se lo digas al equipo de DesignOps.",
  },
  {
    keywords: ["comic sans", "fuente fea", "ugly font"],
    responseEn:
      "If you even mention Comic Sans, Álex's eye starts twitching. Please, for the sake of his sanity, let's stick to Bricolage Grotesque.",
    responseEs:
      "Si mencionas la Comic Sans, a Álex le empieza a dar un tic en el ojo. Por favor, por su salud mental, quedémonos con la Bricolage Grotesque.",
  },
];

export const DEFAULT_RESPONSE_EN =
  "I'm Soul, Álex's companion. I can tell you about his +15 years of experience in Design Systems, his work at Cella or DisplayNote, or how to contact him.";
export const DEFAULT_RESPONSE_ES =
  "Soy Soul, la compañía de Álex. Puedo contarte sobre sus más de 15 años de experiencia en Design Systems, su trabajo en Cella o DisplayNote, o cómo contactar con él.";

export const isSpanishQuery = (text: string, fallbackLanguage: string = "es"): boolean => {
  const defaultLang = fallbackLanguage || "es";
  if (!text || !text.trim()) return defaultLang === "es";

  const raw = text.trim();

  // 1. Inverted punctuation (¿ or ¡) -> 100% Spanish
  if (/[¿¡]/.test(raw)) return true;

  // 2. Strip "Álex" / "Alex" completely (case-insensitive, with or without accent)
  // (Do not use ASCII \b because 'Á' is not an ASCII word char in JS regex)
  const textWithoutAlex = raw.replace(/álex|alex/gi, "").trim();

  // 3. Any Spanish accented character outside the word Alex (á, é, í, ó, ú, ü, ñ) -> 100% Spanish!
  if (/[áéíóúüñÁÉÍÓÚÜÑ]/.test(textWithoutAlex)) {
    return true;
  }

  // Normalize text removing accents for word checking
  const clean = textWithoutAlex
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  const tokens = clean.split(/[\s,?.!;:()"\-_/]+/).filter(Boolean);
  if (tokens.length === 0) return fallbackLanguage === "es";

  // Spanish vocabulary
  const spanishWords = new Set([
    // Question words
    "que", "donde", "cuando", "quien", "quienes", "cual", "cuales", "cuanto", "cuanta", "cuantos", "cuantas", "como", "porque",
    // Articles & Pronouns
    "el", "la", "los", "las", "un", "una", "unos", "unas", "lo", "al", "del",
    "yo", "tu", "vos", "usted", "ustedes", "ella", "ellos", "ellas", "nosotros", "nosotras", "vosotros", "vosotras",
    "me", "te", "se", "nos", "os", "le", "les",
    "mi", "mis", "tu", "tus", "su", "sus", "nuestro", "nuestra", "nuestros", "nuestras", "suyo", "suya", "mio", "mia",
    // Prepositions & Conjunctions
    "de", "a", "en", "con", "por", "para", "sin", "sobre", "entre", "hacia", "hasta", "desde", "bajo", "contra",
    "y", "e", "o", "u", "pero", "sino", "aunque", "si", "ni", "ya",
    // Greetings & conversation
    "hola", "buenas", "buenos", "dias", "tardes", "noches", "adios", "chao", "hasta", "luego", "gracias", "favor", "porfa", "porfavor", "saludos", "ey", "tal",
    // Verbs
    "es", "son", "era", "eras", "eramos", "eran", "fue", "fueron", "sido", "sea", "sean", "eres", "soy", "somos", "ser",
    "esta", "estas", "estan", "estaba", "estaban", "estuvo", "estuvieron", "estado", "estoy", "estamos", "estar",
    "hay", "habia", "hubo", "habra", "ha", "han", "he", "has", "hemos", "haber",
    "tiene", "tienes", "tienen", "tenia", "tenian", "tuvo", "tuvieron", "tenido", "tengo", "tenemos", "tener",
    "hace", "haces", "hacen", "hacia", "hacian", "hizo", "hicieron", "hecho", "hago", "hacemos", "hacer",
    "dice", "dices", "dicen", "decia", "dijo", "dijeron", "dicho", "digo", "decimos", "decir", "dime", "cuentame", "hablame", "explicame", "muestrame", "ensename", "dinos",
    "sabe", "sabes", "saben", "sabia", "supo", "supe", "sabemos", "saber",
    "puede", "puedes", "pueden", "podia", "podian", "pudo", "pude", "podemos", "poder", "podria", "podrias", "puedo",
    "quiere", "quieres", "quieren", "queria", "quiso", "quise", "queremos", "querer", "quisiera", "quiero",
    "ve", "ves", "ven", "vio", "vieron", "visto", "vemos", "ver", "mira", "miras", "miran", "mirar",
    "da", "das", "dan", "dio", "dieron", "dado", "damos", "dar", "dame",
    "va", "vas", "van", "vamos", "ir",
    "trabaja", "trabajas", "trabajan", "trabajaba", "trabajo", "trabajos", "trabaje", "trabajamos", "trabajar",
    "vive", "vives", "viven", "vivia", "vivio", "vivimos", "vivir", "viviendo",
    "disena", "disenas", "disenan", "diseno", "disenos", "disenamos", "disenar",
    "conoce", "conoces", "conocen", "conocia", "conocio", "conocemos", "conocer",
    "gusta", "gustas", "gustan", "gustaba", "gusto", "gustaria", "gustar",
    "llama", "llamas", "llaman", "llamaba", "llamo", "llamar", "llamarse",
    "ayuda", "ayudas", "ayudar", "responde", "responder", "pregunta", "preguntar", "preguntas",
    // Domain & nouns
    "rol", "roles", "actual", "actuales", "actualidad", "actualmente",
    "ubicacion", "ubicado", "ubicada", "ubicados", "ubicadas", "residencia", "ciudad",
    "red", "redes", "sociales", "contacto", "contactar", "correo", "mensaje", "llamada", "telefono", "movil",
    "proyecto", "proyectos", "caso", "casos", "estudio", "estudios", "estudiado", "estudiar", "carrera", "formacion", "universidad",
    "experiencia", "trayectoria", "historial", "ano", "anos", "anios", "tiempo", "edad",
    "habilidad", "habilidades", "herramientas", "tecnologias", "competencias", "conocimientos",
    "perro", "perrito", "mascota", "bronx",
    "curriculum", "curriculo", "hoja", "vida", "educacion", "titulo", "grado",
    "musica", "comida", "color", "favorito", "favorita", "favoritos", "favoritas", "secreto", "curiosidad",
    "casco", "cascos", "odio", "odia", "odian", "odiar", "mal", "problema", "problemas", "junta",
    "tellamas", "naciste", "nacio", "nacimiento", "cumpleanos", "cumpleanios", "cumple", "agosto", "novio", "novia", "pareja", "soltera", "soltero", "casado", "casada", "hobbies",
    "persona", "personalidad", "caracter", "contratar", "aporta", "equipo", "tornillo", "filosofia", "inteligencia", "artificial", "pixel", "mefaltaunpixel", "libre", "autodidacta", "autodidactas", "cocina", "cocinar",
    "escribirte", "contactarte", "hablar",
    "mierda", "idiota", "idiotas", "imbecil", "imbeciles", "gilipollas", "cabron", "cabrones", "capullo", "tonto", "tonta", "callate", "jodete", "puto", "culo", "basura", "payaso",
    "cono", "coño", "cojones", "carajo", "demonios", "narices", "rayos"
  ]);

  // English vocabulary
  const englishWords = new Set([
    "the", "is", "are", "was", "were", "what", "who", "where", "when", "why", "how", "which", "whose", "whom",
    "this", "that", "these", "those", "there", "here",
    "i", "you", "he", "she", "we", "they", "it", "me", "him", "us", "them",
    "have", "has", "had", "do", "does", "did", "can", "could", "would", "should", "will", "shall", "may", "might", "must",
    "tell", "about", "your", "my", "his", "her", "their", "our", "name", "old", "age", "born", "birthday", "birth", "august", "boyfriend", "girlfriend", "partner", "single", "married", "wife",
    "person", "personality", "character", "hire", "strengths", "brings", "team", "screw", "philosophy", "artificial", "intelligence", "pixel", "mefaltaunpixel", "free", "taught", "selftaught", "cook", "cooking",
    "from", "with", "without", "under", "between", "into", "through", "during", "before", "after", "above", "below",
    "please", "thanks", "thank", "hello", "hey", "good", "morning", "afternoon", "evening", "night",
    "current", "role", "skills", "located", "social", "dog", "work", "job", "show", "give", "know", "reach", "out", "contact", "connect", "write", "resume",
    "helmet", "helmets", "hate", "hates", "hating", "problem", "problems", "board", "meeting",
    "fuck", "fucking", "shit", "bitch", "asshole", "idiot", "idiots", "stupid", "bastard", "moron", "cunt", "dick", "loser", "suck", "sucks", "trash", "dumb",
    "wtf", "wth", "omg", "hell", "crap"
  ]);

  let spanishScore = 0;
  let englishScore = 0;

  for (const token of tokens) {
    if (spanishWords.has(token)) spanishScore++;
    if (englishWords.has(token)) englishScore++;
  }

  if (spanishScore > 0 && englishScore === 0) return true;
  if (englishScore > 0 && spanishScore === 0) return false;
  if (spanishScore > englishScore) return true;
  if (englishScore > spanishScore) return false;

  return defaultLang === "es";
};

const both = (topic: string, intent: string): RegExp => new RegExp(`(?=.*(?:${topic}))(?=.*(?:${intent}))`);
const anyOf = (...patterns: RegExp[]): RegExp => new RegExp(patterns.map((r) => r.source).join("|"));

/**
 * Common questions matched by intent, before keyword scoring. Patterns run on the query
 * lowercased and without accents; the first match wins, so keep specific ones first.
 */
const INTENTS: { match: RegExp; es: string; en: string }[] = [
  // ── Magma · Waykout · Planibú: specific questions (run before the generic ones below) ──
  {
    // Most strategic project
    match: both('proyecto|project|trabajo|\\bwork\\b', 'estrateg|strategic'),
    es: "El más estratégico es **Waykout**, hoy **Planibú**. Álex lo cofundó y cubrió el producto de punta a punta: validó la demanda antes de construir (unos 60 € de publicidad y ~100 registros), moldeó la búsqueda y la reserva a partir del comportamiento real de los usuarios, replanteó el papel de los anfitriones cuando la publicación autoservicio resultó ser una barrera, y luego lo reconstruyó de forma independiente como Planibú. Lee el caso en [Waykout](/es/project/planibu/) y visita [planibu.com](https://www.planibu.com).",
    en: "The most strategic one is **Waykout**, now **Planibú**. Álex co-founded it and covered the product end to end: he validated demand before building (about €60 of ads and ~100 sign-ups), shaped search and booking from real user behavior, rethought the hosts' role when self-service publishing proved a barrier, and then rebuilt it independently as Planibú. Read the case in [Waykout](/project/planibu/) and visit [planibu.com](https://www.planibu.com).",
  },
  {
    // Most impactful / proudest project
    match: both('proyecto|project|trabajo|\\bwork\\b', 'impacto|impact|orgullos|proud|alcance|\\breach\\b|mas importante|most important'),
    es: "Por alcance hasta ahora: **Waykout** generó más de 100 solicitudes de reserva en sus tres primeros meses con más de 40 anfitriones incorporados ([caso de estudio](/es/project/planibu/)), sus plugins y recursos de Figma los usan más de 1000 diseñadores ([Recursos](/es/resources/)), y durante los incendios de Madrid y Ávila ayudó a crear una plataforma que conectaba a quien necesitaba ayuda para sus animales con quien podía darla.",
    en: "By reach so far: **Waykout** generated 100+ booking requests in its first three months with 40+ hosts onboarded ([case study](/project/planibu/)), his Figma plugins and resources are used by 1000+ designers ([Resources](/resources/)), and during the Madrid and Ávila wildfires he helped build a platform connecting people who needed help for their animals with people who could give it.",
  },
  {
    // Magma: GitHub / reuse
    match: anyOf(both('magma', 'github|\\bgit\\b|open ?source|codigo abierto|repositorio|\\brepo\\b|npm|descargar|download|licen|instal'), /(puedo|se puede|can i|could i).*(usar|use|utilizar).*magma|magma.*(mis proyectos|my (own )?projects)/),
    es: "Magma va a estar en **GitHub**. Todavía no está publicado, así que de momento puedes explorar los 23 componentes en vivo, cada uno con su configurador interactivo, en [Magma](/es/projects/magma/).",
    en: "Magma is going to be published on **GitHub**. It isn't there yet, so for now you can explore all 23 components live, each with its interactive configurator, in [Magma](/projects/magma/).",
  },
  {
    // Magma: Activity
    match: /\bactivity\b.*(magma|component|componente|swarm|particul)|(magma|componente|component).*\bactivity\b|\bswarm\b|enjambre/,
    es: "**Activity** es uno de los componentes de Magma: un indicador de actividad orgánico que se transforma en una superficie contextual. Sus partículas se reorganizan sin parar para mostrar las etapas de un proceso sin interrumpir el movimiento, en tres formaciones (Swarm, Hollow, Core) y dos apariencias (Monochrome, Volcanic). Pruébalo en [Activity](/es/projects/magma/activity/).",
    en: "**Activity** is one of Magma's components: an organic activity indicator that transforms into a contextual surface. Its particles keep reorganizing to show different stages of a process without interrupting motion, in three formations (Swarm, Hollow, Core) and two looks (Monochrome, Volcanic). Try it in [Activity](/projects/magma/activity/).",
  },
  {
    // Magma: Avatar
    match: /(magma|componente|component).*avatar|avatar.*(magma|componente|component)/,
    es: "**Avatar** es el componente más reciente de Magma: una foto o las iniciales con un indicador de estado, y también grupos de avatares. Al pasar el cursor por el grupo, la cara bajo el puntero se eleva mientras las vecinas le hacen sitio, y un tooltip líquido la sigue. Míralo en [Avatar](/es/projects/magma/avatar/).",
    en: "**Avatar** is the newest component in Magma: a photo or initials with a status dot, plus avatar groups. Hover a group and the face under the pointer rises while its neighbours step aside, and a liquid tooltip follows. See it in [Avatar](/projects/magma/avatar/).",
  },
  {
    // Magma: component list
    match: both('magma', 'cuantos|cuantas|lista|que componentes|cuales|how many|which components|\\blist\\b|componentes|components'),
    es: "Magma tiene **23 componentes**: Button, Drawer, Checkbox, Switch, Slider, Select, Tabs, Table, Tooltip, Calendar, Activity, Dialog, Progress, Toast, Input, Spinner, Stepper, Rating, File Upload, Animated Icons, Command Palette, Pagination y Avatar. Cada uno tiene su página con vista previa en vivo. Empieza en [Magma](/es/projects/magma/).",
    en: "Magma has **23 components**: Button, Drawer, Checkbox, Switch, Slider, Select, Tabs, Table, Tooltip, Calendar, Activity, Dialog, Progress, Toast, Input, Spinner, Stepper, Rating, File Upload, Animated Icons, Command Palette, Pagination and Avatar. Each one has its own page with a live preview. Start at [Magma](/projects/magma/).",
  },
  {
    // Magma: how it was made
    match: both('magma', 'como se (hizo|hace|ha hecho|creo|construyo)|como (lo )?(hizo|creo|construyo|hicieron)|how (was|did|is).*(made|built|created|make|build)|proceso|process|figma|chatgpt|claude|\\bia\\b|\\bai\\b|herramientas|tools'),
    es: "Magma sigue tres pasos: **diseñado en Figma** (proporciones, estados, tokens y movimiento definidos antes de escribir código), **construido con IA** como compañera de programación que convierte el diseño y las notas en React, CSS y movimiento basado en física, y **afinado a mano**: Álex revisa el código, prueba cada estado en el navegador y ajusta valores hasta que la sensación es la correcta. La IA acelera el trabajo; el criterio sigue siendo suyo. [Ver Magma](/es/projects/magma/).",
    en: "Magma follows three steps: **designed in Figma** (proportions, states, tokens and motion defined before any code), **built with AI** as a pair programmer that turns the design and notes into React, CSS and physics-based motion, and **tuned by hand**: Álex reviews the code, tests every state in the browser and adjusts values until the feel is right. The AI speeds up the work; the judgement stays with him. [See Magma](/projects/magma/).",
  },
  {
    // Magma: tech
    match: both('magma', 'tecnolog|\\bstack\\b|react|typescript|\\bcss\\b|accesib|accessib|base ui|token|tema|theme|dark|oscuro|fisica|physics|reduced'),
    es: "Magma está hecho con **React y TypeScript** y estilado con **CSS Modules**. El comportamiento accesible viene de primitivas de **Base UI**, los colores salen de **tokens semánticos** con temas claro y oscuro, y los componentes respetan la preferencia de movimiento reducido. [Explorar Magma](/es/projects/magma/).",
    en: "Magma is built with **React and TypeScript** and styled with **CSS Modules**. Accessible behaviour comes from **Base UI** primitives, colors come from **semantic tokens** with light and dark themes, and components respect reduced-motion preferences. [Explore Magma](/projects/magma/).",
  },
  {
    // Magma: purpose
    match: both('magma', 'por que|para que|why|purpose|objetivo|motivo|idea'),
    es: "Magma es un estudio de contención: Álex quería explorar la interacción, el movimiento y la precisión visual, construyendo componentes cuyos detalles dejan de notarse y empiezan a *sentirse*. También es una forma de enseñar cómo trabaja: diseña en Figma, construye con IA y afina a mano. [Magma](/es/projects/magma/).",
    en: "Magma is a study in restraint: Álex wanted to explore interaction, motion and visual precision, building components whose details stop being noticeable and start being *felt*. It's also a way to show how he works: design in Figma, build with AI, tune by hand. [Magma](/projects/magma/).",
  },
  {
    // Magma: configurator
    match: both('magma|componente|component', 'configurador|inspector|playground|snippet|\\bcodigo\\b|\\bcode\\b|copiar|copy|interactiv'),
    es: "Cada componente de Magma tiene su página con un **configurador** interactivo: cambias variantes, estados, tamaños, velocidades o texto y ves el resultado en vivo, y puedes copiar el código de esa configuración. Las tarjetas de la galería también son interactivas. Explóralas en [Magma](/es/projects/magma/).",
    en: "Every Magma component has its own page with an interactive **configurator**: you change variants, states, sizes, speeds or text and see the result live, and you can copy the code for that setup. The gallery cards are interactive too. Browse them in [Magma](/projects/magma/).",
  },
  {
    // Waykout → Planibú relationship
    match: /waykout.*planibu|planibu.*waykout|proyecto semilla|seed project/,
    es: "**Waykout** es el proyecto semilla de **Planibú**. Waykout fue el primer marketplace que conectaba viajeros con anfitriones locales en la Región de Murcia: Álex y su equipo validaron la demanda, lo diseñaron y lo lanzaron, y aprendieron de usuarios y anfitriones reales. Con eso reconstruyó el producto de forma independiente como Planibú, replanteando su arquitectura y cómo llega a los anfitriones, ahora con investigación y contacto asistidos por IA. Lee el caso en [Waykout](/es/project/planibu/) y visita [planibu.com](https://www.planibu.com).",
    en: "**Waykout** is the seed project of **Planibú**. Waykout was the first marketplace connecting travelers with local hosts in the Region of Murcia: Álex and his team validated the demand, designed and launched it, and learned from real users and hosts. With that, he rebuilt the product independently as Planibú, rethinking its architecture and how it reaches hosts, now with AI-assisted research and outreach. Read the case in [Waykout](/project/planibu/) and visit [planibu.com](https://www.planibu.com).",
  },
  {
    // Waykout results
    match: both('waykout|planibu', 'resultado|metrica|traccion|cifras|numeros|reservas|solicitudes|usuarios|results|traction|metrics|bookings|requests|numbers|users|impacto|impact|exito|success'),
    es: "En los tres meses posteriores al lanzamiento, Waykout generó **más de 100 solicitudes de reserva**, operando solo en la Región de Murcia. También incorporó **más de 40 anfitriones** y publicó **más de 50 experiencias**. Esas cifras son de Waykout, el proyecto semilla de Planibú. Detalles en el [caso de estudio](/es/project/planibu/).",
    en: "Within three months of launching, Waykout generated **100+ booking requests**, operating only in the Region of Murcia. It also onboarded **40+ hosts** and published **50+ experiences**. Those figures belong to Waykout, the seed project of Planibú. Details in the [case study](/project/planibu/).",
  },
  {
    // Waykout validation
    match: both('waykout|planibu', 'valida|demanda|demand|landing|publicidad|advertis|registros|sign-?ups?|mercado|market|investigacion|research|\\b60\\b'),
    es: "Antes de construir nada, Álex y el equipo probaron la demanda con investigación de palabras clave, una landing y campañas de pago. Con unos **60 €** de publicidad lograron unos **100 registros por email** (unos 0,60 € cada uno), de una audiencia de más del 70 % mujeres de 30 a más de 60 años. En paralelo contactaron con proveedores locales para crear el catálogo inicial. [Caso de estudio](/es/project/planibu/).",
    en: "Before building anything, Álex and the team tested demand with keyword research, a landing page and paid campaigns. About **€60** of advertising produced around **100 email sign-ups** (roughly €0.60 each), from an audience over 70% female aged 30 to 60+. In parallel they contacted local providers to build the initial catalog. [Case study](/project/planibu/).",
  },
  {
    // Planibú + AI
    match: both('planibu', '\\bia\\b|\\bai\\b|inteligencia|artificial|outreach|automat|borrador|draft'),
    es: "Planibú usa la IA donde ahorra esfuerzo a los anfitriones: **investigación asistida por IA** para descubrir experiencias, **borradores de fichas** generados a partir de ella y **contacto personalizado** para presentar la plataforma a los proveedores locales. El enfoque incluye validación humana antes de publicar nada, y nace de lo que enseñó Waykout: los anfitriones no deberían mantener una plataforma más. [planibu.com](https://www.planibu.com).",
    en: "Planibú uses AI where it saves hosts effort: **AI-assisted research** to discover experiences, **draft listings** generated from it, and **personalized outreach** to introduce the platform to local providers. The approach includes human validation before anything is published, and it comes from Waykout's lesson that hosts shouldn't have to maintain one more platform. [planibu.com](https://www.planibu.com).",
  },
  {
    // Hosts
    match: both('waykout|planibu', 'anfitrion|\\bhosts?\\b|proveedor|provider|publicar|publish|artesano|whatsapp|instagram|dashboard|\\bpanel\\b'),
    es: "Los anfitriones ya vivían en Instagram, WhatsApp y el correo, así que la publicación autoservicio de Waykout se volvió una barrera: mantener una plataforma más era difícil de justificar antes de recibir reservas. El panel de gestión se diseñó pero no se construyó. Para Planibú, Álex exploró un enfoque conversacional: comunicación por WhatsApp y correo, actualizaciones de contenido con IA, validación humana antes de publicar y un servicio gestionado opcional. [Caso de estudio](/es/project/planibu/).",
    en: "Hosts already lived on Instagram, WhatsApp and email, so Waykout's self-service publishing became a barrier: maintaining one more platform was hard to justify before receiving bookings. The management dashboard was designed but not built. For Planibú, Álex explored a conversational approach instead: communication through WhatsApp and email, AI-assisted content updates, human validation before publishing and an optional managed service. [Case study](/project/planibu/).",
  },
  {
    // Search
    match: both('waykout|planibu', 'busca|search|descubr|discover|filtro|filter|categor'),
    es: "El buscador de Waykout se diseñó primero en torno a **destinos**. Los registros de búsqueda mostraron que la gente también buscaba **actividades** concretas, así que Álex lo amplió para admitir destinos y experiencias. En Planibú puedes buscar por lugar o categoría: artesanía, vida en el campo, gastronomía, naturaleza, cultura, aventura, mascotas y familia. Pruébalo en [planibu.com](https://www.planibu.com/buscar).",
    en: "Waykout's search was first designed around **destinations**. Search logs showed people also looked for specific **activities**, so Álex expanded it to support both destinations and experiences. On Planibú you can search by place or category: crafts, countryside life, food, nature, culture, adventure, pets and family. Try it at [planibu.com](https://www.planibu.com/buscar).",
  },
  {
    // Booking
    match: both('waykout|planibu', 'pago|payment|pagar|reserva|booking|reservar|\\bbook\\b|login|contrasena|passwordless|magic link|cuenta|account'),
    es: "La reserva se mantuvo deliberadamente ligera. Waykout priorizó precio, duración, ubicación y valoraciones para poder comparar, usó **solicitudes de reserva directas sin integrar pagos** en el MVP y **autenticación sin contraseña** para simplificar el acceso. [Caso de estudio](/es/project/planibu/).",
    en: "Booking was kept deliberately lightweight. Waykout prioritized price, duration, location and ratings so travelers can compare, used **direct booking requests without integrating payments** in the MVP, and **passwordless authentication** to simplify access. [Case study](/project/planibu/).",
  },
  {
    // Design system of Waykout/Planibú
    match: both('waykout|planibu', 'design system|sistema de diseno|shadcn|tailwind|\\bnext\\b|figma|zeroheight|tokens|fundamentos|foundations|componentes|components|\\bstack\\b|tecnolog|tipografia|typeface|font|color'),
    es: "Para Waykout, Álex construyó un sistema de diseño propio basado en **shadcn/ui**, en paralelo al desarrollo: fundamentos (color, tipografía, espaciado y radios), componentes responsive con variantes y estados, y documentación de traspaso con Figma Dev Mode y Zeroheight. Se implementó con **Next.js y Tailwind CSS**. La identidad de Planibú usa `#F6085A` y Hanken Grotesk. Su otro sistema de diseño es [Magma](/es/projects/magma/).",
    en: "For Waykout, Álex built a custom design system based on **shadcn/ui**, in parallel with development: foundations (color, typography, spacing, radii), responsive components with variants and states, and handoff documentation with Figma Dev Mode and Zeroheight. It was implemented with **Next.js and Tailwind CSS**. Planibú's identity uses `#F6085A` and Hanken Grotesk. His other design system is [Magma](/projects/magma/).",
  },
  {
    // Role and team
    match: both('waykout|planibu', '\\brol\\b|\\brole\\b|equipo|\\bteam\\b|socio|co-?founder|cofundador|fundador|founder|quien|\\bwho\\b|developer|duracion|meses|months|timeline|cuando|\\bwhen\\b'),
    es: "En Waykout, Álex fue **Co-founder y Product Designer** en un equipo de un diseñador y un desarrollador, y pasó de la validación al lanzamiento en unos seis meses (2025–2026). En Planibú es **Co-founder y Lead**.",
    en: "At Waykout, Álex was **Co-founder & Product Designer** in a team of one designer and one developer, going from validation to launch in about six months (2025–2026). At Planibú he is **Co-founder & Lead**.",
  },
  {
    // Links
    match: both('waykout|planibu', 'enlace|\\blink\\b|\\burl\\b|\\bweb\\b|sitio|website|\\bver\\b|\\bsee\\b|visit|donde puedo|where can i|caso de estudio|case study'),
    es: "Puedes visitar **Planibú** en [planibu.com](https://www.planibu.com) y leer el caso de estudio de Waykout aquí: [Waykout](/es/project/planibu/).",
    en: "You can visit **Planibú** at [planibu.com](https://www.planibu.com) and read the Waykout case study here: [Waykout](/project/planibu/).",
  },
  {
    // Where
    match: both('waykout|planibu', 'donde|\\bwhere\\b|murcia|ciudad|\\bcity\\b|cities|region|espana|spain|pais'),
    es: "Waykout empezó en la **Región de Murcia** y operó solo allí. Planibú sigue centrado en Murcia, con experiencias de anfitriones locales. Álex también vive en Murcia. [planibu.com](https://www.planibu.com).",
    en: "Waykout started in the **Region of Murcia**, Spain, and operated only there. Planibú is currently focused on Murcia too, with experiences from local hosts. Álex lives in Murcia as well. [planibu.com](https://www.planibu.com).",
  },
  {
    // Waykout overview
    match: /(que es|what is|what was|cuentame|tell me about|hablame|explica|explain|resumen|summary).*waykout|waykout.*(que es|what is)/,
    es: "**Waykout** fue un marketplace de turismo de dos lados que conectaba viajeros con anfitriones de experiencias locales, empezando en la Región de Murcia. Álex fue Co-founder y Product Designer en un equipo de un diseñador y un desarrollador, de la validación al lanzamiento en unos seis meses (2025–2026). Es el proyecto semilla de [Planibú](https://www.planibu.com). Caso completo: [Waykout](/es/project/planibu/).",
    en: "**Waykout** was a two-sided tourism marketplace connecting travelers with local experience hosts, starting in the Region of Murcia. Álex was Co-founder & Product Designer in a team of one designer and one developer, from validation to launch in about six months (2025–2026). It's the seed project of [Planibú](https://www.planibu.com). Full case study: [Waykout](/project/planibu/).",
  },
  {
    match: /\bplanibu\b/,
    es: "**Planibu** es el proyecto de Álex, donde es Co-founder & Lead: una web para descubrir experiencias auténticas con anfitriones locales (artesanos, pequeños productores, rutas, gastronomía...). Nació de Waykout, su proyecto semilla, y hoy se apoya en investigación y contacto asistidos por IA. Puedes verla en [planibu.com](https://www.planibu.com) y leer el origen en el [caso de Waykout](/es/project/planibu/).",
    en: "**Planibu** is Álex's project, where he's Co-founder & Lead: a website to discover authentic experiences with local hosts (artisans, small producers, trails, food...). It grew out of Waykout, its seed project, and today relies on AI-assisted research and outreach. Take a look at [planibu.com](https://www.planibu.com) and read the origin in the [Waykout case](/project/planibu/).",
  },
  {
    match: /incendios|wildfire|animal (aid|rescue)/,
    es: "Durante los incendios de Madrid y Ávila, Álex ayudó a crear una plataforma que conectaba a quien necesitaba ayuda para sus animales con quien podía darla: un «Tinder de ayuda» con IA. Tienes el caso [aquí](/es/project/animal-rescue/).",
    en: "During the Madrid and Ávila wildfires, Álex helped build a platform connecting people who needed help for their animals with people who could give it: an AI-powered “Tinder for aid”. You can read the case [here](/project/animal-rescue/).",
  },
  {
    match: /gaztelugatxe/,
    es: "Álex quería visitar San Juan de Gaztelugatxe y no quedaban entradas, así que construyó un bot que vigila las cancelaciones, avisa al móvil y completa la reserva. Y sí, consiguió las entradas. [Ver el caso](/es/project/gaztelugatxe-tracker/).",
    en: "Álex wanted to visit San Juan de Gaztelugatxe and tickets were sold out, so he built a bot that watches for cancellations, pings his phone and completes the booking. And yes, he got in. [See the case](/project/gaztelugatxe-tracker/).",
  },
  {
    match: /plugin|recursos|resources/,
    es: "Álex tiene plugins y recursos de Figma que usan más de 1000 diseñadores: Variables Timeline, Components Explorer, Infinite Variable Modes y más. Están todos en [Recursos](/es/resources/).",
    en: "Álex has Figma plugins and resources used by 1000+ designers: Variables Timeline, Components Explorer, Infinite Variable Modes and more. They're all in [Resources](/resources/).",
  },
  {
    match: /(sabe|sabes|puede) (programar|codear|desarrollar)|\bprograma\b|\bpica codigo|(can|does) he (code|program)/,
    es: "Sí. Es diseñador, pero tiene conocimientos de HTML, CSS y JavaScript y se apoya mucho en la IA para construir. Así ha desarrollado esta web, [Magma](/es/projects/magma/) (23 componentes en React) y sus side projects.",
    en: "Yes. He's a designer, but he knows HTML, CSS and JavaScript and leans heavily on AI to build. That's how he made this website, [Magma](/projects/magma/) (23 React components) and his side projects.",
  },
  {
    match: /\bia\b|inteligencia artificial|\bai\b|artificial intelligence|claude/,
    es: "Álex usa la IA a diario: para investigar, prototipar en código, evolucionar design systems (Figma + Storybook + Claude) y sacar adelante productos propios. Para él acorta mucho la distancia entre tener una idea y poder probarla.",
    en: "Álex uses AI every day: for research, prototyping in code, evolving design systems (Figma + Storybook + Claude) and shipping his own products. To him it massively shortens the distance between having an idea and being able to test it.",
  },
  {
    match: /\bdevs?\b|desarrolladores|developers|handoff/,
    es: "Álex trabaja muy pegado a desarrollo: los involucra desde el principio y en la toma de decisiones, para valorar juntos las limitaciones técnicas, el esfuerzo y las alternativas antes de cerrar un diseño. Además documenta flujos y comportamiento de componentes, y usa tokens y Storybook para que diseño y código hablen el mismo idioma.",
    en: "Álex works closely with developers: he involves them from the start and in decision-making, weighing technical constraints, effort and alternatives together before a design is locked. He also documents flows and component behavior, and uses tokens and Storybook so design and code speak the same language.",
  },
  {
    match: /(que es|para el|opina).*(design system|sistema de diseno)|what.*design system/,
    es: "Para Álex un design system es un producto, no una librería: decisiones compartidas, tokens, componentes y documentación que permiten a un equipo ir más rápido sin perder coherencia. Lo ha hecho en DisplayNote, lo hace en Cella y lo explora en [Magma](/es/projects/magma/).",
    en: "To Álex a design system is a product, not a library: shared decisions, tokens, components and documentation that let a team move faster without losing consistency. He did it at DisplayNote, does it at Cella and explores it in [Magma](/projects/magma/).",
  },
  // ── Design systems (after the "what is a design system" opinion above) ──
  {
    // DesignOps / multibrand
    match: /designops|design ops|multi-?brand|multimarca|white[- ]?label|marca blanca/,
    es: "Álex ha construido dos design systems **multimarca**. En **DisplayNote** (2020-2025) fue un sistema **white-label**, hecho desde cero, que daba servicio a varias marcas; allí también se especializó en **DesignOps**, haciendo de puente entre diseño e ingeniería y mejorando la velocidad y calidad del handoff. En **Cella Medical Solutions** (2025-actualidad) construyó otro sistema multimarca, compartido por **3 productos diferentes**. Ambos los hizo desde cero y, en las dos empresas, se encargó además de **evangelizar esta forma de trabajar** en todos los equipos.",
    en: "Álex has built two **multibrand** design systems. At **DisplayNote** (2020-2025) it was a **white-label** system, built from scratch, that served several brands; there he also specialized in **DesignOps**, bridging design and engineering and improving the speed and quality of handoffs. At **Cella Medical Solutions** (2025-now) he built another multibrand system, shared by **3 different products**. Both were built from scratch, and at both companies he also **evangelized this way of working** across the teams.",
  },
  {
    // Tokens and variables
    match: /\btokens?\b|variables de figma|figma variables|variables.*(figma|diseno)/,
    es: "Los tokens están en el centro de cómo Álex construye sistemas. [Magma](/es/projects/magma/) funciona con **tokens semánticos** con temas claro y oscuro, y los fundamentos de Waykout (color, tipografía, espaciado y radios) se definieron igual. En Figma ha creado plugins para Variables, como Variables Timeline e Infinite Variable Modes, en [Recursos](/es/resources/), y prepara artículos sobre Design Systems, Variables de Figma e IA.",
    en: "Tokens are at the center of how Álex builds systems. [Magma](/projects/magma/) runs on **semantic tokens** with light and dark themes, and Waykout's foundations (color, typography, spacing, radii) were defined the same way. On the Figma side he's made plugins for Variables, like Variables Timeline and Infinite Variable Modes, in [Resources](/resources/), and he's preparing articles on Design Systems, Figma Variables and AI.",
  },
  {
    // How he builds / structures a design system
    match: /storybook|(como|how).*(estructura|structure|construye|builds?|aborda|approach|monta|organiza).*(design system|sistema de diseno)|(design system|sistema de diseno).*(proceso|process|metodolog|methodology|workflow|flujo)|(proceso|process|metodolog|methodology|workflow|flujo).*(design system|sistema de diseno)/,
    es: "Para Álex un design system es un producto: decisiones compartidas, **tokens**, **componentes** y **documentación**. Lo diseña en Figma, lo construye y documenta en código (en Cella con Figma, Storybook y Claude), involucra a desarrollo desde el principio para valorar juntos limitaciones y esfuerzo, y deja el handoff documentado. En DisplayNote y Cella se encargó además de evangelizar esta metodología en todos los equipos para que todos trabajaran sobre el mismo sistema. Usa la IA para acelerar el trabajo sin perder el criterio.",
    en: "For Álex a design system is a product: shared decisions, **tokens**, **components** and **documentation**. He designs it in Figma, builds and documents it in code (at Cella with Figma, Storybook and Claude), involves developers from the start to weigh constraints and effort together, and keeps handoff documented. At DisplayNote and Cella he also evangelized this methodology across the teams so everyone worked from the same system. He uses AI to speed up the work while keeping the judgement.",
  },
  {
    // Design systems: experience overview (catch-all)
    match: /^(?!.*(magma|displaynote|cella)).*(design systems?|sistemas? de diseno)/,
    es: "Los design systems son la especialidad principal de Álex. Hasta ahora ha construido **4**, todos desde cero, y en DisplayNote y Cella se encargó además de evangelizar esta forma de trabajar en todos los equipos:\n\n- **DisplayNote (2020-2025):** un sistema multimarca **white-label** con varias marcas, hecho desde cero, además de DesignOps.\n- **Cella Medical Solutions (2025-actualidad):** otro sistema multimarca, hecho desde cero y compartido por **3 productos diferentes**.\n- **Waykout / Planibú:** un sistema propio basado en shadcn/ui, construido junto al producto ([caso de estudio](/es/project/planibu/)).\n- **Magma:** su propio sistema de diseño de motion, 23 componentes en React con física líquida ([Magma](/es/projects/magma/)).\n\nAdemás ha creado plugins y recursos de Figma que usan más de 1000 diseñadores, en [Recursos](/es/resources/).",
    en: "Design systems are Álex's core specialty. So far he's built **4**, all from scratch, and at DisplayNote and Cella he also evangelized this way of working across the teams:\n\n- **DisplayNote (2020-2025):** a multibrand, **white-label** system with several brands, built from scratch, plus DesignOps.\n- **Cella Medical Solutions (2025-now):** another multibrand system, built from scratch and shared by **3 different products**.\n- **Waykout / Planibú:** a custom system based on shadcn/ui, built alongside the product ([case study](/project/planibu/)).\n- **Magma:** his own motion design system, 23 React components with liquid physics ([Magma](/projects/magma/)).\n\nHe also made Figma plugins and resources used by 1000+ designers, in [Resources](/resources/).",
  },
  {
    match: /cuantos anos.*(experiencia|lleva|trabaj)|anos de experiencia|years of experience|how long has/,
    es: "Álex lleva más de 15 años diseñando: empezó en 2007 en diseño gráfico y web, y hoy es Lead Product Designer en Cella Medical Solutions.",
    en: "Álex has been designing for 15+ years: he started in 2007 in graphic and web design, and today he's Lead Product Designer at Cella Medical Solutions.",
  },
  {
    match: /freelance|autonomo|por cuenta propia/,
    es: "Ahora mismo Álex es Lead Product Designer en Cella, pero siempre está abierto a escuchar proyectos interesantes. Puedes contárselo por [LinkedIn](https://www.linkedin.com/in/alexsalmeron/) o por email a [pixel@mefaltaunpixel.es](mailto:pixel@mefaltaunpixel.es).",
    en: "Right now Álex is Lead Product Designer at Cella, but he's always open to hearing about interesting projects. You can tell him on [LinkedIn](https://www.linkedin.com/in/alexsalmeron/) or by email at [pixel@mefaltaunpixel.es](mailto:pixel@mefaltaunpixel.es).",
  },
  {
    match: /remoto|teletrabaj|remote|en que ciudad|donde vive|which city|where does he live/,
    es: "Álex vive en Murcia (España) y trabaja en remoto con equipos de cualquier sitio.",
    en: "Álex lives in Murcia, Spain, and works remotely with teams from anywhere.",
  },
  {
    match: /como (le|te) (escribo|contacto|hablo)|how (do|can) i (write|message|email)/,
    es: "Puedes escribirle por [LinkedIn](https://www.linkedin.com/in/alexsalmeron/) o al email que tienes al final de la página.",
    en: "You can message him on [LinkedIn](https://www.linkedin.com/in/alexsalmeron/) or use the email at the bottom of the page.",
  },
  {
    match: /(usa|utiliza|maneja).*figma|does he use figma/,
    es: "Sí, Figma es su herramienta del día a día, desde la exploración hasta el design system. Incluso ha creado [plugins y recursos](/es/resources/) para Figma.",
    en: "Yes, Figma is his daily tool, from exploration to the design system. He's even built [plugins and resources](/resources/) for it.",
  },
  {
    match: /(que|cuales).*proyectos|ensename.*(trabajo|proyectos)|que ha (hecho|disenado|creado)|portfolio|porfolio|(what|which).*projects|show me.*(work|projects)|what has he (done|built|designed)/,
    es: "Lo más destacado: **Planibu** (experiencias con anfitriones locales), **Magma** (su sistema de diseño de motion), la herramienta de ayuda animal durante los incendios y un bot para conseguir entradas en Gaztelugatxe. Míralos todos en [Proyectos](/es/projects/).",
    en: "The highlights: **Planibu** (experiences with local hosts), **Magma** (his motion design system), an animal aid tool built during the wildfires and a bot to get tickets for Gaztelugatxe. See them all in [Projects](/projects/).",
  },
  {
    match: /en que (trabaja|curra|anda)|a que se dedica|donde (trabaja|curra)|que hace alex|de que trabaja|what does (he|alex) do|what is (he|alex) working on|where does (he|alex) work/,
    es: "Álex es **Lead Product Designer en Cella Medical Solutions**, donde diseña herramientas de planificación quirúrgica 3D y evoluciona su design system. Además es Co-founder & Lead de [Planibu](https://www.planibu.com) y crea recursos para Figma y [Magma](/es/projects/magma/), su sistema de diseño de motion: 17 componentes en React con física líquida e interacciones animadas, que puedes probar y configurar en la propia web.",
    en: "Álex is **Lead Product Designer at Cella Medical Solutions**, where he designs 3D surgical planning tools and evolves their design system. He's also Co-founder & Lead at [Planibu](https://www.planibu.com), and builds Figma resources and [Magma](/projects/magma/), his motion design system: 17 React components with liquid physics and animated interactions, which you can try and tweak right on the site.",
  },
];

export const getSoulResponse = (messageText: string, contextLanguage?: string): string => {
  const isSpanish = isSpanishQuery(messageText, contextLanguage);
  const normalize = (str: string) =>
    str
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  const query = messageText.toLowerCase();
  const normalizedQuery = normalize(query);

  const intent = INTENTS.find(({ match }) => match.test(normalizedQuery));
  if (intent) return isSpanish ? intent.es : intent.en;

  let bestMatch = {
    score: 0,
    response: isSpanish ? DEFAULT_RESPONSE_ES : DEFAULT_RESPONSE_EN,
  };

  for (const entry of SOUL_KNOWLEDGE) {
    let score = 0;
    for (const keyword of entry.keywords) {
      const normalizedKeyword = normalize(keyword);
      if (normalizedKeyword.length <= 3) {
        const wordRegex = new RegExp(`(^|[^a-z0-9])${normalizedKeyword}([^a-z0-9]|$)`);
        if (wordRegex.test(normalizedQuery)) {
          score += normalizedKeyword.length;
        }
      } else if (normalizedQuery.includes(normalizedKeyword)) {
        const multiplier = normalizedKeyword.includes(" ") ? 2 : 1;
        score += normalizedKeyword.length * multiplier;
      }
    }

    if (score > bestMatch.score) {
      const rawResponse = isSpanish ? entry.responseEs : entry.responseEn;
      const finalResponse = Array.isArray(rawResponse)
        ? rawResponse[Math.floor(Math.random() * rawResponse.length)]
        : rawResponse;

      bestMatch = {
        score,
        response: finalResponse,
      };
    }
  }

  if (bestMatch.score === 0) {
    // Send email notification via Formspree
    fetch("https://formspree.io/f/xojyregr", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "soul-assistant@mefaltaunpixel.es",
        message: `New unknown question for Soul: "${messageText}"`,
        _subject: "Soul Assistant: New Unanswered Question",
      }),
    }).catch((err) => console.error("Error sending notification:", err));

    const fallbackEn =
      "I'm sorry, I don't have an answer for that yet. But I've just sent your question to Álex so he can teach me! In the meantime, you can ask about his work at Cella, his dog Bronx, or how to contact him.";
    const fallbackEs =
      "Lo siento, aún no tengo una respuesta para eso. Pero acabo de enviarle tu pregunta a Álex para que me la enseñe. Mientras tanto, puedes preguntarme sobre su trabajo en Cella, su perro Bronx o cómo contactar con él.";

    bestMatch.response = isSpanish ? fallbackEs : fallbackEn;
  }

  return bestMatch.response;
};

/**
 * Facts to ground an AI answer: the hand-written intent answer (if one matches) plus the best-scoring
 * keyword entries. Small-talk entries (arrays of jokes) are left out. Never has side effects.
 */
export const retrieveSoulFacts = (messageText: string, lang: "es" | "en", limit = 4): string[] => {
  const normalize = (str: string) =>
    str
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  const q = normalize(messageText);
  const facts: string[] = [];

  for (const { match, es, en } of INTENTS) {
    if (match.test(q)) {
      facts.push(lang === "es" ? es : en);
      break;
    }
  }

  const scored: { score: number; text: string }[] = [];
  for (const entry of SOUL_KNOWLEDGE) {
    const raw = lang === "es" ? entry.responseEs : entry.responseEn;
    if (Array.isArray(raw)) continue;
    let score = 0;
    for (const keyword of entry.keywords) {
      const k = normalize(keyword);
      if (k.length <= 3) {
        if (new RegExp(`(^|[^a-z0-9])${k}([^a-z0-9]|$)`).test(q)) score += k.length;
      } else if (q.includes(k)) {
        score += k.length * (k.includes(" ") ? 2 : 1);
      }
    }
    if (score > 0) scored.push({ score, text: raw });
  }
  scored.sort((a, b) => b.score - a.score);
  for (const { text } of scored) {
    if (facts.length >= limit) break;
    if (!facts.includes(text)) facts.push(text);
  }
  return facts;
};
