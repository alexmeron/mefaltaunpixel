/// <reference types="@cloudflare/workers-types" />

export default {
  async fetch(request: Request, env: any): Promise<Response> {
    const url = new URL(request.url);

    // Redirección 301 permanente para rutas heredadas con /en/
    if (url.pathname.startsWith('/en/') || url.pathname === '/en') {
      const cleanPath = url.pathname.replace(/^\/en(\/|$)/, '/') || '/';
      const redirectUrl = new URL(cleanPath + url.search, url.origin);
      return Response.redirect(redirectUrl.toString(), 301);
    }

    // Para el resto de rutas, servir assets estáticos
    // @ts-ignore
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
      // @ts-ignore
      response = await env.ASSETS.fetch(newRequest);

      // Si aún así no existe, servir el index.html raíz como SPA fallback
      if (response.status === 404) {
        const rootIndexUrl = new URL('/index.html', url.origin);
        const rootRequest = new Request(rootIndexUrl, request);
        // @ts-ignore
        response = await env.ASSETS.fetch(rootRequest);
      }
    }

    return response;
  }
};
