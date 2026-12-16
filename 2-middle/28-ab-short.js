/* 28 짧은 휴식 A/B (3:8879) */
deck.push(`
<section class="scene middle" id="ab-short" data-steps="1" data-ab style="background:#FBFDFF">
  <p class="a k">User Test 02</p>
  <p class="a pg"></p>
  <h2 class="a h" data-at="0">수락을 묻지 않고 바로 시작하는 B안으로 바꾸자,
실제로 휴식을 따라 하는 사람이 늘었어요.</h2>
  <div class="g plan-a"><div class="g" data-at="0" style="--d:200">
    ${part.ab(64, 373, 'A안', 'a', `크기를 줄이고 사용자의 수락을 받아서
업무 중 방해를 최소화하는 게 좋을 거라고 생각했지만,`)}
    ${part.img('mid-28-a1', 64, 498, 587.5, 367, 'border-radius:16.3px')}
    ${part.clip('mid-28-a1', 64, 498, 587.5, 367, 0, 'border-radius:16.3px')}
    ${part.img('mid-28-a2', 361, 683, 559, 349.5, 'border-radius:15.5px')}
    ${part.clip('mid-28-a2', 361, 683, 559, 349.5, 0, 'border-radius:15.5px')}
  </div></div>
  <div class="g plan-b" data-at="1" style="--d:200">
    ${part.ab(1002, 373, 'B안', 'b', `프리랜서 참여자들은 최소한의 통제(빈도 설정)만
할 수 있다면, 따로 조작하는 걸 더 귀찮아했어요.`)}
    ${part.img('mid-28-b', 1002, 498, 854, 534, 'border-radius:23.7px')}
    ${part.clip('mid-18-tobe', 1002, 498, 854, 534, 1, 'border-radius:23.7px')}
  </div>
  ${part.bubbles(1279, 90, `화면 다 가리는 것보다
아래쪽에 뜨는 게 훨씬 낫다.`, '이게 의식이 되긴 하네 진짜.', 900)}
</section>`);
