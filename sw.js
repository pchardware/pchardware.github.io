/* Guardado del catálogo en el teléfono.
   Página y datos: se sirve lo guardado al instante y se revalida en segundo plano (si cambió, se avisa a la página).
   Fotos: lo guardado manda; la dirección lleva ?v= con la versión de la ficha, así una foto cambiada baja de nuevo. */
var C = "cat-v1", IMG = "cat-img-v1", MAX_IMG = 1500;
var changed = {};   // lo que cambio mientras la pagina aun no escuchaba: se le avisa cuando saluda (mensaje "prime")

/* SIN `skipWaiting` (22/dic/2026): imponerse a mitad de sesión dejaba colgada la siguiente apertura en ~1 de cada 10 cambios de este
   archivo (medido). La versión nueva entra sola cuando se cierra la última pestaña del sitio; la primera instalación entra al momento. */
self.addEventListener("activate", function (e) {
  e.waitUntil(self.clients.claim());
  /* quien venía con la página de una pieza puede tener ya guardada la nueva sin su código: se trae ahora, pero SIN hacer esperar la
     activación (mientras dura, el navegador retiene TODAS las peticiones de la página: con conexión lenta se quedaría parada). */
  caches.open(C).then(function (c) {
    return Promise.all(names().map(function (k) { return c.match(k).then(function (r) { return r ? r.text().then(function (t) { return parts(c, t); }) : 0; }); }));
  }).catch(function () {});
});

/* CÓDIGO APARTE (app.<huella>.js/.css, 22/dic/2026): su contenido no cambia nunca, así que lo guardado manda y no se vuelve a pedir. La
   página y el manifiesto dicen cuál toca: su código se baja ANTES de guardarlos, para que lo guardado esté siempre completo. */
var APP = /app\.[0-9a-f]{10}\.(?:js|css)/g;
function names() { return ["./", "data/manifest.json"].map(function (u) { return new URL(u, self.registration.scope).href; }); }
function parts(c, t) {
  return Promise.all((t.match(APP) || []).filter(function (n, i, a) { return a.indexOf(n) === i; }).map(function (n) {
    var u = new URL(n, self.registration.scope).href;
    return code(c, u).then(function () { return fly[u] && fly[u].saved; });
  }));
}
/* ⚠ Se guarda SIEMPRE un archivo ya bajado ENTERO: `put` con la descarga a medias cierra el almacén y todo lo demás espera (la página se
   quedaba en blanco). Y el mismo archivo no se pide dos veces a la vez (la página y la revalidación). */
var fly = {};
function whole(res) { return res.blob().then(function (b) { return new Response(b, { status: 200, headers: res.headers }); }); }
function code(c, u) {
  return c.match(u).then(function (hit) {
    if (hit) return hit;
    if (!fly[u]) {
      fly[u] = fetch(u, { cache: "force-cache" }).then(function (res) { if (!res.ok) throw new Error(res.status); return whole(res); });
      var end = function () { delete fly[u]; };
      fly[u].saved = fly[u].then(function (w) { return c.put(u, w.clone()); });
      fly[u].saved.then(end, end);
    }
    return fly[u].then(function (w) { return w.clone(); });
  });
}
/* La portada lleva precios pintados que cambian con cada publicación: solo hay página nueva si cambió su huella (`data-b`). */
function sig(t) { var m = /<html[^>]* data-b="(\w+)"/.exec(t); return m ? m[1] : t; }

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
          var full = names().indexOf(k) < 0 ? Promise.resolve() : parts(c, t[1]);
          return full.then(function () { return c.put(k, res.clone()); }, function (e) { if (!old) return; throw e; })
            .then(function () { return old && sig(t[0]) !== sig(t[1]); });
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
  return caches.open(C).then(function (c) { return c.match(k); }).then(function (hit) {
    if (hit) return hit;
    /* sin conexión y sin esa ficha guardada: se abre la página guardada, que la pinta con sus datos */
    return e.request.mode !== "navigate" ? net : net.catch(function (x) {
      return caches.open(C).then(function (c) { return c.match(names()[0]); }).then(function (p) { if (p) return p; throw x; });
    });
  });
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
  else if (/\/app\.[0-9a-f]{10}\.(js|css)$/.test(u.pathname)) e.respondWith(caches.open(C).then(function (c) { return code(c, u.origin + u.pathname); }));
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
        return fetch(src, { cache: "force-cache" }).then(function (res) { if (res.ok && !res.redirected) return whole(res).then(function (w) { return c.put(k, w); }); });
      });
    })).then(function () {
      /* el código de lo guardado, dentro; el de versiones anteriores, fuera */
      return Promise.all(names().map(function (k) { return c.match(k).then(function (r) { return r ? r.text() : ""; }); })).then(function (t) {
        var use = t.join(" ");
        return parts(c, use).then(function () { return c.keys(); }).then(function (ks) {
          return Promise.all(ks.map(function (k) { var m = k.url.match(APP); if (m && use.indexOf(m[0]) < 0) return c.delete(k); }));
        });
      });
    });
  }).then(function () {
    return caches.open(IMG).then(function (c) {
      return c.keys().then(function (ks) {
        if (ks.length <= MAX_IMG) return;
        return Promise.all(ks.slice(0, ks.length - MAX_IMG + 300).map(function (k) { return c.delete(k); }));
      });
    });
  }).catch(function () {}));
});
