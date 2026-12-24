const files=["./assets/index-8efyjqut.js","./assets/index-DMOytrLt.css","./che.png","./courier.svg","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./vendor/leaflet-license.txt","./vendor/leaflet.css","./vendor/leaflet.js"], release="da658f4b2a334b2b";
const prefix = "che-courier:" + self.registration.scope + ":";
const key = prefix + release;
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open(key)
      .then((c) =>
        c.addAll(files.map((f) => new Request(f, { cache: "reload" }))),
      ),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    (async () => {
      for (const name of await caches.keys())
        if (name.startsWith(prefix) && name !== key) await caches.delete(name);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (event) => {
  const url = event.request.url,
    scope = self.registration.scope;
  if (event.request.method !== "GET" || !url.startsWith(scope)) return;
  const file = url === scope ? "./index.html" : "./" + url.slice(scope.length);
  if (files.includes(file))
    event.respondWith(
      caches
        .open(key)
        .then(async (c) => (await c.match(file)) || fetch(event.request)),
    );
});
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    (async () => {
      const windows = await self.clients.matchAll({ type: "window" });
      const app = windows.find((c) =>
        c.url.startsWith(self.registration.scope),
      );
      if (app) return app.focus();
      return self.clients.openWindow(self.registration.scope);
    })(),
  );
});
