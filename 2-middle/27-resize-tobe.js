/* 27 크기 조절 TO BE (3:8848) */
deck.push(`
<section class="scene middle" id="resize-tobe" data-steps="1" style="background:#FBFDFF">
  <p class="a k">User Test 02</p>
  <p class="a pg"></p>
  <h2 class="a h">유저의 반응을 토대로, B안의 디자인은 유지하면서
크기를 바꾸는 방식만 개선했어요.</h2>
  <div class="a dark" style="${px(0, 264, 1920, 816)};background:var(--dark)"></div>
  <div class="box badge" style="${px(68, 328, 120, 80)};border-radius:16px;background:rgba(28,168,255,.35);color:#B1D8FF;font:600 28px/normal Pretendard">TO BE</div>
  <p class="a s28m" style="${px(68, 435.6)};color:#E3E7EB">이제 리사이즈 핸들은
캐릭터 크기만 바꾸고
하단 중앙 아이콘 탭으로
크기 단계를 바꿔요.</p>
  <div class="g handle">
    <div class="g" data-at="0" style="--d:350">${part.darkLabel(452, 320, 650, '리사이즈 핸들')}
    ${part.img('mid-27-mini', 432, 478, 232, 250)}</div>
    <div class="g" data-at="0" data-fx="fade" style="--d:800"><div class="g grow">${part.img('mid-27-big', 664, 478, 480, 470)}</div></div>
    ${part.cursor(698, 878)}
  </div>
  <div class="g tab" data-at="1">
    ${part.darkLabel(1205, 320, 650, '크기 탭')}
    ${part.img('mid-27-tab', 1180, 482, 700, 512)}
    <i class="dot knob" style="${px(1334, 784, 120, 120)};background:linear-gradient(#DFE0E2,#fff 34%)"></i>
    <svg class="a icons" width="408" height="144" viewBox="1322 772 408 144" fill="none" stroke="#2B313B" stroke-width="6" style="${px(1322, 772)}"><circle cx="1394" cy="844" r="12.5"/><rect x="1514" y="826" width="24" height="36" rx="4"/><rect x="1637" y="831" width="42" height="26" rx="4"/></svg>
  </div>
</section>`);
