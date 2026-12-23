export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    if (request.method !== 'GET' || origin !== env.ALLOWED_ORIGIN) {
      return new Response('Forbidden', { status: 403 });
    }
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/3/')) return new Response('Not found', { status: 404 });
    const target = new URL('https://api.themoviedb.org' + url.pathname + url.search);
    target.searchParams.set('api_key', env.TMDB_KEY);
    const res = await fetch(target);
    const headers = new Headers({
      'Content-Type': res.headers.get('Content-Type') || 'application/json',
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN,
      'Vary': 'Origin'
    });
    return new Response(res.body, { status: res.status, headers });
  }
};
