/// <reference types="@cloudflare/workers-types" />
import { handleCellaApi, type CellaEnv } from './cella-access';
import { handleSoulApi, type SoulEnv } from './soul-ai';

export default {
  async fetch(request: Request, env: CellaEnv & SoulEnv & { ASSETS: Fetcher }): Promise<Response> {
    const url = new URL(request.url);

    // Soul 2.0: asistente con IA (Workers AI)
    if (url.pathname.startsWith('/api/soul/')) return handleSoulApi(request, env, url);

    // Acceso al caso privado de Cella Medical
    if (url.pathname.startsWith('/api/cella/')) return handleCellaApi(request, env, url);

    // Caso privado: no está prerenderizado, así que se sirve la SPA y se excluye de los buscadores
    if (/^\/(?:es\/)?project\/cella-medical\/?$/.test(url.pathname)) {
      const spa = await env.ASSETS.fetch(new Request(new URL('/', url.origin), request));
      const page = new Response(spa.body, spa);
      page.headers.set('X-Robots-Tag', 'noindex, nofollow');
      return page;
    }

    // 301 permanente: Waykout pasó a llamarse Planibú (también para /en/ y /es/)
    const waykout = url.pathname.match(/^\/(?:(en|es)\/)?project\/waykout\/?$/);
    if (waykout) {
      const prefix = waykout[1] === 'es' ? '/es' : '';
      return Response.redirect(new URL(`${prefix}/project/planibu/${url.search}`, url.origin).toString(), 301);
    }

    // Redirección 301 permanente para rutas heredadas con /en/
    if (url.pathname.startsWith('/en/') || url.pathname === '/en') {
      const cleanPath = url.pathname.replace(/^\/en(\/|$)/, '/') || '/';
      const redirectUrl = new URL(cleanPath + url.search, url.origin);
      return Response.redirect(redirectUrl.toString(), 301);
    }

    // Para el resto de rutas, servir assets estáticos
    let response = await env.ASSETS.fetch(request);

    // Si es el sitemap, forzar Content-Type application/xml
    if (url.pathname === '/sitemap.xml' && response.status === 200) {
      const newResponse = new Response(response.body, response);
      newResponse.headers.set('Content-Type', 'application/xml');
      return newResponse;
    }

    // Implicit index.html resolution para subrutas prerenderizadas
    if (response.status === 404 && !url.pathname.includes('.')) {
      const newUrl = new URL(url.toString());
      if (!newUrl.pathname.endsWith('/')) {
        newUrl.pathname += '/';
      }
      newUrl.pathname += 'index.html';
      const newRequest = new Request(newUrl, request);
      response = await env.ASSETS.fetch(newRequest);

      // Si aún así no existe, servir el index.html raíz como SPA fallback
      if (response.status === 404) {
        const rootIndexUrl = new URL('/index.html', url.origin);
        const rootRequest = new Request(rootIndexUrl, request);
        response = await env.ASSETS.fetch(rootRequest);
      }
    }

    return response;
  }
};
