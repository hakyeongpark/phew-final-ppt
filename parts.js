/* 여러 장표가 같이 쓰는 조각. 장표 파일에서 ${part.이름(...)} 으로 부른다 */
const px = (x, y, w, h) => `left:${x}px;top:${y}px` + (w === undefined ? '' : `;width:${w}px`) + (h === undefined ? '' : `;height:${h}px`);

const part = {
  /* 그림. name 은 assets/img 안의 파일 이름(확장자 빼고) */
  img: (name, x, y, w, h, css = '') =>
    `<img class="a" data-src="assets/img/${name}.webp" alt="" width="${w}" height="${h}" style="${px(x, y, w, h)};${css}">`,

  /* 프로토타입 녹화. k단계에서 처음부터 재생된다. 같은 자리에 part.img 를 먼저 깔아 두면 불러오는 동안 그 그림이 보인다 */
  clip: (name, x, y, w, h, k, css = '', loop = true) =>
    `<video class="a" data-src="assets/video/${name}.mp4" data-play="${k}" muted${loop ? ' loop' : ''} playsinline preload="auto" style="${px(x, y, w, h)};object-fit:cover;${css}"></video>`,

  /* k단계에서 색이 켜지는 글자. d = 늦추기(ms) */
  key: (text, k, d, color = 'or') => `<span class="key" style="--d:${d}"><i>${text}</i><b class="${color}" data-at="${k}" data-fx="fade" style="--d:${d}">${text}</b></span>`,

  /* 마우스 커서 그림. (x, y) 는 화살표 끝 */
  cursor: (x, y) => `<svg class="a cursor" style="${px(x - 3, y - 3)}" width="38" height="46" viewBox="0 0 38 46"><path d="M3 3v32l8.2-7.6 5.6 13 6.4-2.8-5.5-12.7H29z" fill="#fff" stroke="#12171D" stroke-width="3" stroke-linejoin="round"/></svg>`,

  /* 간지: 태그, 제목, 설명 (05, 11, 20). 빛이 해 뜨듯 올라오고 글자가 차례로 */
  divider: (id, tag, title, desc) => `
<section class="scene middle" id="${id}" style="background:#F8F9FA">
  <p class="a pg"></p>
  <div class="g" data-at="0" style="--y:380px;--t:2s"><div class="glow"></div></div>
  <div class="g" data-at="0" style="--d:350"><div class="box tag" style="left:50%;top:369px;height:56px;padding:0 26px;transform:translateX(-50%);border-radius:100px;background:var(--orange2);color:#fff;font:700 26px/1.45 Pretendard;letter-spacing:-.02em">${tag}</div></div>
  <h2 class="a tc c1" data-at="0" style="--d:500;${px(0, 458, 1920)};font:600 64px/1.4 Pretendard;letter-spacing:-.02em">${title}</h2>
  <p class="a tc c4" data-at="0" style="--d:650;${px(0, 669, 1920)};font:500 28px/1.5 Pretendard;letter-spacing:-.02em">${desc}</p>
</section>`,

  /* 휴리스틱 개선 장표의 위쪽 태그와 가운데 제목 (08, 09, 10) */
  heHead: (tag, title, fly = '') => `
  <p class="a k">Heuristic Evaluation</p>
  <p class="a pg"></p>
  <div class="a" style="${px(0, 64, 1920, 78)};display:flex;justify-content:center"><div class="box he-tag p32s c3" ${fly && `data-fly="${fly}"`} style="position:relative;height:78px;padding:0 32px;border-radius:16px;background:#fff">${tag}</div></div>
  <h2 class="a h mid" data-at="0" style="top:167px">${title}</h2>`,

  /* 휴리스틱 피드백 목록. rows = [[내용, 항목], …] */
  heList: (x, right, head, color, rows) => `
  <p class="a p22s" style="${px(x, 299)};color:${color}">${head}</p>
  ${rows.map(([t, tag], i) => `<div class="g row"><i class="bl" style="${px(x, 367.5 + 41 * i)}"></i><p class="a p22r" style="${px(x + 24, 355 + 41 * i)};color:#141518">${t}</p>${tag ? `<p class="a p22r c4" style="right:${1920 - right}px;top:${355 + 41 * i}px">${tag}</p>` : ''}</div>`).join('')}`,

  /* AS IS / TO BE 알약 (08, 09) */
  hePill: (x, y, w, on, text) =>
    `<div class="box" style="${px(x, y, w, 40)};border-radius:20px;background:${on ? 'var(--orange2)' : '#F2F4F6'};color:${on ? '#fff' : '#6B7684'};font:600 22px/normal SUIT;letter-spacing:-.02em">${text}</div>`,

  /* AS IS / TO BE 비교 (16~19). 화면은 assets/video/mid-번호-asis|tobe.mp4 가 반복 재생되고, 밑의 그림은 영상을 불러오는 동안만 보인다. 단계에 따라 한쪽씩 밝아진다. 섹션에 data-steps="1" data-compare 를 준다. o = { y 카드 위치, h 카드 높이, pill 알약 y, big 글자가 큰 장표인지 } */
  compare: (n, o, cards) => cards.map(([title, desc], i) => {
    const [x, mx] = o.x[i], be = i === 1;
    const name = `mid-${n}-${be ? 'tobe' : 'asis'}`;
    return `
  <div class="g" data-at="0" style="--d:${250 + 130 * i}"><div class="g ${be ? 'tobe' : 'asis'}">
    <div class="a" style="${px(x, o.y, 846, o.h)};border-radius:24px;background:var(--bg2)"></div>
    <div class="box" style="${px(mx, o.pill, 84, 34)};border-radius:17px;background:${be ? 'var(--orange2)' : 'var(--ink)'};color:#fff;font:700 18px/normal Pretendard">${be ? 'TO BE' : 'AS IS'}</div>
    <p class="a tc c1" style="${px(mx, o.title, 761)};${o.big ? 'font:600 28px/1.45 Pretendard;letter-spacing:-.02em' : 'font:700 26px/1.45 Pretendard'}">${title}</p>
    <p class="a tc c3" style="${px(mx, o.desc + (o.big ? 0 : 1), 761)};font:400 ${o.big ? 22 : 19}px/1.42 Pretendard">${desc}</p>
    <div class="a media" style="${px(mx, o.media, 761, 475.5)};overflow:hidden"><div class="g view">
    ${part.img(name, 0, 0, 761, 475.5)}
    <video class="a" data-src="assets/video/${name}.mp4" data-play="${i}" muted loop playsinline preload="auto" style="${px(0, 0, 761, 475.5)};object-fit:cover"></video>
    </div></div>
  </div></div>`;
  }).join(''),

  /* A안 / B안 머리말 (24, 25, 28, 29, 30) */
  ab: (x, y, label, look, text) => {
    const [bg, fg, body] = { a: ['#FFEBE6', '#F36042', 'var(--ink)'], b: ['#E6F5FF', '#1A6AFF', 'var(--ink)'], w: ['#fff', '#1A1C20', '#E3E7EB'] }[look];
    return `
    <div class="box" style="${px(x, y, 120, 80)};border-radius:16px;background:${bg};color:${fg};font:600 28px/normal Pretendard">${label}</div>
    <p class="a s28m" style="${px(x + 148, y + 1)};color:${body}">${text}</p>`;
  },

  /* 참여자 말풍선 2개 (24, 25, 28, 29). 1단계에서 d 만큼 기다렸다가 차례로 */
  bubbles: (x, y, first, second, d) => `
  <div class="a s24m bubble2" data-at="1" data-fx="chat" style="--d:${d + 450};${px(x + 135, y + 105, 440, 82)};padding:25px 40px 23px;border-radius:40px 40px 40px 8px;background:#EEF1F4;color:#5C6066">${second}</div>
  <div class="a s24m bubble1" data-at="1" data-fx="chat" style="--d:${d};${px(x, y, 440, 116)};padding:25px 40px 23px;border-radius:40px 40px 40px 8px;background:#F3F5F8;color:#5C6066">${first}</div>`,

  /* 어두운 배경 위 이름표 (25, 26, 27) */
  darkLabel: (x, y, w, text) =>
    `<div class="box wh" style="${px(x, y, w, 64)};border-radius:16px;background:rgba(255,255,255,.1);font:600 22px/normal Pretendard">${text}</div>`,
};
