/* 07 문제 3가지 (3:6871) */
{
  const cards = [
    [64, '업무 시작하기', `&lt;예상 여유&gt;는 업무 현실과 동떨어져서
휴식 설정에 도움이 되지 않았어요.`, `할 일마다 걸리는 시간을 직접
입력하는 방식이 불편해요.`, `휴식 타이밍을 제가 직접
조절할 수 있으면 좋겠어요.`],
    [674.3, '위젯', `일하면서도 &lt;내 상태&gt;와
&lt;할 일 목록&gt;을 확인할 수 있어야 해요.`, `작업하는 동안에도 오늘 할
업무를 볼 수 있으면 좋겠어요.`, `모서리 UI가 아무리 작아도
작업할 땐 크게 느껴져요.`],
    [1284.7, '마감 모드', `마감모드 휴식의 목적과는 달리
사용자의 업무를 방해하는 위치였어요.`, `마감 모드인데 화면을
다소 가리는 느낌이 있어요.`, `호흡 유도가 선택 없이 시작되고
건너뛰는 버튼이 없어요.`],
  ];
  const voc = (x, y, t, n) => `<div class="a p24m c4 voc" data-at="1" data-fx="chat" style="--d:${150 + 280 * n};${px(x + 40, y, 490.3, 118)};padding:25px 40px 23px;border-radius:40px 40px 40px 8px;background:var(--bg)">${t}</div>`;
  deck.push(`
<section class="scene middle" id="he-problems" data-steps="1" style="background:#F8F9FA">
  <p class="a k">Heuristic Evaluation</p>
  <h2 class="a h" data-at="0">프리워커를 배려하기 위한 다양한 설정/위젯/휴식UI가
오히려 ${part.key('업무를 방해', 1, 2100)}하는 요소로 보인 점이 문제였어요.</h2>
  <p class="a pg"></p>
  ${cards.map(([x, tag, text, v1, v2], i) => `
  <div class="g prob" data-at="0" style="--d:${150 + 140 * i}">
    <div class="a" style="${px(x, 304, 570.3, 640)};border-radius:24px;background:#fff"></div>
    <div class="box p24s or" ${i === 2 ? 'data-fly="deadline"' : ''} style="${px(x + 40, 336)};height:67px;padding:0 24px;border-radius:16px;background:var(--orange-bg)">${tag}</div>
    <p class="a p32m c1" style="${px(x + 40, 427)}">${text}</p>
    <p class="a p22m c4" data-at="1" data-fx="fade" style="${px(x + 40, 604)}">VoC</p>
    ${voc(x, 660, v1, 2 * i)}${voc(x, 794, v2, 2 * i + 1)}
  </div>`).join('')}
</section>`);
}
