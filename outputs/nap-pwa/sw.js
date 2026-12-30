const CACHE_NAME = "soneca-pwa-20261230-v4";
const ASSETS = [
  "./",
  "./index.html",
  "./vendor/fontawesome/css/all.min.css?v=1",
  "./vendor/fontawesome/webfonts/fa-solid-900.woff2",
  "./vendor/fontawesome/webfonts/fa-solid-900.ttf",
  "./vendor/fontawesome/webfonts/fa-regular-400.woff2",
  "./vendor/fontawesome/webfonts/fa-regular-400.ttf",
  "./vendor/fontawesome/webfonts/fa-brands-400.woff2",
  "./vendor/fontawesome/webfonts/fa-brands-400.ttf",
  "./vendor/fontawesome/webfonts/fa-v4compatibility.woff2",
  "./vendor/fontawesome/webfonts/fa-v4compatibility.ttf",
  "./styles.css?v=20261222.v1",
  "./theme-lilac.css?v=20261230.v4",
  "./sleep-calculations.js?v=20260922.7",
  "./baby-age.js?v=20260928.5",
  "./pumping-calculations.js?v=20260928.3",
  "./stock-pots.js?v=20260928.3",
  "./meal-menu.js?v=20261207.v3",
  "./food-catalog.js?v=20261127.v1",
  "./meal-schedule.js?v=20261207.v1",
  "./adaptive-sleep.js?v=20261207.v4",
  "./medications.js?v=20261222.v1",
  "./app.js?v=20261230.v4",
  "./manifest.webmanifest?v=20261230.v4",
  "./icon.svg?v=20261230.v4",
  "./apple-touch-icon.png?v=20261230.v4",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
    ))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);

  if (url.pathname.startsWith("/api/push/")) {
    event.respondWith(
      fetch(event.request, { cache: "no-store" })
        .catch(() => new Response(JSON.stringify({
          ok: false,
          error: "Servidor de push remoto indisponivel. Avisos locais podem continuar funcionando."
        }), {
          status: 503,
          headers: { "Content-Type": "application/json" }
        }))
    );
    return;
  }

  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(() => caches.match(event.request).then((cached) => cached || caches.match("./index.html")))
    );
    return;
  }

  if (event.request.destination === "script" || event.request.destination === "style" || url.pathname.endsWith("/app.js") || url.pathname.endsWith("/styles.css")) {
    event.respondWith(
      fetch(event.request, { cache: "no-store" })
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") {
    event.waitUntil(self.skipWaiting());
    return;
  }
  if (!event.data || event.data.type !== "notify") return;
  self.registration.showNotification(event.data.title, {
    body: event.data.body,
    icon: "icon.svg",
    badge: "icon.svg",
    tag: event.data.tag || "soneca-alerta"
  });
});

self.addEventListener("push", (event) => {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch {
    payload = { body: event.data ? event.data.text() : "" };
  }

  event.waitUntil(
    self.registration.showNotification(payload.title || "Soneca", {
      body: payload.body || "",
      icon: "icon.svg",
      badge: "icon.svg",
      tag: payload.tag || "soneca-alerta"
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      const visibleClient = clientList.find((client) => "focus" in client);
      if (visibleClient) return visibleClient.focus();
      if (clients.openWindow) return clients.openWindow("./");
      return undefined;
    })
  );
});
