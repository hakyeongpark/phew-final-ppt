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
  const row = (name, id, cls) => `<button type="button" class="${cls}" data-go="${page(id)}"><span>${name}</span><span>${two(page(id))}</span></button>`;

  const nav = document.createElement('nav');
  nav.id = 'nav';
  nav.setAttribute('aria-label', '목차');
  nav.dataset.nonav = '';
  nav.innerHTML = `
    <div class="tabs">${TOC.map(t => `<button type="button" data-go="${page(t.at)}">${t.name}</button>`).join('')}</div>
    <button type="button" class="now" aria-expanded="false" aria-label="모든 목차 보기"><span></span><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9L12 17L20 9" stroke="#BCC1CC" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <div class="list">${TOC.map(t => row(t.name, t.at, 'big') + (t.sub || []).map(s => row(s[0], s[1], 'small')).join('')).join('')}</div>`;
  stage.appendChild(nav);

  const tabs = [...nav.querySelectorAll('.tabs button')];
  const now = nav.querySelector('.now');
  const open = on => { nav.classList.toggle('open', on); now.setAttribute('aria-expanded', on); };
  const mark = () => {
    const n = parseInt(location.hash.slice(1), 10) || 1;
    now.firstElementChild.textContent = 'p. ' + two(n);
    const k = tabs.filter(b => +b.dataset.go <= n).length - 1;
    tabs.forEach((b, i) => { b.classList.toggle('on', i === k); b.setAttribute('aria-current', i === k); });
  };
  /* 장표가 넘어가면 deck.js 가 #no 를 고친다. 그때 같이 맞춘다 */
  new MutationObserver(mark).observe(document.getElementById('no'), { childList: true });
  mark();

  nav.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b === now) return open(!nav.classList.contains('open'));
    open(false);
    location.hash = '#' + b.dataset.go;
  });
  nav.addEventListener('mousedown', e => e.preventDefault());   // 누른 뒤에도 방향키가 장표를 넘기게
  nav.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') e.stopPropagation(); });

  const show = on => { nav.classList.toggle('show', on); if (!on) open(false); };
  addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    const r = stage.getBoundingClientRect(), y = (e.clientY - r.top) / r.height * 1080;
    show(y < (nav.classList.contains('show') ? 155 : 90) || nav.classList.contains('open') && !!e.target.closest('#nav .list'));
  });
  document.documentElement.addEventListener('pointerleave', () => show(false));
})();
