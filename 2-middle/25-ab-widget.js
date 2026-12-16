/* 25 위젯 A/B (3:8683) */
deck.push(`
<section class="scene middle" id="ab-widget" data-steps="1" data-ab style="background:#FBFDFF">
  <p class="a k">User Test 02</p>
  <p class="a pg"></p>
  <h2 class="a h" data-at="0">정보량이나 크기감은 개선됐다고 느꼈지만,
잡고 늘려서 크기를 키우는 방식은 낯설어했어요.</h2>
  ${part.bubbles(1281, 48, `크게 보니까 트래킹이 바로 보여서
스스로 판단하기 좋다.`, 'B가 심플하고 워딩이 구체적이다.', 900)}
  <div class="a dark" data-at="0" style="--y:420px;--t:1s;--d:100;${px(0, 264, 1920, 816)};background:var(--dark)"></div>
  <div class="g plan-a">
    <div class="g" data-at="0" style="--d:600">${part.ab(64, 328, 'A안', 'w', `복잡하고 작아서 정보를 받아들이기가 어려웠고,
휴식 제안 위젯이 분리되어 있는 게 혼란스러웠어요.`)}</div>
    <div class="g" data-at="0" style="--d:950">${part.img('mid-25-status', 370, 472, 186, 92)}</div>
    <div class="g" data-at="0" style="--d:1500">${part.img('mid-25-panel', 64, 586, 489, 494)}</div>
  </div>
  <div class="g plan-b" data-at="1" style="--d:200">
    ${part.ab(1002, 328, 'B안', 'w', `많이 간단해져서 정보량과 휴식 제안은 매끄러웠지만,
이번엔 크기가 너무 컸고, 잡고 늘리는 방식이 어색했어요.`)}
    ${part.darkLabel(1002, 475, 171, '축소')}
    ${part.darkLabel(1232, 475, 341, '확장')}
    ${part.img('mid-25-mini1', 990, 548, 200, 196)}
    ${part.img('mid-25-mini2', 980, 750, 210, 200)}
    ${part.img('mid-25-wide', 1232, 561, 342, 513)}
  </div>
</section>`);
