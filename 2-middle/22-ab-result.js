/* 22 A/B 테스트 결과 (3:8039). 클릭 없이 A안 → B안(2초부터), 클릭1에 위젯 결과와 설명 */
{
  const rows = [
    [290, '캐릭터 커스터마이징하기', `바뀐 캐릭터가 사용자 자신처럼
느껴지는지 확인해요.`, '5.4점', '8.0점'],
    [426, '업무 시작하기', `시작 전 설정이 충분히 이해되고,
통제감과 기대감이 개선됐는지 확인해요.`, '5.1점', '6.9점'],
    [562, '짧은 휴식 체험하기', `휴식을 제안하는 방식이 번거롭지 않은지,
따라하는 효과는 유지되는지 확인해요.`, '6.0점', '7.7점'],
    [698, '긴 휴식 체험하기', `휴식을 제안하는 내용이 납득되는지,
매끄럽게 받아들일 수 있는지 확인해요.`, '5.0점', '8.0점'],
    [834, '위젯 기능 탐색하기', `바뀐 위젯을 직관적으로 사용하는지,
업무에 방해되는지를 확인해요.`, '6명', '1명'],
  ];
  /* 0부터 올라가는 점수 */
  const num = (v, wait) => v.replace(/[\d.]+/, s => `<span data-count="${+s}" data-dec="${s.includes('.') ? 1 : 0}" data-wait="${wait}">${s}</span>`);
  const plan = (x, y, l, t, v, on, d) => `
      <p class="a p28s c2" style="${px(x, y + 37.5)}">${l}안  <span class="c4">${t}</span></p>
      ${v === '6명' ? `<p class="a p36s c1" data-until="1" data-fx="fade" style="${px(x + 168, y + 32)}">${num(v, d)}</p><p class="a p36s or" data-at="1" data-fx="fade" style="${px(x + 168, y + 32)}">${v}</p>`
      : `<p class="a p36s ${on ? 'or' : 'c1'}" style="${px(x + 168, y + 32)}">${num(v, d)}</p>`}`;
  deck.push(`
<section class="scene middle" id="ab-result" data-steps="1">
  <p class="a k">User Test 02</p>
  <h2 class="a h" data-at="0">위젯을 제외한 모든 태스크에서 개선안이 낫다는 결과를 얻었고,
추가적인 개선점도 발견했어요.</h2>
  <p class="a pg"></p>
  ${rows.map(([y, name, text, a, b], i) => `
  <div class="g task">
    <div class="g left" data-at="0" style="--y:${i < 4 ? 35 : 62}px">
    <i class="a" style="${px(64, y - .75, 1791, 1.5)};background:var(--line2)"></i>
    <p class="a p24m c4" style="${px(64, y + 32)}">Task 0${i + 1}</p>
    <p class="a p28s c1" style="${px(208, y + 32)}">${name}</p>
    <p class="a p24r c1" style="${px(552, y + 32)}">${text}</p>
    </div>
    <div class="g plan-a" data-at="0" style="--d:${400 + 110 * i}">${plan(1056, y, 'A', '기존안', a, false, 500 + 110 * i)}</div>
    <div class="g plan-b" data-at="${i < 4 ? 0 : 1}" style="--d:${i < 4 ? 2000 + 350 * i : 300}">${plan(1408, y, 'B', '개선안', b, i < 4, i < 4 ? 2100 + 350 * i : 400)}</div>
  </div>`).join('')}
  <p class="a p22r c4 why" data-at="1" style="--d:700;${px(1056, 934)}">B안의 정보량과 디자인이 더 나아졌다고 했지만,
크기 조절 방식 때문에 A안으로 쏠렸어요. B안을 토대로 수정하기로 했어요.</p>
  <i class="a" style="${px(64, 1031.25, 1762, 1.5)};background:var(--line2)"></i>
</section>`);
}
