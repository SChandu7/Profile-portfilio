// Everything that moves: page slides, menu glow, side menu, picture viewer.
const one = (s, r = document) => r.querySelector(s);
const all = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- pages slide up and down, as in the Flutter PageView ---------- */
const track = one('.track');
const pages = all('.page');
const names = pages.map((p) => p.dataset.page);
const menu = all('.nav a');
const slideTime = [0, 450, 700, 850, 1000];           // ms for a jump of 1, 2, 3 or 4 pages
let now = 0;
let settle;

function show(i, { jump = false, push = true } = {}) {
  if (i < 0) return;
  const ms = jump || calm.matches ? 0 : slideTime[Math.abs(i - now)];
  now = i;
  track.classList.add('moving');
  track.style.transition = ms ? `transform ${ms}ms cubic-bezier(.645,.045,.355,1)` : 'none';
  track.style.transform = `translate3d(0,${-100 * i}%,0)`;
  pages.forEach((p, k) => { p.inert = k !== i; p.classList.toggle('on', k === i); });
  menu.forEach((a, k) => (k === i ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  clearTimeout(settle);
  settle = setTimeout(() => track.classList.remove('moving'), ms + 60);
  if (push) history.pushState(null, '', i ? `#${names[i]}` : location.pathname);
}
const fromAddress = () => Math.max(0, names.indexOf(location.hash.slice(1)));

document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-go]');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  const i = names.indexOf(a.dataset.go);
  if (i !== now) show(i);
});
addEventListener('popstate', () => { if (fromAddress() !== now) show(fromAddress(), { push: false }); });
show(fromAddress(), { jump: true, push: false });

/* ---------- menu words light up one after another at the start ---------- */
if (!calm.matches) menu.forEach((a, k) => {
  setTimeout(() => a.classList.add('lit'), 300 * (k + 1));
  setTimeout(() => a.classList.remove('lit'), 300 * (k + 2));
});

/* ---------- side menu ---------- */
const root = document.documentElement;
const drawer = one('.drawer');
const behind = [one('.bar'), one('.pages')];
let opener;

function drawerOpen(on) {
  root.classList.toggle('open', on);
  drawer.inert = !on;
  behind.forEach((b) => (b.inert = on));
  all('[data-drawer]').forEach((b) => b.setAttribute('aria-expanded', on));
  if (!on) return opener?.focus({ preventScroll: true });
  drawer.scrollTop = 0;
  const numbers = all('[data-n]', drawer);
  const t0 = performance.now();
  (function count(t) {
    const k = calm.matches ? 1 : Math.min(1, Math.max(0, (t - t0) / 1000));
    numbers.forEach((n) => (n.textContent = `${Math.floor(n.dataset.n * k)}%`));
    if (k < 1) requestAnimationFrame(count);
  })(t0);
}
all('[data-drawer]').forEach((b) => b.addEventListener('click', () => { opener = b; drawerOpen(true); }));
one('[data-close]').addEventListener('click', () => drawerOpen(false));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.classList.contains('open')) drawerOpen(false); });
let startX = null;
drawer.addEventListener('touchstart', (e) => (startX = e.touches[0].clientX), { passive: true });
drawer.addEventListener('touchend', (e) => { if (startX !== null && startX - e.changedTouches[0].clientX > 60) drawerOpen(false); startX = null; });

/* ---------- picture viewer for projects and certificates ---------- */
const viewer = one('.viewer');
const photo = one('.v-stage img');
const wait = one('.v-wait');

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-view]');
  if (!b) return;
  const card = b.closest('.card');
  const text = (s) => one(s, card)?.textContent.trim() || '';
  one('#v-title').textContent = text('h3');
  one('.v-sub').textContent = [text('.by span'), text('.by time')].filter(Boolean).join('  ·  ');
  one('.v-text').textContent = text('.p-text') || text('.a-text');
  one('.v-links').replaceChildren(...all('.p-link', card).map((a) => { const c = a.cloneNode(true); c.className = 'pill p-link'; return c; }));
  photo.classList.remove('big');
  photo.hidden = true;
  wait.textContent = b.dataset.view ? 'Loading…' : '';
  if (b.dataset.view) { photo.alt = text('h3'); photo.src = b.dataset.view; }
  viewer.showModal();
  viewer.focus();
});
photo.addEventListener('load', () => { photo.hidden = false; wait.textContent = ''; });
photo.addEventListener('error', () => { wait.textContent = 'This picture could not be loaded.'; });
photo.addEventListener('click', () => photo.classList.toggle('big'));
one('.v-close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', (e) => { if (e.target.matches('.v-stage')) viewer.close(); });

/* ---------- visit counter: sent quietly, after the page is ready ---------- */
if (location.hostname === 'profile.chandus7.in') addEventListener('load', () => setTimeout(() => {
  fetch('https://api.chandus7.in/api/track-visit/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"app_name":"MyPortFolio"}', keepalive: true }).catch(() => {});
}, 1500));
