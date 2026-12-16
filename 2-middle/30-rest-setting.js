/* 30 휴식 설정 간소화 (3:9095) */
deck.push(`
<section class="scene middle" id="rest-setting" data-steps="1" data-out="1100" style="background:#FBFDFF">
  <p class="a k">User Test 02</p>
  <p class="a pg"></p>
  <h2 class="a h" data-at="0">하지만 제안하는 휴식이 업무 현실과는 달라 반감을 샀어요.
이제 꼭 필요한 설정만 남기고 간단하게 휴식해요.</h2>
  <div class="g asis"><div class="g" data-at="0" style="--d:200">
    ${part.ab(64, 304, 'AS IS', 'a', `다양한 휴식 선택지를 주면
사용자가 자유롭게 선택할 거라고 생각했지만,`)}
    ${part.img('mid-30-asis', 64, 424, 856, 608, 'border-radius:24px')}
    ${part.clip('mid-30-asis', 64, 424, 856, 608, 0, 'border-radius:24px')}
  </div></div>
  <div class="g tobe" data-at="1" style="--d:200">
    ${part.ab(1000, 305, 'TO BE', 'b', `휴식을 시작하는 데에 방해되지 않도록,
최대한 간단한 과정이 중요했어요.`)}
    ${part.img('mid-30-tobe', 1000, 424, 856, 608, 'border-radius:24px')}
    ${part.clip('mid-30-tobe', 1000, 424, 856, 608, 1, 'border-radius:24px')}
    <i class="dot flood" style="${px(1328, 780, 200, 200)};background:var(--orange2)"></i>
  </div>
</section>`);
