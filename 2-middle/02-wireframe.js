/* 02 와이어프레임 (3:6996) */
{
  const card = (n, x, w, name, text, imgs) => `
  <div class="g card-${n}" data-at="0" style="--d:150">
    <div class="card" style="${px(x, 329, w, 633)}"></div>
    <p class="a p28s c5" style="${px(x + 28, 357)}">0${n}</p>
    <p class="a p28s" style="${px(x + [0, 71, 75, 76][n], 357)};color:#000">${name}</p>
    ${imgs}
    <p class="a p22r c2" style="${px(x + 28, 866)}">${text}</p>
  </div>`;
  deck.push(`
<section class="scene middle" id="wireframe">
  <p class="a k">Wireframe</p>
  <h2 class="a h" data-at="0">와이어프레임으로
온보딩부터 긴 휴식까지 흐름을 먼저 잡았어요</h2>
  <p class="a pg"></p>
  ${card(1, 64, 1064, '온보딩', `나를 닮은 작은 나를 만들고, 언제 어떤 말로 휴식을 권할지 정해요
<span class="c4">직접 꾸미기  →  휴식 제안 설정  →  내 말 고르기</span>`,
    part.img('mid-02-a', 88, 418, 677, 427) + part.img('mid-02-b', 777, 418, 327, 207) + part.img('mid-02-c', 777, 638, 327, 207))}
  ${card(2, 1152, 340, '짧은 휴식', `지금 상태를 근거로
3분 정도 짧게 쉬기를 권해요`, part.img('mid-02-d', 1176, 418, 292, 78) + part.img('mid-02-e', 1176, 505, 292, 292))}
  ${card(3, 1516, 340, '긴 휴식', `작은 나를 문으로 끌어다 놓으면
함께 쉬어요`, part.img('mid-02-f', 1540, 418, 292, 78) + part.img('mid-02-g', 1540, 505, 292, 322))}
</section>`);
}
