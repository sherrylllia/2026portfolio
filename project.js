const ORDER = ['research-01','uiux-01','proto-01','uiux-04','uiux-02','uiux-05','uiux-03','graduation','exhibit-01'];
const params = new URLSearchParams(location.search);
const pid = projects[params.get('id')] ? params.get('id') : ORDER[0];
const p = projects[pid];
const pick = o => (o && (o[currentLang] || o.en)) || '';

function render() {
  document.title = pick(p.title) + ' — Sherry Liang';
  document.getElementById('ppCategory').innerHTML = pick(p.category).replace(/s:ync/g, '<span class="keep-case">s:ync</span>');
  document.getElementById('ppTitle').textContent = pick(p.title);
  document.getElementById('ppDesc').textContent = pick(p.desc);
  document.getElementById('ppTags').innerHTML = (p.tags || []).map(x => `<span class="tag">${x}</span>`).join('');

  const meta = [];
  if (p.role) meta.push([t('ui.role'), pick(p.role)]);
  if (p.time) meta.push([t('ui.time'), pick(p.time)]);
  document.getElementById('ppMeta').innerHTML = meta.map(m => `<div><span>${m[0]}</span><p>${m[1]}</p></div>`).join('');

  document.getElementById('ppOverview').innerHTML = pick(p.overview);
  document.getElementById('ppImages').innerHTML = (p.images || []).map(src => `<img src="${src}" alt="">`).join('');

  const link = document.getElementById('ppLink');
  link.href = p.link || '#';
  link.style.display = p.link ? '' : 'none';

  const nxt = projects[ORDER[(ORDER.indexOf(pid) + 1) % ORDER.length]];
  const nid = ORDER[(ORDER.indexOf(pid) + 1) % ORDER.length];
  document.getElementById('ppNext').innerHTML =
    `<a class="next-card" href="project.html?id=${nid}"><span class="mini-label">${t('ui.next')}</span><h3>${pick(nxt.title)}</h3><span class="work-arrow">→</span></a>`;
}

window.onLangChange = render;
initLang();
window.scrollTo(0, 0);
