/* 21 A/B 테스트 과제 (3:7983). hl = 형광펜 [x, y, 너비] */
{
  const rows = [
    [325, '캐릭터 커스터마이징하기', `바뀐 캐릭터가 사용자 자신처럼
느껴지는지 확인해요.`, [[688, 367, 152]], ['캐릭터를 만드는 과정이 나를 닮은 캐릭터를 만드는 과정처럼 느껴졌나요?', '만든 캐릭터가 ‘나\'라고 느껴지나요?']],
    [461, '업무 시작하기', `시작 전 설정이 충분히 이해되고,
통제감과 기대감이 개선됐는지 확인해요.`, [[763, 504, 44], [552, 541, 152]], ['오늘의 업무를 시작하기에 더 이해하기 쉬운 화면은 무엇이었나요?', '어떤 화면에서, 더 내 상태를 잘 배려받을 수 있겠다는 기대감이 생겼나요?']],
    [597, '짧은 휴식 체험하기', `휴식을 제안하는 방식이 번거롭지 않은지,
따라하는 효과는 유지되는지 확인해요.`, [[777, 640, 152]], ['어떤 방식이 더 납득 가능했나요?', '어떤 방식을 더 따라하게 되었나요?']],
    [733, '긴 휴식 체험하기', `휴식을 제안하는 내용이 납득되는지,
매끄럽게 받아들일 수 있는지 확인해요.`, [[775, 775, 48]], ['어떤 화면이 더 이해하기 편했나요?', '휴식을 제안할 때의 근거가 납득 가능했나요?', '어떤 방식에서 휴식을 더 받아들이게 되었나요?']],
    [896, '위젯 기능 탐색하기', `바뀐 위젯을 직관적으로 사용하는지,
업무에 방해되는지를 확인해요.`, [[667, 939, 154], [552, 974, 111]], ['업무 화면에서 위젯이 방해되는 정도는?', '어떤 위젯이 더 직관적으로 이해하고 조작하기 편했나요?']],
  ];
  let n = 0;
  deck.push(`
<section class="scene middle" id="ab-task" data-steps="1" data-out="450">
  <p class="a k">User Test 02</p>
  <h2 class="a h" data-at="0">개선 여부를 확인하기 위해서 빠르게 프로토타입을 제작해
A/B테스트 형식으로 테스트했어요.</h2>
  <p class="a pg"></p>
  <div class="g meta">
  <p class="a p22m c4" style="${px(64, 244)}">참여자</p><p class="a p22m c4" style="${px(129, 244)}">7</p>
  <i class="a" style="${px(166, 252, 2, 16)};background:var(--line)"></i>
  <p class="a p22m c4" style="${px(192, 244)}">기간</p><p class="a p22m c4" style="${px(238, 244)}">12/13–12/15</p>
  </div>
  ${rows.map(([y, name, text, hl, qs], i) => `
  <div class="g task" data-at="0" style="--d:${200 + 130 * i}">
    ${hl.map(([x, hy, w]) => `<i class="a hl" data-at="1" data-fx="draw" style="--d:${420 * n++};--t:.42s;${px(x, hy, w, 22)};background:rgba(255,139,36,.24)"></i>`).join('')}
    <div class="g left">
    <i class="a" style="${px(64, y - .75, 1791, 1.5)};background:var(--line2)"></i>
    <p class="a p24m c4" style="${px(64, y + 32)}">Task 0${i + 1}</p>
    <p class="a p28s c1" style="${px(208, y + 32)}">${name}</p>
    <p class="a p24r c1" style="${px(552, y + 32)}">${text}</p>
    </div>
    <div class="g ask">${qs.map((q, j) => `<p class="a p22r c3" style="${px(1068.5, y + 32 + 33 * j)}">•</p><p class="a p22r c3" style="${px(1089, y + 32 + 33 * j)}">${q}</p>`).join('')}</div>
  </div>`).join('')}
  <i class="a edge" style="${px(64, 1031.25, 1762, 1.5)};background:var(--line2)"></i>
</section>`);
}
