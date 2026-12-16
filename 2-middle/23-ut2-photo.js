/* 23 2차 UT 사진 (3:7909). 사진은 얼굴을 흐리게 한 상태로 내보낸 것만 쓴다 */
{
  const photo = (x, w, lx, name, f, i) => `
  <div class="box label" data-at="0" style="--d:${800 + 250 * i};${px(lx, 360, 486, 60)}">&lt;${name}&gt; 휴식</div>
  <div class="a photo" data-at="0" data-fx="wipe" style="--d:${200 + 250 * i};--t:1s;${px(x, 447, w, 476)}"><div class="g">${part.img('mid-23-' + f, 0, 0, w, 476)}</div></div>`;
  deck.push(`
<section class="scene middle" id="ut2-photo" style="background:#F8F9FB">
  <p class="a k">User Test 02</p>
  <h2 class="a h mid" data-at="0">2차 UT에서도 참여자들은
작은 나의 휴식 행동을 따라했어요.</h2>
  <p class="a pg"></p>
  ${photo(0, 635, 75, '기지개 피기', 'a', 0)}
  ${photo(642, 635, 717, '눈 감기', 'b', 1)}
  ${photo(1284, 636, 1359, '심호흡하기', 'c', 2)}
</section>`);
}
