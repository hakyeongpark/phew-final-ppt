/* 09 업무 시작하기 개선 (3:7479) */
deck.push(`
<section class="scene middle" id="he-start" data-steps="1" style="background:#F8F9FA">
  ${part.heHead('업무 시작하기', '예측할 수 없는 여유시간이 아니라, 사용자 스스로 바쁜 정도를 판단해요.')}
  <div class="g asis" data-at="0" style="--d:250">
    ${part.heList(90, 896, '휴리스틱 피드백', '#6B7684', [
      ['모드·휴식 종류·위젯 등 익힐 개념이 많아 헷갈려요', '학습용이성'],
      ['직접 입력하는 방식이 불편해보여요', '효율성'],
      ['휴식 타이밍을 본인이 조절할 수 있으면 좋겠어요', '유용성']])}
    ${part.img('mid-09-asis', 64, 510, 858, 524)}
    ${part.hePill(94, 534, 89, false, 'AS IS')}
  </div>
  <div class="g tobe" data-at="1">
    ${part.heList(1024, 0, '이렇게 고쳤어요', 'var(--orange)', [
      ['할일에 걸리는 시간을 입력하는 대신, 얼마나 여유있는지 카드를 골라요'],
      ['휴식제안 빈도, 집중모드를 스스로 선택할 수 있도록 해요']])}
    ${part.img('mid-09-tobe', 1010, 509, 832, 520)}
    ${part.hePill(1033, 531, 98, true, 'TO BE')}
  </div>
</section>`);
