/* 위쪽 메뉴(피그마 4693:97872). 마우스를 화면 위쪽에 올릴 때만 내려온다.
   at 은 그 부분이 시작되는 장면의 id. 장표가 늘거나 줄어도 쪽 번호는 저절로 맞는다 */
(() => {
  if (typeof document === 'undefined') return;   // 검수(check.mjs)는 화면 없이 이 파일을 읽는다
  const TOC = [
    { name: 'Background', at: 's03' },
    { name: 'Exploration', at: 's08', sub: [['Flow&amp;Cultural Model', 's09'], ['Review Matrix', 's14'], ['Positioning Map', 's15']] },
    { name: 'Understanding', at: 's20', sub: [['Workshop', 's21']] },
    { name: 'Solution', at: 's25' },
    { name: 'Evaluation', at: 'evaluation', sub: [['Heuristic Evaluation', 'he'], ['User Test 01', 'ut1'], ['User Test 02', 'ut2']] },
    { name: 'Final Design', at: 's61' },
  ];
  const stage = document.getElementById('stage');
  const ids = [...stage.querySelectorAll('.scene')].map(s => s.id);
  const page = id => ids.indexOf(id) + 1;
  const two = n => String(n).padStart(2, '0');
  const chev = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9L12 17L20 9" stroke="#BCC1CC" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  /* 쪽 목록에서 제목이 시작되는 자리. 흐린 글씨로 끼워 넣는다 */
  const heads = {};
  TOC.forEach(t => [[t.name, t.at], ...(t.sub || [])].forEach(([name, id]) => { heads[page(id)] = name; }));

  const nav = document.createElement('nav');
  nav.id = 'nav';
  nav.setAttribute('aria-label', '목차');
  nav.dataset.nonav = '';
  nav.innerHTML = `
    <div class="tabs">${TOC.map(t => `<div class="tab"><button type="button" class="top" data-go="${page(t.at)}">${t.name}${t.sub ? chev : ''}</button>${t.sub ? `<div class="list">${t.sub.map(([name, id]) => `<button type="button" data-go="${page(id)}"><span>${name}</span><span class="n">${two(page(id))}</span></button>`).join('')}</div>` : ''}</div>`).join('')}</div>
    <div class="now"><button type="button" class="top" aria-expanded="false" aria-label="쪽 목록 보기"><span></span>${chev}</button>
      <div class="list pages">${ids.map((_, i) => `${heads[i + 1] ? `<p>${heads[i + 1]}</p>` : ''}<button type="button" data-go="${i + 1}">p. ${two(i + 1)}</button>`).join('')}</div></div>`;
  stage.appendChild(nav);

  const tabs = [...nav.querySelectorAll('.tab')];
  const now = nav.querySelector('.now');
  const pages = nav.querySelector('.pages');
  /* 목록은 한 번에 하나만 열린다. box = 탭 또는 쪽 번호 칸, 없으면 모두 닫는다 */
  const open = box => [...tabs, now].forEach(b => {
    b.classList.toggle('open', b === box);
    if (b.querySelector('.list')) b.querySelector('.top').setAttribute('aria-expanded', b === box);
  });
  const mark = () => {
    const n = parseInt(location.hash.slice(1), 10) || 1;
    now.querySelector('.top span').textContent = 'p. ' + two(n);
    const k = TOC.filter(t => page(t.at) <= n).length - 1;
    tabs.forEach((b, i) => {
      b.classList.toggle('on', i === k);
      if (i !== k) b.classList.remove('open');
      /* 지금 보고 있는 소제목 */
      const subs = [...b.querySelectorAll('.list button')], m = subs.filter(x => +x.dataset.go <= n).length - 1;
      subs.forEach((x, j) => x.classList.toggle('cur', i === k && j === m));
    });
    pages.querySelectorAll('button').forEach((b, i) => b.classList.toggle('cur', i === n - 1));
  };
  /* 장표가 넘어가면 deck.js 가 #no 를 고친다. 그때 같이 맞춘다 */
  new MutationObserver(mark).observe(document.getElementById('no'), { childList: true });
  mark();

  nav.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const box = b.closest('.tab, .now');
    /* 지금 있는 탭에 소제목이 있으면 펼치고, 나머지는 그 장표로 간다 */
    if (b.classList.contains('top') && box.querySelector('.list') && (box === now || box.classList.contains('on'))) {
      open(box.classList.contains('open') ? null : box);
      const c = pages.querySelector('.cur');
      if (box === now) pages.scrollTop = c.offsetTop - pages.clientHeight / 2;
      return;
    }
    open(null);
    location.hash = '#' + b.dataset.go;
  });
  nav.addEventListener('mousedown', e => e.preventDefault());   // 누른 뒤에도 방향키가 장표를 넘기게
  nav.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') e.stopPropagation(); });

  const show = on => { nav.classList.toggle('show', on); if (!on) open(null); };
  addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    const r = stage.getBoundingClientRect(), y = (e.clientY - r.top) / r.height * 1080;
    show(y < (nav.classList.contains('show') ? 155 : 90) || !!e.target.closest('#nav .open .list'));
  });
  document.documentElement.addEventListener('pointerleave', () => show(false));
})();
