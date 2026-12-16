/* 장표 엔진. 빌드 없이 그대로 돌아간다.
   - 장면: <section class="scene" id="..." data-steps="N">
   - 단계: 장면 안 요소에 data-at="k" (k단계부터 보임), data-until="k" (k단계부터 사라짐)
   - 이어지는 요소: 앞뒤 장면에 같은 data-fly="이름"을 주면 자리를 옮겨 가며 이어진다
   - 숫자 올리기: data-count="73" (data-dec 소수 자리, data-dur 밀리초)
   - 그림·영상: src 대신 data-src를 쓰면 그 장면 근처에 왔을 때만 불러온다
   - 주소: #장면번호 또는 #장면번호.단계, ?static 을 붙이면 움직임 없이 끝 상태만 보인다 */
(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const stage = document.getElementById('stage');
  const scenes = $$('.scene', stage);
  const no = document.getElementById('no');
  const bar = document.getElementById('bar');
  const W = 1920, H = 1080, FLY = 800;
  const STATIC = new URLSearchParams(location.search).has('static');
  if (STATIC) document.documentElement.classList.add('static');

  let cur = -1, step = 0, scale = 1;
  const steps = s => +s.dataset.steps || 0;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function fit() {
    scale = Math.min(innerWidth / W, innerHeight / H);
    stage.style.transform = `translate(-50%,-50%) scale(${scale})`;
  }

  /* 근처 장면의 그림·영상만 불러온다 */
  function hydrate(i) {
    const s = scenes[i];
    if (!s || s._hydrated) return;
    s._hydrated = true;
    $$('[data-src]', s).forEach(el => { el.src = el.dataset.src; el.removeAttribute('data-src'); });
  }

  function count(el) {
    const to = +el.dataset.count, dec = +el.dataset.dec || 0, dur = +el.dataset.dur || 1100;
    cancelAnimationFrame(el._raf);
    if (STATIC) { el.textContent = to.toFixed(dec); return; }
    const t0 = performance.now();
    const tick = t => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = (to * e).toFixed(dec);
      if (k < 1) el._raf = requestAnimationFrame(tick);
    };
    el.textContent = (0).toFixed(dec);
    el._raf = requestAnimationFrame(tick);
  }

  function applyStep(scene, k) {
    scene.dataset.step = k;
    $$('[data-at],[data-until]', scene).forEach(el => {
      const a = +el.dataset.at || 0, u = el.dataset.until === undefined ? Infinity : +el.dataset.until;
      el.classList.toggle('in', k >= a && k < u);
    });
    $$('[data-count]', scene).forEach(el => {
      const host = el.closest('[data-at],[data-until]');
      const on = !host || host.classList.contains('in');
      if (on && !el._ran) { el._ran = true; count(el); }
      else if (!on) el._ran = false;
    });
    $$('video[data-autoplay]', scene).forEach(v => {
      const host = v.closest('[data-at],[data-until]');
      if (!host || host.classList.contains('in')) v.play().catch(() => {});
      else v.pause();
    });
  }

  function leave(scene) {
    $$('video', scene).forEach(v => v.pause());
    $$('[data-count]', scene).forEach(el => { el._ran = false; });
  }

  /* 같은 data-fly 이름을 가진 요소를 앞 장면 자리에서 새 장면 자리로 옮긴다 */
  function fly(prev, next) {
    if (STATIC || !prev) return;
    const sr = stage.getBoundingClientRect();
    const pairs = $$('[data-fly]', next).map(b => {
      const a = prev.querySelector(`[data-fly="${CSS.escape(b.dataset.fly)}"]`);
      return a ? { a, b, from: a.getBoundingClientRect() } : null;
    }).filter(Boolean);
    if (!pairs.length) return () => {};
    return () => pairs.forEach(({ a, b, from }) => {
      const to = b.getBoundingClientRect();
      if (!from.width || !to.width) return;
      const f = a.cloneNode(true);
      f.removeAttribute('data-fly'); f.removeAttribute('id'); f.classList.add('flier');
      f.style.cssText += `;left:${(from.left - sr.left) / scale}px;top:${(from.top - sr.top) / scale}px;width:${from.width / scale}px;height:${from.height / scale}px;--fly:${FLY}ms`;
      a.classList.add('hold'); b.classList.add('hold');
      stage.appendChild(f);
      f.getBoundingClientRect();
      f.style.transform = `translate(${(to.left - from.left) / scale}px,${(to.top - from.top) / scale}px) scale(${to.width / from.width},${to.height / from.height})`;
      setTimeout(() => { f.remove(); a.classList.remove('hold'); b.classList.remove('hold'); }, FLY + 40);
    });
  }

  function show(i, k) {
    i = clamp(i, 0, scenes.length - 1);
    const next = scenes[i];
    k = clamp(k, 0, steps(next));
    if (i !== cur) {
      const prev = scenes[cur];
      hydrate(i); hydrate(i + 1); hydrate(i - 1);
      const run = fly(prev, next);
      if (prev) { prev.classList.remove('on'); leave(prev); }
      next.classList.add('on');
      cur = i;
      applyStep(next, k);
      if (run) run();
    } else applyStep(next, k);
    step = k;
    const h = '#' + (cur + 1) + (step ? '.' + step : '');
    if (location.hash !== h) history.replaceState(null, '', h);
    if (no) no.textContent = (cur + 1) + ' / ' + scenes.length;
    if (bar) bar.style.width = ((cur + (steps(next) ? step / (steps(next) + 1) : 0) + 1) / scenes.length * 100) + '%';
  }

  const fwd = () => step < steps(scenes[cur]) ? show(cur, step + 1) : cur < scenes.length - 1 && show(cur + 1, 0);
  const back = () => step > 0 ? show(cur, step - 1) : cur > 0 && show(cur - 1, steps(scenes[cur - 1]));
  const fromHash = () => {
    const m = /^#(\d+)(?:\.(\d+))?$/.exec(location.hash);
    show(m ? +m[1] - 1 : 0, m && m[2] ? +m[2] : 0);
  };

  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    const k = e.key;
    if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown' || k === ' ' || k === 'Enter') { e.preventDefault(); fwd(); }
    else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp' || k === 'Backspace') { e.preventDefault(); back(); }
    else if (k === 'Home') show(0, 0);
    else if (k === 'End') show(scenes.length - 1, 0);
    else if (k === 'f' || k === 'F') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {});
    else if (k === 'n' || k === 'N') document.documentElement.classList.toggle('hud');
  });

  /* 화면 왼쪽 1/4을 누르면 뒤로, 나머지는 앞으로. 조작이 필요한 요소에는 data-nonav */
  addEventListener('click', e => {
    if (e.target.closest('a,button,input,video[controls],[data-nonav]')) return;
    e.clientX < innerWidth / 4 ? back() : fwd();
  });

  let tx = null;
  addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  addEventListener('touchend', e => {
    if (tx === null) return;
    const d = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(d) > 40) d < 0 ? fwd() : back();
  }, { passive: true });

  addEventListener('resize', fit);
  addEventListener('hashchange', fromHash);
  fit(); fromHash();
  requestAnimationFrame(() => document.documentElement.classList.add('ready'));
})();
