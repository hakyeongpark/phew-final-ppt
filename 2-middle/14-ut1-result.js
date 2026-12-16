/* 14 1차 UT 결과 (3:7926) */
{
  const big = 'font:600 64px/1.1 Pretendard', mid = 'font:600 40px/1.1 Pretendard';
  const col = (x, n, title, text, img) => `
    <div class="g col" data-at="1" style="--d:${1050 + 350 * n}">
      <p class="a p28s c1" style="${px(x, 536)}"><span class="c4">0${n}</span><span${n === 2 ? '' : ' class="ls0"'}>  ${title}</span></p>
      <p class="a p22r c1" style="${px(x, 593)}">${text}</p>
      ${part.img('mid-14-' + img, x, 699, 342, 293)}
    </div>`;
  deck.push(`
<section class="scene middle" id="ut1-result" data-steps="1">
  <p class="a k">User Test 01</p>
  <h2 class="a h ls0" data-at="0">작은 나를 실제로 따라하는 효과는 확인했지만,
위젯을 통해 휴식을 제안하는 방식에는 거부감이 생겼어요.</h2>
  <p class="a pg"></p>
  <p class="a p22m c4" style="${px(64, 244)}">참여자</p><p class="a p22m c2" style="${px(129, 244)}">9</p>
  <i class="a" style="${px(167, 252, 2, 16)};background:var(--line)"></i>
  <p class="a p22m c4" style="${px(193, 244)}">기간</p><p class="a p22m c2" style="${px(239, 244)}">12/3–12/5</p>

  <div class="g good" data-at="0" style="--d:200">
    <div class="card" style="${px(64, 340, 468, 692)}"></div>
    <p class="a p32s c2 ls0" style="${px(112, 380)}">전반적인 사용성이 좋았고,
작은 나의 효과도 확인했어요.</p>
    <p class="a p28m c3 ls0" style="${px(112, 536)}">사용성 평가</p>
    <p class="a c2" style="${px(112, 613)};${mid}">SUS</p>
    <p class="a or" style="${px(202, 593)};${big}"><span data-count="75" data-dec="1" data-wait="450">75.0</span></p>
    <p class="a or" style="${px(345, 613)};${mid}">점</p>
    <p class="a p28m c3 ls0" style="${px(112, 727)}">휴식 행동을 따라한 사람</p>
    <p class="a or" style="${px(112, 784)};${big}"><span data-count="8" data-wait="650">8</span>명</p>
    <p class="a c2" style="${px(224, 806)};${mid}">/ 8명</p>
  </div>
  <div class="g issue" data-at="1">
    <div class="card" style="${px(572, 340, 1284, 692)}"></div>
    <p class="a p32s c2" style="${px(620, 380)}">사용자가 ${part.key('휴식을 받아들이는 통제감과 기대감', 1, 700, 'red')}을 기준으로
크게 세 가지 개선점을 발견했어요.</p>
    ${col(620, 1, '업무 시작하기', `설정들이 이해가 잘 안돼서
통제감과 기대감이 불충분했어요.`, 'a')}
    <i class="a" style="${px(1002, 536, 1, 456)};background:var(--line)"></i>
    ${col(1043, 2, '위젯의 사용성', `여러 개로 분리된 위젯들이
오히려 사용자를 혼란스럽게 했어요.`, 'b')}
    <i class="a" style="${px(1425, 536, 1, 456)};background:var(--line)"></i>
    ${col(1466, 3, '휴식 제안 방식', `짧은 휴식 / 긴 휴식을 제안할 때
각각 다른 개선점을 발견했어요.`, 'c')}
  </div>
</section>`);
}
