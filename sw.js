/* =========================================================
   TAJWEED SITE — SERVICE WORKER
   Two caching strategies:
   1) APP SHELL (html/css/js/fonts) — cache-first, refreshed in the
      background on every visit that has a connection.
   2) QUR'AN MEDIA (assets/quran-audio, assets/quran-pdf, and the online
      CDN/publisher URLs used as fallback for those same items) —
      cache-first, cached forever once fetched. This is what makes a
      Surah or Juz you've already opened once available with zero
      internet the next time, even if you never manually copied any
      files into assets/.
   ========================================================= */

const SHELL_CACHE = 'tajweed-shell-v3';
const MEDIA_CACHE = 'tajweed-media-v1';

const SHELL_FILES = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) => cache.addAll(SHELL_FILES)).catch(()=>{})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== SHELL_CACHE && k !== MEDIA_CACHE).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

/* Google Fonts (Amiri for Arabic, Noto Nastaliq Urdu, Inter for UI) — cached
   forever once fetched, same as Qur'an media, so the Arabic/Urdu script
   still renders in its proper typeface (not a fallback font) even when
   opened fully offline before the browser's own HTTP cache has warmed up. */
function isGoogleFont(url){
  return url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
}

/* Anything under assets/quran-audio/ or assets/quran-pdf/ (this site's own
   local files, once you add them), plus the specific external hosts this
   site streams Qur'an audio/PDFs from when a local file isn't there yet. */
function isQuranMedia(url){
  if(url.pathname.includes('/assets/quran-audio/') || url.pathname.includes('/assets/quran-pdf/')) return true;
  const mediaHosts = [
    'cdn.islamic.network',
    'cdn.alislam.ru',
    'tanzilone.wordpress.com',
    'archive.org',
    'ia800000.us.archive.org', // archive.org media mirrors vary; harmless if unmatched
    'mp3quran.net' // Shuraim / Arkani full-surah fallback audio (matches server*.mp3quran.net below)
  ];
  return mediaHosts.some(h => url.hostname === h || url.hostname.endsWith('.' + h));
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if(req.method !== 'GET') return;
  const url = new URL(req.url);

  if(isQuranMedia(url) || isGoogleFont(url)){
    // Cache-first, cache forever once downloaded (audio/PDF/font files don't change).
    event.respondWith(
      caches.open(MEDIA_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        if(cached) return cached;
        try{
          const res = await fetch(req, { mode: req.mode === 'navigate' ? 'same-origin' : 'no-cors' });
          cache.put(req, res.clone());
          return res;
        }catch(err){
          return cached || Response.error();
        }
      })
    );
    return;
  }

  if(url.origin === self.location.origin){
    // App shell: cache-first, refresh cache in the background when online.
    event.respondWith(
      caches.match(req).then((cached) => {
        const network = fetch(req).then((res) => {
          caches.open(SHELL_CACHE).then((cache) => cache.put(req, res.clone()));
          return res;
        }).catch(() => cached);
        return cached || network;
      })
    );
  }
  // Everything else (e.g. api.alquran.cloud text/JSON) is left to the network as normal.
});
