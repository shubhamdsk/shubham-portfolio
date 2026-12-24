export default {
  async fetch(request, env) {
    const assetResponse = await env.ASSETS.fetch(request);

    if (assetResponse.status !== 404) {
      return assetResponse;
    }

    const url = new URL(request.url);
    const hasFileExtension = /\.[a-zA-Z0-9]+$/.test(url.pathname);
    const acceptHeader = request.headers.get('Accept') ?? '';
    const isNavigation =
      (request.method === 'GET' || request.method === 'HEAD') &&
      !hasFileExtension &&
      (request.headers.get('Sec-Fetch-Mode') === 'navigate' ||
        acceptHeader.includes('text/html'));

    if (isNavigation) {
      return env.ASSETS.fetch(
        new Request(new URL('/index.html', url), {
          method: request.method,
          headers: request.headers,
        }),
      );
    }

    return assetResponse;
  },
};
