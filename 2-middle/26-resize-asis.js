/* 26 크기 조절 AS IS (3:8825) */
deck.push(`
<section class="scene middle" id="resize-asis" data-out="650" style="background:#FBFDFF">
  <p class="a k">User Test 02</p>
  <p class="a pg"></p>
  <h2 class="a h" data-at="0">유저의 반응을 토대로, B안의 디자인은 유지하면서
크기를 바꾸는 방식만 개선했어요.</h2>
  <div class="a dark" style="${px(0, 264, 1920, 816)};background:#1A1C20"></div>
  <div class="box badge" style="${px(68, 328, 120, 80)};border-radius:16px;background:rgba(255,81,33,.3);color:#FFA897;font:600 28px/normal Pretendard">AS IS</div>
  <p class="a s28m" style="${px(68, 436)};color:#E3E7EB">기존에는 좌측 하단의
리사이즈 핸들을 잡고
위젯의 크기를 바꿨다면,</p>
  <div class="g size1" data-at="0" style="--d:200">
    ${part.darkLabel(435, 320, 164, '축소')}
    ${part.img('mid-26-mini1', 424, 410, 188, 190)}
    ${part.img('mid-26-mini2', 415, 602, 197, 190)}
  </div>
  <div class="g size2">
    <div class="g" data-at="0" data-fx="fade" style="--d:1900">${part.darkLabel(616, 320, 315, '확장 1')}</div>
    <div class="a stretch" data-at="0" style="--d:1400;--t:1.1s;--from:translateX(-181px) scale(.5,.333);${px(616, 426, 315, 472.5)}">${part.img('mid-26-wide1', 0, 0, 315, 472.5)}</div>
  </div>
  <div class="g size3">
    <div class="g" data-at="0" data-fx="fade" style="--d:3400">${part.darkLabel(960, 319, 900, '확장 2')}</div>
    <div class="a stretch" data-at="0" style="--d:2900;--t:1.1s;--from:translateX(-334px) scale(.342,.765);${px(950, 416, 920, 618)}">${part.img('mid-26-wide2', 0, 0, 920, 618)}</div>
  </div>
  ${part.cursor(440, 778)}
</section>`);
