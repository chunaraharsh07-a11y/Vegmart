// Network se hi load karta hai, taaki rate hamesha naye dikhein
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() =>
      new Response('Internet band hai', {headers: {'Content-Type': 'text/plain; charset=utf-8'}})));
  }
});
