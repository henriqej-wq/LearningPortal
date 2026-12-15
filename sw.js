/* Learning Portal OH: lets the student pages open and run with no internet.
   Pages and scripts: try the network first (so updates arrive), fall back to the saved copy.
   Fonts: saved copy first. Database calls are never touched here; the app queues progress itself. */
const CACHE = "lp-shell-v1";
const SHELL = ["./", "index.html", "styles.css", "vendor/supabase.js", "config.js", "content.js", "common.js", "student.js", "todo.json", "fonts/atkinson-hyperlegible-latin-400-normal.woff2", "fonts/atkinson-hyperlegible-latin-700-normal.woff2", "fonts/fredoka-latin-500-normal.woff2", "fonts/fredoka-latin-600-normal.woff2", "fonts/lilita-one-latin-400-normal.woff2", "fonts/outfit-latin-600-normal.woff2", "fonts/outfit-latin-800-normal.woff2"];
const keyOf = url => new Request(new URL(url).origin + new URL(url).pathname);
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => fetch(new Request(u, {cache:"reload"})).then(r => { if (r.ok) return c.put(keyOf(new URL(u, self.registration.scope).href), r); }).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k.startsWith("lp-")).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => { const req = e.request; if (req.method !== "GET") return; const url = new URL(req.url); if (url.origin !== self.location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  const key = keyOf(req.url), saved = () => caches.open(CACHE).then(c => c.match(key)).then(r => r || (req.mode === "navigate" ? caches.open(CACHE).then(c => c.match(keyOf(new URL("index.html", self.registration.scope).href))) : undefined));
  if (url.pathname.includes("/fonts/")){ e.respondWith(saved().then(r => r || fetch(req).then(n => { if (n.ok){ const copy = n.clone(); caches.open(CACHE).then(c => c.put(key, copy)); } return n; }))); return; }
  e.respondWith(new Promise(resolve => { let settled = false; const done = r => { if (!settled && r){ settled = true; resolve(r); } };
    const timer = setTimeout(() => saved().then(done), 3500);
    fetch(req).then(n => { clearTimeout(timer); if (n.ok){ const copy = n.clone(); caches.open(CACHE).then(c => c.put(key, copy)); done(n); } else saved().then(r => done(r || n)); })
      .catch(() => { clearTimeout(timer); saved().then(r => { if (r) done(r); else { settled = true; resolve(Response.error()); } }); }); })); });
