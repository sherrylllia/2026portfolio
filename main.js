// ── scroll reveal ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.08 });
const observeAll = () => document.querySelectorAll('.reveal:not(.visible)').forEach(el => observer.observe(el));

// ── work section (rendered from projects.js) ──
const GROUPS = [
  { key: 'projects.cat.research', ids: ['research-01'] },
  { key: 'projects.cat.uiux', ids: ['uiux-01', 'proto-01', 'uiux-04', 'uiux-02', 'uiux-05', 'uiux-03'] },
  { key: 'projects.cat.exhibit', ids: ['graduation', 'exhibit-01'] },
];
const COVERS = {
  'graduation': { en: 'cover-graduation-en.jpg', zh: 'cover-graduation-zh.jpg', own: true },
  'uiux-04': { en: 'cover-cartie.jpg', zh: 'cover-cartie.jpg', own: true },
  'uiux-02': { en: 'cover-taipei.jpg', zh: 'cover-taipei.jpg', own: true },
  'uiux-01': { en: 'cover-hn.jpg', zh: 'cover-hn.jpg', own: true },
  'proto-01': { en: 'cover-dreampulse.jpg', zh: 'cover-dreampulse.jpg', own: true },
  'uiux-05': { en: 'cover-culturecoin.jpg', zh: 'cover-culturecoin.jpg', own: true },
  'uiux-03': { en: 'cover-homemate.jpg', zh: 'cover-homemate.jpg', own: true },
  'research-01': { en: 'cover-sig.jpg', zh: 'cover-sig.jpg', own: true },
  'exhibit-01': { en: 'cover-lifeinmind.jpg', zh: 'cover-lifeinmind.jpg', own: true },
};

function card(id, n, featured) {
  const p = projects[id];
  const L = currentLang;
  const cv = COVERS[id];
  const src = cv && (typeof cv === 'string' ? cv : cv[L] || cv.en);
  const own = cv && typeof cv === 'object';
  const cover = src
    ? `<img src="${src}" alt="">`
    : `<span class="cover-n">${n}</span>`;
  return `<a class="work-card reveal${featured ? ' featured' : ''}" href="project.html?id=${id}">
    <div class="work-cover c${(n.charCodeAt(1) || 0) % 4}${own ? ' own' : ''}">${cover}</div>
    <div class="work-body">
      <span class="work-num">${featured ? t('projects.featured.badge') : n}</span>
      <h3>${p.title[L] || p.title.en}</h3>
      <p>${p.desc[L] || p.desc.en}</p>
      <div class="work-tags">${(p.tags || []).slice(0, 4).map(x => `<span class="tag">${x}</span>`).join('')}</div>
    </div>
    <span class="work-arrow">↗</span>
  </a>`;
}

function renderWork() {
  let html = '';
  GROUPS.forEach(g => {
    html += `<h3 class="group-label reveal">${t(g.key)}</h3><div class="work-grid">` +
      g.ids.map((id, i) => card(id, String(i + 1).padStart(2, '0'), false)).join('') + `</div>`;
  });
  document.getElementById('workGrid').innerHTML = html;
  observeAll();
}

window.onLangChange = renderWork;
initLang();
observeAll();

// ── gentle parallax on the hero circles ──
const hero = document.getElementById('hero');
if (hero && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  hero.addEventListener('mousemove', (e) => {
    const x = (e.clientX / innerWidth - 0.5), y = (e.clientY / innerHeight - 0.5);
    hero.style.setProperty('--px', (x * 24).toFixed(1) + 'px');
    hero.style.setProperty('--py', (y * 18).toFixed(1) + 'px');
  });
}

// ── nav: highlight the section currently in view ──
(function () {
  const links = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  if (!links.length) return;
  const secs = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  function spy() {
    const y = window.innerHeight * 0.35;
    let cur = null;
    secs.forEach(s => { if (s.getBoundingClientRect().top <= y) cur = s.id; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = secs[secs.length - 1].id;
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
    const logo = document.querySelector('.nav-logo'); if (logo) logo.classList.toggle('active', !cur);
  }
  window.addEventListener('scroll', spy, { passive: true });
  window.addEventListener('resize', spy);
  spy();
})();

// ── remember scroll position when opening a project, restore on return ──
(function () {
  try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href^="project.html"]');
    if (a) { try { sessionStorage.setItem('homeScroll', String(window.scrollY)); } catch (e2) {} }
  });
  let back = false;
  try {
    const nav = performance.getEntriesByType('navigation')[0];
    back = (nav && nav.type === 'back_forward') || sessionStorage.getItem('fromBack') === '1';
    sessionStorage.removeItem('fromBack');
  } catch (e) {}
  const y = parseInt((function () { try { return sessionStorage.getItem('homeScroll'); } catch (e) { return null; } })(), 10);
  if (back && y > 0 && !isNaN(y)) {
    const go = () => window.scrollTo(0, y);
    go();
    requestAnimationFrame(go);
    setTimeout(go, 150);
    window.addEventListener('load', go);
  }
})();
