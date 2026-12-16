/* 29 긴 휴식 A/B (3:8933) */
deck.push(`
<section class="scene middle" id="ab-long" data-steps="1" data-ab style="background:#FBFDFF">
  <p class="a k">User Test 02</p>
  <p class="a pg"></p>
  <h2 class="a h" data-at="0">근거를 ‘연속 작업 시간’ 하나로 줄이자
긴 휴식 제안을 더 쉽게 받아들였어요.</h2>
  <div class="g plan-a"><div class="g" data-at="0" style="--d:200">
    ${part.ab(64, 373, 'A안', 'a', `최대한 다양하고 구체적인 정보로
설득해야 납득할 거라고 생각했지만,`)}
    ${part.img('mid-29-a1', 153, 498, 770, 515)}
    ${part.clip('mid-29-a1', 153, 498, 770, 515, 0, 'border-radius:24px')}
    ${part.img('mid-29-a2', 64, 559, 507, 473, 'border-radius:24px')}
    ${part.clip('mid-29-a2', 64, 559, 507, 473, 0, 'border-radius:24px')}
  </div></div>
  <div class="g plan-b" data-at="1" style="--d:200">
    ${part.ab(1002, 373, 'B안', 'b', `과도한 정보는 오히려 압박이었고,
연속 작업 시간 하나로도 충분히 납득했어요.`)}
    ${part.img('mid-29-b', 1000, 498, 856, 534, 'border-radius:24px')}
    ${part.clip('mid-29-b', 1000, 498, 856, 534, 1, 'border-radius:24px', false)}
    <div class="g hot">${part.img('mid-29-hot', 1518, 812.8, 146, 34)}</div>
  </div>
  ${part.bubbles(1279, 90, `‘몇 시간 연속 일했는가’만으로도 납득
되고 덜 부담스러워서 더 잘 받아들였다.`, '이 정도 효율 언어는 이해하기 쉽다.', 900)}
</section>`);
