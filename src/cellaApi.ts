/**
 * Where the access-request API lives. The public site (GitHub Pages) cannot run server code, so there
 * the form calls the Worker; on the Worker itself, and when running `wrangler dev`, calls stay same-origin.
 */
const WORKER_ORIGIN = 'https://mefaltaunpixel.taghoner.workers.dev';
const PUBLIC_HOSTS = ['mefaltaunpixel.es', 'www.mefaltaunpixel.es'];

export const cellaApi = (path: string): string =>
  typeof window !== 'undefined' && PUBLIC_HOSTS.includes(window.location.hostname) ? WORKER_ORIGIN + path : path;
