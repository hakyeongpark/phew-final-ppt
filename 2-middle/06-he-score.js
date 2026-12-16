/* 06 휴리스틱 점수 (3:6795) */
{
  const rings = [[274.1, 365.2, 1], [326.5, 420.2, .8], [378.8, 475.2, .6], [431.1, 530.2, .4], [483.4, 585.2, .2]];
  const penta = 'M261.58 0L523.16 190.04L423.25 497.57H99.91L0 190.04Z';
  const dots = [[528.4, 404.6], [716.7, 571.7], [633.5, 777.5], [397.4, 813.1], [329.6, 568.3]];
  const tags = [['학습용이성', '4.15', 480, 242, 112], ['효율성', '3.60', 821, 494, 113], ['유용성', '3.25', 685, 879, 112], ['호감도/재미', '4.05', 256, 879, 119], ['심미성', '3.80', 137, 494, 113]];
  /* 0부터 올라가는 점수 */
  const num = v => `<span data-count="${v}" data-dec="2" data-wait="500">${v}</span>`;
  const pill = 'border-radius:99px;font:600 24px/normal SUIT;letter-spacing:-.02em';
  const low = n => n === '효율성' || n === '유용성';
  const bars = [['학습용이성', '4.15', 279.1], ['효율성', '3.60', 242.1], ['유용성', '3.25', 218.6], ['호감도/재미', '4.05', 272.4], ['심미성', '3.80', 255.6]];
  deck.push(`
<section class="scene middle" id="he-score" data-steps="1" style="background:#F8F9FA">
  <p class="a k">Heuristic Evaluation</p>
  <h2 class="a h" data-at="0">휴리스틱 결과를 보니, 효율성과 유용성을 중심으로 개선이 필요했어요.</h2>
  <p class="a pg"></p>

  <div class="g radar">
  <svg class="a" width="1920" height="1080" viewBox="0 0 1920 1080" fill="none" style="left:0;top:0">
    ${rings.map(([x, y, s], i) => `<g class="open" data-at="0" style="--d:${250 + 60 * (4 - i)};--t:.9s"><path d="${penta}" transform="translate(${x} ${y}) scale(${s})" vector-effect="non-scaling-stroke" stroke-width=".92" ${i ? 'stroke="#7A7A7A" stroke-dasharray="5.5 5.5"' : 'stroke="#D1D4DB" fill="#F9FAFB"'}/></g>`).join('')}
    <g class="open" data-at="0" style="--d:500;--t:1.1s">
      <path d="M198.8 0L387.14 167.09L303.89 372.92L67.85 408.52L0 163.69Z" transform="translate(336.9 411.9)" fill="#E5E8EC" fill-opacity=".5" stroke="#A7ADB8" stroke-width="2.75"/>
      ${dots.map(([x, y]) => `<circle cx="${x + 7.35}" cy="${y + 7.35}" r="5.5" fill="#fff" stroke="#646D79" stroke-width="3.7"/>`).join('')}
    </g>
  </svg>
  <div class="box c2" data-at="0" data-fx="fade" style="--d:350;${px(419, 600, 234, 77)};border-radius:99px;background:#fff;font:700 36px/normal SUIT;letter-spacing:-.02em">평균 ${num('3.77')}점</div>
  </div>
  ${tags.map(([n, v, x, y, w], i) => `
  <div class="g tag ${low(n) ? 'low' : ''}" data-at="0" style="--d:${500 + 110 * i}"><div class="g dim">
    <p class="a tc" style="${px(x, y, w)};font:600 22px/normal SUIT;letter-spacing:-.02em;color:#4E5460">${n}</p>
    <div class="box" style="${px(x, y + 35, w, 54)};${pill};background:#fff;color:#323A44;box-shadow:0 4px 32px #F3F6FA">${num(v)}</div>
    ${low(n) ? `<div class="box" data-at="1" data-fx="fade" style="${px(x, y + 35, w, 54)};${pill};font-weight:700;background:#FFE8E8;color:#EF4444">${v}</div>` : ''}
  </div></div>`).join('')}

  <div class="g" data-at="0" style="--d:200">
  <div class="card" style="${px(1058, 331, 724.3, 592.8)};border-radius:40px"></div>
  <div class="g avg">
  <p class="a p24m c4" style="${px(1122, 395)}">평균</p>
  <p class="a p24m c4" style="right:202.7px;top:395px">${num('3.77')}</p>
  </div>
  <i class="a" style="${px(1122, 454, 596.3, 1)};background:#E5E8EB"></i>
  ${bars.map(([n, v, w], i) => `
  <div class="g bar ${low(n) ? 'low' : ''}">
    <p class="a p28s c2" style="${px(1122, 494.8 + 81 * i)}">${n}</p>
    <i class="a" style="${px(1282, 509.5 + 81 * i, 336.3, 11.8)};border-radius:6px;background:#F2F3F5"></i>
    <div class="a" data-at="0" data-fx="wipe" style="${px(1282, 509.5 + 81 * i, w, 11.8)};border-radius:6px;--d:500;--t:1.1s;--e:cubic-bezier(.215,.61,.355,1)"><i style="display:block;height:100%;border-radius:6px;background:var(--line)"></i></div>
    <p class="a p28s c2" ${low(n) ? 'data-until="1" data-fx="fade"' : ''} style="right:202.7px;top:${494.8 + 81 * i}px">${num(v)}</p>
    ${low(n) ? `<i class="a" data-at="1" data-fx="fade" style="${px(1282, 509.5 + 81 * i, w, 11.8)};border-radius:6px;background:#EF4444"></i>
    <p class="a p28s red" data-at="1" data-fx="fade" style="right:202.7px;top:${494.8 + 81 * i}px">${v}</p>` : ''}
  </div>`).join('')}
  </div>
</section>`);
}
