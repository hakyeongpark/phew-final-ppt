/* 08 마감 모드 개선 (3:7253) */
deck.push(`
<section class="scene middle" id="he-deadline" data-steps="1" style="background:#F8F9FA">
  ${part.heHead('마감 모드', '사용자의 작업화면을 가리지 않도록 개선했어요.', 'deadline')}
  <div class="g asis" data-at="0" style="--d:250">
    ${part.heList(90, 882, '휴리스틱 피드백', '#6B7684', [
      ['마감모드인데 화면을 다소 가리는 느낌이 있어요', '효율성'],
      ['주황색이 강렬해 호흡하는 화면이 오히려 불안해요', '심미성'],
      ['마감 모드의 호흡 유도가 선택 없이 시작되고 건너뛰는 버튼이 없다', '효율성']])}
    <div class="card" style="${px(66, 510, 854, 520)}"></div>
    ${part.hePill(94, 534, 89, false, 'AS IS')}
    ${part.img('mid-08-asis', 163, 592, 660, 414)}
    <i class="a breath" style="${px(165, 594, 656, 410)};box-shadow:inset 0 0 60px 16px rgba(255,139,36,.9)"></i>
  </div>
  <div class="g tobe" data-at="1">
    ${part.heList(1021, 0, '이렇게 고쳤어요', 'var(--orange)', [
      ['안내를 우측 하단에 모아 주요 작업 영역<span class="c4">(Bi, Bae &amp; Balakrishnan (2014) 참고)</span>을 비웠어요'],
      ['화면 가장자리를 주황색에서 푸른 계열로 바꿨어요'],
      ['더블클릭으로 건너뛸 수 있도록 했어요']])}
    <div class="card" style="${px(997, 510, 858, 520)};background:radial-gradient(50% 50% at 50% 0,rgba(255,224,168,.2),rgba(255,224,168,0)) #fff"></div>
    ${part.hePill(1025, 534, 98, true, 'TO BE')}
    ${part.img('mid-08-tobe', 1105, 594, 642, 402)}
  </div>
</section>`);
