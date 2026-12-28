/* 한 번 열면 인터넷 없이도 열리게 해 주는 파일 */
let NAME = 'haru-v108';
let FILES = ['./', 'qr.js', 'font-medium.woff2', 'font-bold.woff2', 'font.woff2', 'font-title.woff2', 'font-body.woff2', 'pics.webp', 'ic-talk.webp', 'p-i-talk.webp', 'p-i-mood.webp', 'p-i-care.webp', 'p-i-goal.webp', 'p-i-work.webp', 'p-i-qadd.webp', 'mood.webp', 'pics3.webp', 'isle.webp', 'sea.webp', 'room.webp', 'room-n.webp', 'roomz.webp', 'roomz-n.webp', 'roomc.webp', 'p-bg-fall.webp', 'p-bg-lav.webp', 'p-bg-room.webp', 'p-bg-snow.webp', 'p-doll-cat-n.webp', 'p-doll-cat.webp', 'p-doll-cloud-n.webp', 'p-doll-cloud.webp', 'p-doll-sun-n.webp', 'p-doll-sun.webp', 'p-f-coral.webp', 'p-f-cream.webp', 'p-f-fall-a.webp', 'p-f-fall-b.webp', 'p-f-fall-bg.webp', 'p-f-fall-c.webp', 'p-f-fall-f.webp', 'p-f-lav-a.webp', 'p-f-lav-b.webp', 'p-f-lav-bg.webp', 'p-f-lav-c.webp', 'p-f-lav-f.webp', 'p-f-mint.webp', 'p-f-pink.webp', 'p-f-room-a.webp', 'p-f-room-b.webp', 'p-f-room-bg.webp', 'p-f-room-c.webp', 'p-f-room-f.webp', 'p-f-sky.webp', 'p-f-snow-a.webp', 'p-f-snow-b.webp', 'p-f-snow-bg.webp', 'p-f-snow-c.webp', 'p-f-snow-f.webp', 'p-f-yel.webp', 'p-face.webp', 'p-h-cat.webp', 'p-h-cloud.webp', 'p-h-sun.webp', 'p-i-all.webp', 'p-i-backup.webp', 'p-i-cal.webp', 'p-i-drop.webp', 'p-i-events.webp', 'p-i-flower.webp', 'p-i-habits.webp', 'p-i-idea.webp', 'p-i-jobs.webp', 'p-i-links.webp', 'p-i-memo.webp', 'p-i-money.webp', 'p-i-palette.webp', 'p-i-periods.webp', 'p-i-places.webp', 'p-i-plants.webp', 'p-i-set.webp', 'p-i-shifts.webp', 'p-i-today.webp', 'p-i-todos.webp', 'p-i-weights.webp', 'p-i-works.webp', 'p-meadow.webp', 'fr-pink-d.webp', 'fr-pink-n.webp', 'fr-pink-c.webp', 'fr-pink-s.webp', 'fr-sky-s.webp', 'fr-mint-s.webp', 'fr-lav-s.webp', 'fr-lemon-s.webp', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('haru-') && k !== NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* 저장본을 먼저 보여주고 새 버전은 뒤에서 받아 다음 실행 때 반영 */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (new URL(e.request.url).search === '?check') return; /* 새 버전 확인은 항상 서버에서 */
  let key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(NAME).then(async c => {
    let hit = await c.match(key);
    let net = fetch(key, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(key, r.clone()); return r; });
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  }));
});
