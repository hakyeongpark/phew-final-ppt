/* 장표 엔진. 빌드 없이 그대로 돌아간다.
   - 장면: <section class="scene" id="..." data-steps="N">
   - 단계: 장면 안 요소에 data-at="k" (k단계부터 보임), data-until="k" (k단계부터 사라짐)
   - 이어지는 요소: 앞뒤 장면에 같은 data-fly="이름"을 주면 자리를 옮겨 가며 이어진다
   - 숫자 올리기: data-count="73" (data-dec 소수 자리, data-dur 밀리초)
   - 그림·영상: src 대신 data-src를 쓰면 그 장면 근처에 왔을 때만 불러온다
   - 장표 파일: .js 파일 하나에 장표 하나. deck.push(`<section …>`) 로 쓰면 index.html 에 적힌 그 자리에 들어간다
   - 아래는 class="scene middle" 인 장면에서만 쓴다(모양은 2-middle/middle.css)
     · 들어올 때마다 등장이 처음부터 나온다. 어디를 눌러도 다음으로 간다. 커서는 레이저 포인터
     · 쪽 번호: <p class="a pg"></p> 에 자동으로 채운다. data-no="31" 을 주면 거기부터 31, 32… 로 센다
     · data-count 에 data-wait(기다리는 시간, 밀리초), 영상에 data-play="k"(k단계에서 처음부터 재생, loop 를 같이 주면 반복)
     · data-out="밀리초": 다음 장표로 갈 때 그동안 .out 이 붙어 새 장표 위에 남는다
   - 주소: #장면번호 또는 #장면번호.단계, ?static 을 붙이면 움직임 없이 끝 상태만 보인다 */
(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const stage = document.getElementById('stage');
  const scenes = $$('.scene', stage);
  const own = s => !!s && s.classList.contains('middle');
  let page = 0;
  scenes.forEach(s => {
    page = +s.dataset.no || page + 1;
    if (own(s)) $$('.pg', s).forEach(p => { p.textContent = String(page).padStart(2, '0'); });
  });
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

  function count(el, now) {
    const to = +el.dataset.count, dec = +el.dataset.dec || 0, dur = +el.dataset.dur || 1100, wait = +el.dataset.wait || 0;
    cancelAnimationFrame(el._raf);
    if (STATIC || now) { el.textContent = to.toFixed(dec); return; }
    const t0 = performance.now() + wait;
    const tick = t => {
      const k = clamp((t - t0) / dur, 0, 1), e = 1 - Math.pow(1 - k, 3);
      el.textContent = (to * e).toFixed(dec);
      if (k < 1) el._raf = requestAnimationFrame(tick);
    };
    el.textContent = (0).toFixed(dec);
    el._raf = requestAnimationFrame(tick);
  }

  /* now: 움직임 없이 바로 그 단계 모습으로 */
  function applyStep(scene, k, now) {
    scene.dataset.step = k;
    $$('[data-at],[data-until]', scene).forEach(el => {
      const a = +el.dataset.at || 0, u = el.dataset.until === undefined ? Infinity : +el.dataset.until;
      el.classList.toggle('in', k >= a && k < u);
    });
    $$('[data-count]', scene).forEach(el => {
      const host = el.closest('[data-at],[data-until]');
      const on = !host || host.classList.contains('in');
      const gone = own(scene) && !!host && k >= +host.dataset.until;
      if ((on || gone) && !el._ran) { el._ran = true; count(el, now || gone); }
      else if (!on && !gone) el._ran = false;
    });
    $$('video[data-autoplay]', scene).forEach(v => {
      const host = v.closest('[data-at],[data-until]');
      if (!host || host.classList.contains('in')) v.play().catch(() => {});
      else v.pause();
    });
    $$('video[data-play]', scene).forEach(v => {
      if (+v.dataset.play !== k) return v.pause();
      v.currentTime = 0;
      v.play().catch(() => {});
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

  /* 중간 장표용: 앞 모습 위로 새 모습이 겹쳐 나타나며 같이 움직인다 */
  function flyOver(prev, next) {
    if (STATIC || !prev) return;
    const sr = stage.getBoundingClientRect();
    const pairs = $$('[data-fly]', next).map(b => {
      const a = prev.querySelector(`[data-fly="${CSS.escape(b.dataset.fly)}"]`);
      if (!a) return null;
      let o = 1;
      for (let e = b; e !== next; e = e.parentElement) o *= getComputedStyle(e).opacity;
      return { a, b, o, from: a.getBoundingClientRect(), to: b.getBoundingClientRect() };
    }).filter(Boolean);
    if (!pairs.length) return () => {};
    return () => pairs.forEach(({ a, b, o, from, to }) => {
      if (!from.width || !to.width) return;
      const box = stage.appendChild(document.createElement('div'));
      box.className = 'fliers middle';
      const copy = (el, r, opacity, transform) => {
        const f = el.cloneNode(true);
        f.removeAttribute('data-fly'); f.removeAttribute('id'); f.classList.add('flier');
        f.style.cssText += `;left:${(r.left - sr.left) / scale}px;top:${(r.top - sr.top) / scale}px;width:${r.width / scale}px;height:${r.height / scale}px;--fly:${FLY}ms`;
        Object.assign(f.style, { opacity, transform });
        return box.appendChild(f);
      };
      const move = (p, q) => `translate(${(q.left - p.left) / scale}px,${(q.top - p.top) / scale}px) scale(${q.width / p.width},${q.height / p.height})`;
      const f = copy(a, from, 1, 'none'), g = copy(b, to, 0, move(to, from));
      a.classList.add('hold'); b.classList.add('hold');
      g.getBoundingClientRect();
      Object.assign(f.style, { transform: move(from, to), opacity: o < 1 ? 0 : 1 });
      Object.assign(g.style, { transform: 'none', opacity: o });
      setTimeout(() => { box.remove(); a.classList.remove('hold'); b.classList.remove('hold'); }, FLY + 40);
    });
  }

  let outs = 0;
  const clearOut = () => { clearTimeout(outs); scenes.forEach(s => s.classList.remove('out', 'flat')); };

  /* 중간 장표로 들어갈 때. 다시 와도 등장이 처음부터 보이고, 뒤로 와서 끝 단계부터 보이면 움직임 없이 */
  function enter(prev, next, k) {
    if (prev) { prev.classList.remove('on'); leave(prev); }
    next.classList.add('jump');
    next.classList.toggle('still', k > 0);
    $$('.in', next).forEach(el => el.classList.remove('in'));
    applyStep(next, k, k > 0);
    const run = own(prev) && flyOver(prev, next);
    if (!k) $$('.in', next).forEach(el => el.classList.remove('in'));
    $$('[data-at],[data-until],.asis,.tobe', next).forEach(el => getComputedStyle(el).opacity);
    next.classList.remove('jump');
    next.classList.add('on');
    if (!k) applyStep(next, 0);
    if (run) run();
  }

  function show(i, k) {
    i = clamp(i, 0, scenes.length - 1);
    const next = scenes[i];
    k = clamp(k, 0, steps(next));
    if (i !== cur) {
      const prev = scenes[cur];
      hydrate(i); hydrate(i + 1); hydrate(i - 1);
      clearOut();
      if (!STATIC && own(prev) && prev.dataset.out && i === cur + 1) {
        prev.classList.add('out'); next.classList.add('flat');
        outs = setTimeout(clearOut, +prev.dataset.out);
      }
      document.documentElement.classList.toggle('laser', own(next) && !STATIC);
      cur = i;
      if (own(next)) enter(prev, next, k);
      else {
        const run = own(prev) ? null : fly(prev, next);
        if (prev) { prev.classList.remove('on'); leave(prev); }
        next.classList.add('on');
        applyStep(next, k);
        if (run) run();
      }
    } else { next.classList.remove('still'); applyStep(next, k); }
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

  /* 화면 왼쪽 1/4을 누르면 뒤로, 나머지는 앞으로. 중간 장표는 어디를 눌러도 앞으로. 조작이 필요한 요소에는 data-nonav */
  addEventListener('click', e => {
    if (e.target.closest('a,button,input,video[controls],[data-nonav]')) return;
    e.clientX < innerWidth / 4 && !own(scenes[cur]) ? back() : fwd();
  });

  /* 레이저 포인터 커서. 2.5초 멈추면 숨는다 */
  if (!STATIC) {
    const laser = document.body.appendChild(document.createElement('div'));
    laser.id = 'laser';
    let idle;
    addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      laser.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
      laser.classList.add('on');
      clearTimeout(idle);
      idle = setTimeout(() => laser.classList.remove('on'), 2500);
    });
    document.documentElement.addEventListener('pointerleave', () => laser.classList.remove('on'));
  }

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
