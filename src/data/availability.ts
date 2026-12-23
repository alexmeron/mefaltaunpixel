/** When Álex can start a new job: the day after his last one at Cella (January 6). The site and Soul read it from here, and it changes by itself on that day. */
const START = Date.parse('2027-01-07T00:00:00+01:00');

const TEXT = {
  es: { before: 'está disponible a partir del 7 de enero de 2027', after: 'tiene disponibilidad inmediata' },
  en: { before: 'is available from January 7, 2027', after: 'is available immediately' },
};

export const canStartNow = (now = Date.now()): boolean => now >= START;

/** Fills the marks in Soul's texts: {{availability}}, and {{until that day|from that day}} for anything else that changes. */
export const fillAvailability = (text: string, lang: 'es' | 'en', now = Date.now()): string =>
  text
    .replaceAll('{{availability}}', TEXT[lang][canStartNow(now) ? 'after' : 'before'])
    .replace(/\{\{([^{}|]*)\|([^{}|]*)\}\}/g, (_, before: string, after: string) => (canStartNow(now) ? after : before));
