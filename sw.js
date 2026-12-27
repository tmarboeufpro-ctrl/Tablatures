self.addEventListener("fetch", e => {
  e.respondWith(caches.open("tabs-v1").then(async cache => {
    try {
      const reponse = await fetch(e.request);
      cache.put(e.request, reponse.clone());
      return reponse;
    } catch {
      return cache.match(e.request);
    }
  }));
});
