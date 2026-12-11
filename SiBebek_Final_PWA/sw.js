'use strict';

/* ==========================================
   SIBEBEK V4.1 - SERVICE WORKER
========================================== */

const CACHE_NAME = 'sibebek-static-v4-1';


/* FILE UTAMA */

const CORE_FILES = [

  './',
  './index.html',
  './home.css',
  './home.js',

  './app.html',
  './style.css',
  './script.js',

  './manifest.json'

];


/* FILE IKON OPSIONAL */

const OPTIONAL_FILES = [

  './assets/icon-192.png',
  './assets/icon-512.png'

];


/* ==========================================
   INSTALL
========================================== */

self.addEventListener('install', event => {

  event.waitUntil(

    caches.open(CACHE_NAME)

      .then(async cache => {

        await cache.addAll(CORE_FILES);

        await Promise.all(

          OPTIONAL_FILES.map(async file => {

            try {

              await cache.add(file);

            } catch (error) {

              console.warn(
                'Ikon opsional tidak ditemukan:',
                file
              );

            }

          })

        );

      })

      .then(() => self.skipWaiting())

  );

});


/* ==========================================
   ACTIVATE
========================================== */

self.addEventListener('activate', event => {

  event.waitUntil(

    caches.keys()

      .then(keys => Promise.all(

        keys

          .filter(key =>
            key.startsWith('sibebek-static-') &&
            key !== CACHE_NAME
          )

          .map(key => caches.delete(key))

      ))

      .then(() => self.clients.claim())

  );

});


/* ==========================================
   FETCH
========================================== */

self.addEventListener('fetch', event => {

  const request = event.request;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;


  /* HTML: NETWORK FIRST */

  if (request.mode === 'navigate') {

    const cleanURL = new URL(request.url);

    cleanURL.search = '';
    cleanURL.hash = '';

    const cacheRequest = new Request(cleanURL.href);

    event.respondWith(

      fetch(request)

        .then(response => {

          if (response && response.ok) {

            const copy = response.clone();

            caches.open(CACHE_NAME)

              .then(cache => {

                return cache.put(
                  cacheRequest,
                  copy
                );

              })

              .catch(error => {

                console.warn(
                  'Gagal menyimpan halaman HTML:',
                  error
                );

              });

          }

          return response;

        })

        .catch(async () => {

          const cached =
            await caches.match(cacheRequest);

          if (cached) return cached;

          const fallback =
            await caches.match('./index.html');

          if (fallback && cleanURL.pathname.endsWith('/app.html')) {
            return new Response(
              'Halaman operasional tidak tersedia secara offline.',
              {
                status: 503,
                headers: {
                  'Content-Type': 'text/plain; charset=utf-8'
                }
              }
            );
          }

          return fallback || new Response(
            'Halaman tidak tersedia. Periksa koneksi internet.',
            {
              status: 503,
              headers: {
                'Content-Type': 'text/plain; charset=utf-8'
              }
            }
          );

        })

    );

    return;

  }


  /* FILE STATIS: CACHE FIRST */

  event.respondWith(

    caches.match(request)

      .then(cached => {

        if (cached) return cached;

        return fetch(request)

          .then(response => {

            if (
              response &&
              response.ok &&
              response.type === 'basic'
            ) {

              const copy = response.clone();

              caches.open(CACHE_NAME)

                .then(cache => {

                  return cache.put(
                    request,
                    copy
                  );

                });

            }

            return response;

          });

      })

  );

});