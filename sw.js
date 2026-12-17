/* Guardado del catálogo en el teléfono.
   Página y datos: se sirve lo guardado al instante y se revalida en segundo plano (si cambió, se avisa a la página).
   Fotos: lo guardado manda; la dirección lleva ?v= con la versión de la ficha, así una foto cambiada baja de nuevo. */
var C = "cat-v1", IMG = "cat-img-v1", MAX_IMG = 1500;
var changed = {};   // lo que cambio mientras la pagina aun no escuchaba: se le avisa cuando saluda (mensaje "prime")

self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });

function key(url) { var u = new URL(url); u.search = ""; u.hash = ""; return u.href; }

function revalidate(k) {
  return caches.open(C).then(function (c) {
    return c.match(k).then(function (old) {
      /* Con algo guardado se pregunta «¿cambio?» con SU huella (304 = no: nada que bajar). La cache del navegador puede no tener
         esta direccion (se entro por "./?p=...") y entonces la pagina entera se bajaba otra vez por detras. */
      var tag = old && old.headers.get("ETag");
      return fetch(k, tag ? { headers: { "If-None-Match": tag } } : { cache: "no-cache" }).then(function (res) {
        if (!res.ok || res.redirected) return res;
        /* Se compara el CONTENIDO, no la huella (ETag): GitHub Pages cambia la huella de TODOS los archivos en cada
           publicación aunque no cambien (29/nov/2026: cada publicación recargaba también los datos sin motivo). */
        return Promise.all([old ? old.clone().text() : null, res.clone().text()]).then(function (t) {
          return c.put(k, res.clone()).then(function () { return old && t[0] !== t[1]; });
        }).then(function (diff) {
          if (diff) {
            changed[k] = 1;
            return self.clients.matchAll({ includeUncontrolled: true }).then(function (cl) {
              cl.forEach(function (x) { x.postMessage({ t: "upd", url: k }); });
              return res;
            });
          }
          return res;
        });
      });
    });
  });
}

function swr(e) {
  var k = key(e.request.url);
  var net = revalidate(k);
  e.waitUntil(net.catch(function () {}));
  return caches.open(C).then(function (c) { return c.match(k); }).then(function (hit) { return hit || net; });
}

/* Una foto VACÍA (200 con 0 bytes: lo sirve a veces GitHub Pages mientras se despliega) no se guarda nunca, y si ya se
   guardó se tira y se vuelve a pedir: como «lo guardado manda» y la ?v= no cambia, quedaba rota para siempre
   (13/dic/2026: 3 de las 10 fotos del DeepCool AG400 salían como imagen rota). */
function image(req) {
  return caches.open(IMG).then(function (c) {
    return c.match(req).then(function (hit) {
      if (!hit) return get(c, req, "default");
      return hit.clone().blob().then(function (b) {
        if (b.size > 0) return hit;
        return c.delete(req).then(function () { return get(c, req, "no-cache"); });
      });
    });
  });
}

function get(c, req, mode) {
  return fetch(req.url, { cache: mode, credentials: "same-origin" }).then(function (res) {
    if (!res.ok) return res;
    return res.clone().blob().then(function (b) {
      if (b.size === 0) return mode === "default" ? get(c, req, "no-cache") : res;
      var copy = res.clone();
      c.delete(key(req.url), { ignoreSearch: true }).then(function () { return c.put(req, copy); }).catch(function () {});
      return res;
    });
  });
}

self.addEventListener("fetch", function (e) {
  var r = e.request;
  if (r.method !== "GET") return;
  var u = new URL(r.url);
  if (u.origin !== location.origin || u.href.indexOf(self.registration.scope) !== 0) return;
  if (/\/sw\.js$/.test(u.pathname)) return;
  if (/\/data\/cambios\.json$/.test(u.pathname)) return;   // la lista de cambios (T-238) va SIEMPRE a la red: lo guardado la haría llegar tarde
  if (/\.(webp|png|jpe?g|gif|ico)$/i.test(u.pathname)) e.respondWith(image(r));
  else e.respondWith(swr(e));
});

self.addEventListener("message", function (e) {
  var d = e.data || {};
  if (d.t !== "prime") return;
  (d.urls || []).forEach(function (u) {
    var k = key(u);
    if (changed[k]) { delete changed[k]; if (e.source) e.source.postMessage({ t: "upd", url: k }); }
  });
  e.waitUntil(caches.open(C).then(function (c) {
    return Promise.all((d.urls || []).map(function (u) {
      var k = key(u);
      return c.match(k).then(function (hit) {
        if (hit) return;
        /* Lo que la pagina acaba de bajar se toma de la cache del navegador, sin pedirlo otra vez; la PAGINA, con la direccion
           con la que se entro (d.page: "./?p=..." es otra entrada de esa cache y se bajaban sus 116 KB por segunda vez). */
        var src = d.page && key(d.page) === k ? d.page : k;
        return fetch(src, { cache: "force-cache" }).then(function (res) { if (res.ok && !res.redirected) return c.put(k, res); });
      });
    }));
  }).then(function () {
    return caches.open(IMG).then(function (c) {
      return c.keys().then(function (ks) {
        if (ks.length <= MAX_IMG) return;
        return Promise.all(ks.slice(0, ks.length - MAX_IMG + 300).map(function (k) { return c.delete(k); }));
      });
    });
  }).catch(function () {}));
});
