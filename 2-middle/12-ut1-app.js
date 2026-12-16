/* 12 UT용 앱 (3:7841) */
{
  const badge = (n, x, y) => `<div class="box wh" style="${px(x + 3.35, y + 3.35, 38, 38)};border-radius:50%;background:var(--orange);box-shadow:0 0 0 6.7px #fff;font:900 24.6px/normal SUIT">${n}</div>`;
  const note = (n, y, title, text) => `
    <div class="box wh" style="${px(1232, y + 4.5, 32, 32)};border-radius:50%;background:var(--orange);font:800 18px/normal SUIT">${n}</div>
    <p class="a p28s c2" style="${px(1276, y)}">${title}</p>
    <p class="a p22r c2" style="${px(1232, y + 53)}">${text}</p>`;
  const poses = [['걷기', 32], ['달리기', 47], ['앉기', 32], ['눕기', 32], ['놓침', 32]];
  deck.push(`
<section class="scene middle" id="ut1-app" data-steps="2" style="background:#F8F9FA">
  <p class="a k">User Test 01</p>
  <h2 class="a h mid ls0" data-at="0">참여자 맥북에 1차 UT용 앱을 설치해
실제 메뉴바와 알림으로 테스트했어요</h2>
  <p class="a pg"></p>
  <div class="a mac" data-at="0" style="--d:150;${px(64, 343, 1079, 626.2)};border-radius:22.4px;overflow:hidden;background:linear-gradient(157deg,#4A505A,#2B2F36 72%)">
    <div class="a cam" style="left:-64px;top:-343px;width:1920px;height:1080px">
      <i class="a" style="${px(64, 343, 1079, 35.8)};background:rgba(242,243,245,.92)"></i>
      <p class="a" style="${px(86.4, 351.9)};font:600 15.7px/normal SUIT;letter-spacing:-.02em;color:#282C33">참여자가 쓰던 앱    파일    편집    보기</p>
      ${part.img('mid-12-icon', 857.5, 343, 36.5, 35.5)}
      <p class="a" style="${px(918.3, 351.9)};font:400 15.7px/normal SUIT;letter-spacing:-.02em;color:#282C33">Wi-Fi    목 13:05</p>
      ${part.img('mid-12-task', 63.9, 390, 756, 571.5)}
      ${part.img('mid-12-card', 822, 392.2, 313.5, 335.5)}
      ${badge(1, 904.8, 378.8)}${badge(2, 813.2, 524.1)}${badge(3, 72.9, 644.9)}
    </div>
  </div>
  <div class="g note1"><div class="g" data-at="0" style="--d:310">${note(1, 343, '메뉴바의 작은 나', `사용자의 macOS 메뉴바에 떠요. 앉아 있는 시간에 따라
걷기 → 달리기 → 앉기 → 눕기로 자세가 바뀌고,
제안을 놓치면 빨간 점이 남아요.`)}
    ${poses.map(([n], i) => `<div class="g pose" style="--i:${i};transform-origin:${1260 + 66 * i}px 545px">${part.img('mid-12-pose' + (i + 1), 1232 + 66 * i, 511, 56, 56)}<p class="a tc" style="${px(1232 + 66 * i, 571, 56)};font:400 18px/normal SUIT;letter-spacing:-.02em;color:#6B7684">${n}</p></div>`).join('')}
  </div></div>
  <div class="g note2"><div class="g" data-at="0" style="--d:420">${note(2, 657, '휴식 제안 카드', `짧은 휴식과 긴 휴식을 제안해요.
수락하면 휴식 화면이 화면 전체를 덮고,
마감 블록에서는 오른쪽 아래에서 숨 고르기를 안내해요.`)}</div></div>
  <div class="g note3"><div class="g" data-at="0" style="--d:530">${note(3, 873, '업무환경 조성을 위한 과제', `참여자는 과제 창으로 일을 해요.
빈 곳을 누르면 뒤에 있는 앱으로 클릭이 그대로 지나가요.`)}</div></div>
</section>`);
}
