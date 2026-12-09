const CACHE_VERSION = "v2.11.0";
const CACHE_PREFIX = "hybrid-coach-";
const STATIC_CACHE = `${CACHE_PREFIX}static-${CACHE_VERSION}`;
const RUNTIME_CACHE = `${CACHE_PREFIX}runtime-${CACHE_VERSION}`;

const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./styles/app.css",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon.svg",
  "./img/exercises/assisted_pullup.jpg",
  "./img/exercises/bayesian_cable_curl.jpg",
  "./img/exercises/bulgarian_split_squat.jpg",
  "./img/exercises/cable_lateral_raise.jpg",
  "./img/exercises/cable_shrugs.jpg",
  "./img/exercises/flat_db_press.jpg",
  "./img/exercises/free_barbell_squat.jpg",
  "./img/exercises/hammer_curl.jpg",
  "./img/exercises/hanging_knee_raise.jpg",
  "./img/exercises/hc_jumps.jpg",
  "./img/exercises/hc_lunge.jpg",
  "./img/exercises/hc_plank.jpg",
  "./img/exercises/hc_pullups.jpg",
  "./img/exercises/hc_pushups.jpg",
  "./img/exercises/hc_row.jpg",
  "./img/exercises/incline_barbell_press.jpg",
  "./img/exercises/lat_pulldown_wide.jpg",
  "./img/exercises/leg_extension.jpg",
  "./img/exercises/machine_chest_press.jpg",
  "./img/exercises/machine_row_neutral.jpg",
  "./img/exercises/overhead_triceps_ext_a.jpg",
  "./img/exercises/reverse_pec_deck.jpg",
  "./img/exercises/romanian_deadlift.jpg",
  "./img/exercises/seated_calf_raise.jpg",
  "./img/exercises/seated_db_lateral_raise.jpg",
  "./img/exercises/seated_db_shoulder_press.jpg",
  "./img/exercises/seated_leg_curl.jpg",
  "./img/exercises/triceps_pushdown_b.jpg",
  "./img/exercises/wall_tibialis_raise.jpg",
  "./src/main.js",
  "./src/data/program.js",
  "./src/data/seed.js",
  "./src/logic/alerts.js",
  "./src/logic/coach.js",
  "./src/logic/macroSync.js",
  "./src/logic/plates.js",
  "./src/logic/progression.js",
  "./src/logic/schedule.js",
  "./src/storage/db.js",
  "./src/ui/charts.js",
  "./src/ui/exerciseArt.js",
  "./src/ui/icons.js",
  "./src/ui/modals.js",
  "./src/ui/views.js",
  "./src/utils/audio.js",
  "./src/utils/format.js",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter(
              (key) =>
                key.startsWith(CACHE_PREFIX) &&
                key !== STATIC_CACHE &&
                key !== RUNTIME_CACHE,
            )
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate" || request.headers.get("accept")?.includes("text/html")) {
    event.respondWith(networkFirst(request));
    return;
  }

  if (url.pathname.match(/\.(js|css|png|jpg|jpeg|webp|svg|woff2|json)$/)) {
    event.respondWith(cacheFirst(request));
  }
});

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(request);
    if (response.ok && response.type !== "opaque") {
      const cache = await caches.open(STATIC_CACHE);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    return new Response("Offline", { status: 503 });
  }
}

async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response.ok && response.type !== "opaque") {
      const cache = await caches.open(RUNTIME_CACHE);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    const cached = (await caches.match(request)) || (await caches.match("./index.html"));
    return (
      cached ||
      new Response("Sin conexión — abre la app una vez con señal para guardar caché.", {
        status: 503,
      })
    );
  }
}
