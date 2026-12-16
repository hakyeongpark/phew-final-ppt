/* 24 업무 시작하기 A/B (16:5477, 피그마의 new 33) */
deck.push(`
<section class="scene middle" id="ab-start" data-steps="1" data-ab style="background:#FBFDFF">
  <p class="a k">User Test 02</p>
  <h2 class="a h" data-at="0">모호했던 &lt;바쁨 정도&gt;를 (1)제안 빈도와 (2)긴 휴식 여부로
나눴더니 내 상황에 맞게 배려받을 수 있다는 기대가 생겼어요.</h2>
  <p class="a pg"></p>
  <div class="g plan-a"><div class="g" data-at="0" style="--d:200">
    ${part.ab(64, 373, 'A안', 'a', `바쁨 유형 카드와 집중 모드 설정만으로
간단하게 이해 가능할 거라고 생각했지만,`)}
    ${part.img('mid-24-a', 64, 497, 856, 535, 'border-radius:24px')}
    ${part.clip('mid-24-a', 64, 497, 856, 535, 0, 'border-radius:24px')}
  </div></div>
  <div class="g plan-b" data-at="1" style="--d:200">
    ${part.ab(1002, 373, 'B안', 'b', `선택은 한 번만 하고, 그 선택이 의미하는 바가
세부 설정에 명확히 적혀있기만 하면 괜찮았어요.`)}
    ${part.img('mid-24-b', 1002, 497, 856, 535, 'border-radius:24px')}
    ${part.clip('mid-24-b', 1002, 497, 856, 535, 1, 'border-radius:24px')}
  </div>
  ${part.bubbles(1279, 90, `캐릭터 모습 구분도 잘 된다. 설정이
디테일해서 배려 받는다는 기대감 생김.`, 'B안이 더 설명이 친절하다고 느껴져요.', 900)}
</section>`);
