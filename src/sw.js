/* 오프라인 캐시 서비스워커. 캐시할 파일 목록은 asset-manifest.json(scripts/gen-manifest.mjs가 생성)에서 읽습니다. */
const PREFIX = "gg-archive-";
let cacheName = null;

async function loadManifest() {
  const res = await fetch("asset-manifest.json", { cache: "reload" });
  if (!res.ok) throw new Error("asset-manifest.json 로드 실패: " + res.status);
  return res.json();
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const m = await loadManifest();
    const cache = await caches.open(PREFIX + m.version);
    await cache.addAll(m.files.map((f) => new Request(f, { cache: "reload" })));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const m = await loadManifest().catch(() => null);
    const keep = m ? PREFIX + m.version : null;
    for (const k of await caches.keys()) {
      if (k.startsWith(PREFIX) && k !== keep) await caches.delete(k);
    }
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // 유튜브·나무위키 등 외부 링크는 건드리지 않음
  event.respondWith((async () => {
    const hit = await caches.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      return await fetch(req);
    } catch (e) {
      if (req.mode === "navigate") {
        const idx = await caches.match("index.html");
        if (idx) return idx;
      }
      throw e;
    }
  })());
});
