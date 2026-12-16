/* 13 1차 UT 사진 (3:7894). 사진은 얼굴을 흐리게 한 상태로 내보낸 것만 쓴다 */
deck.push(`
<section class="scene middle" id="ut1-photo" style="background:#F8F9FB">
  <p class="a k">User Test 01</p>
  <h2 class="a h mid ls0" data-at="0">참여자들은 실제로
작은 나의 휴식 행동을 따라했어요.</h2>
  <p class="a pg"></p>
  <div class="box label" data-at="0" style="--d:900;${px(64, 278, 835, 60)}">&lt;눈 감기&gt; 휴식</div>
  <div class="box label" data-at="0" style="--d:1030;${px(1027, 278, 829, 60)}">&lt;기지개 피기&gt; 휴식</div>
  <div class="a photo" data-at="0" data-fx="open" style="--d:200;--t:1.2s;${px(0, 362, 963, 718)};overflow:hidden"><div class="g">${part.img('mid-13-a', 0, 0, 963, 718)}</div></div>
  <div class="a photo" data-at="0" data-fx="wipe" style="--d:200;--t:1.2s;${px(963, 362, 957, 718)};overflow:hidden"><div class="g">${part.img('mid-13-b', 0, 0, 957, 718)}</div></div>
</section>`);
