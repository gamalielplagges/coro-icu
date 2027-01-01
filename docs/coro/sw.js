// Guarda la app para abrirla sin internet. El contenido se guarda como viene: cifrado.
// Los nombres de c/ y del almacén común (archivos-coro-N) cambian cuando cambia el archivo, así que lo guardado siempre sirve; app.js borra lo que sobra.
// La versión la escribe version.py. Al cambiar, avisa a las páginas abiertas; la que no contesta es anterior y se carga de nuevo.
const V = '9912d877ea';
const renovar = async () => {
  for (const c of await self.clients.matchAll({type: 'window'})) {
    const contesta = await new Promise(si => { const m = new MessageChannel(); m.port1.onmessage = () => si(true); setTimeout(si, 1200, false); c.postMessage({version: V}, [m.port2]); });
    if (!contesta) { const u = new URL(c.url); u.searchParams.set('v', V); c.navigate(u.href).catch(() => {}); }   // sin esperar: la página nueva necesita a este archivo ya activo
  }
};
const CAJA = 'coro-icu-app-2', CONTENIDO = 'coro-contenido';
const BASE = ["./", "app.css", "app.js", "manifest.webmanifest", "icono-192.png", "c/llave.json", "c/indice", "fuentes/alegreya-latin-400-italic.woff2", "fuentes/alegreya-latin-800-normal.woff2", "fuentes/alegreya-sans-latin-400-normal.woff2", "fuentes/alegreya-sans-latin-500-normal.woff2", "fuentes/alegreya-sans-latin-700-normal.woff2", "fuentes/alegreya-sans-latin-800-normal.woff2", "img/grano.png", "img/logo.svg"];
self.addEventListener('install', e => e.waitUntil(caches.open(CAJA).then(c => c.addAll(BASE.map(f => new Request(f, {cache: 'no-cache'})))).then(() => self.skipWaiting())));
// también borra las cajas de la versión sin contraseña
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('coro-icu-') && k !== CAJA).map(k => caches.delete(k)))).then(() => self.clients.claim()).then(renovar)));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), base = new URL(self.registration.scope).pathname, propio = u.pathname.startsWith(base);
  const contenido = propio ? /^c\/[0-9a-f]{32}$/.test(u.pathname.slice(base.length)) : /^\/archivos-coro-\d+\/f\/[0-9a-f]{32}$/.test(u.pathname);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !propio && !contenido) return;
  const clave = e.request.mode === 'navigate' ? self.registration.scope : u.origin + u.pathname;
  const red = caja => fetch(contenido ? e.request : new Request(e.request.mode === 'navigate' ? e.request.url : e.request, {cache: 'no-cache'})).then(r => {
    if (r.status === 200) { const copia = r.clone(); e.waitUntil(caches.open(caja).then(c => c.put(clave, copia)).catch(() => {})); }
    return r;
  });
  const guardado = caja => caches.open(caja).then(c => c.match(clave));
  e.respondWith(contenido ? guardado(CONTENIDO).then(r => r || red(CONTENIDO)) : red(CAJA).catch(() => guardado(CAJA).then(r => r || Response.error())));
});
