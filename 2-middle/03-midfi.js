/* 03 Mid-Fi (3:7092) */
{
  const card = (n, x, y, w, h, name, gap, imgs) => `
  <div class="g" data-at="0" style="--d:${80 * n}">
    <div class="a" style="${px(x, y, w, h)};border-radius:24px;background:var(--line2)"></div>
    <p class="a or" style="${px(x + 24, y + 18)};font:600 18px/1.45 Pretendard;letter-spacing:-.01em">0${n}</p>
    <p class="a c1" style="${px(x + 24 + gap, y + 17)};font:600 20px/1.45 Pretendard;letter-spacing:-.01em">${name}</p>
    ${imgs}
  </div>`;
  deck.push(`
<section class="scene middle" id="midfi">
  <p class="a k">Mid-Fi</p>
  <h2 class="a h" data-at="0">색과 캐릭터를 입혀, 이후 평가와 검증을 대비했어요.</h2>
  <p class="a pg"></p>
  ${card(1, 64, 192, 1207.9, 431.1, '온보딩', 30, part.img('mid-03-a', 82, 243, 580, 362) + part.img('mid-03-b', 674, 243, 580, 362))}
  ${card(2, 1291.9, 192, 564.1, 431.1, '홈 · 하루 계획', 33, part.img('mid-03-c', 1310, 243, 528, 362))}
  ${card(3, 64, 643, 661, 388.9, '짧은 휴식', 33, part.img('mid-03-d', 82, 694, 318, 320) + part.img('mid-03-e', 404, 690, 310, 332))}
  ${card(4, 745, 643.1, 545.5, 388.9, '긴 휴식', 33, part.img('mid-03-f', 763, 694, 510, 320))}
  ${card(5, 1310.5, 643.1, 545.5, 388.9, '마감 모드', 33, part.img('mid-03-g', 1328, 694, 510, 320) + `<i class="a breath" style="${px(1331, 697, 503, 314)};border-radius:16px;box-shadow:inset 0 0 46px 14px rgba(255,139,36,.85)"></i>`)}
</section>`);
}
