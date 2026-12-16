/* 04 Evaluation Process (3:6942) */
{
  /* 클릭 없이 이어서: 단계마다 앞 단계가 끝난 뒤 시작(ms) */
  const O = [0, 2800, 4900];
  const dot = (k, t, x, y, d, css) => `<i class="dot" data-at="0" data-fx="pop" style="${px(x, y, d, d)};${css};--d:${t + O[k]}"></i>`;
  const line = (k, t, dur, x, y, w, h, color) => `<i class="a" data-at="0" data-fx="draw" style="${px(x, y, w, h)};background:${color};--d:${t + O[k]};--t:${dur}s"></i>`;
  /* 교수님 피드백 선을 가로, 세로, 가로 세 조각으로 나눠 이어 그린다 */
  const bend = (fx, t, dur, x, y, w, h) => `<div class="a" data-at="0" data-fx="${fx}" style="${px(x, y, w, h)};--e:linear;--d:${t + O[1]};--t:${dur}s"><svg width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}" fill="none" style="display:block"><path d="M708.5 408h139.24c32.13 0 32.13 0 32.13 40v68c0 40 20 40 62.13 40" stroke="#D1D1D6" stroke-width="4"/></svg></div>`;
  const ring = (c, w) => `background:#fff;border:${w}px solid ${c}`;
  deck.push(`
<section class="scene middle" id="process">
  <div class="glow"></div>
  <p class="a k">Evaluation Process</p>
  <h2 class="a h" data-at="0">HE로 설계를 다듬고, UT를 두 번 진행하여
실제 사용자의 휴식을 유도하는지 확인했어요.</h2>
  <p class="a pg"></p>

  ${line(0, 500, 1.3, 73, 554, 440, 4, '#D1D1D6')}
  ${line(1, 300, .9, 513, 554, 467, 4, '#D1D1D6')}
  ${bend('wipe', 350, .35, 708, 400, 140, 20)}
  ${bend('down', 700, .35, 848, 400, 44, 162)}
  ${bend('wipe', 1050, .15, 892, 545, 52, 20)}
  ${line(2, 100, 1.8, 973, 553, 759, 6, 'var(--orange2)')}

  <div class="g at-he">
    ${dot(0, 500, 64, 547, 18, ring('#D1D1D6', 3))}
    <p class="a p22s" data-at="0" style="--d:650;${px(58, 495)};color:#6B7078">HE</p>
    <p class="a p22m c4" data-at="0" style="--d:740;${px(58, 605)}">동료평가 휴리스틱</p>
    <p class="a p22r c4" data-at="0" style="--d:830;${px(58, 645)}">5개 항목 기반으로
개선점 도출</p>
  </div>
  <div class="g at-fix">
    ${dot(0, 1080, 282, 547, 18, ring('#D1D1D6', 3))}
    <p class="a p22s" data-at="0" style="--d:1230;${px(282, 495)};color:#6B7078">HE 반영</p>
    <p class="a p22m c4" data-at="0" style="--d:1320;${px(282, 605)}">준최종 UI</p>
    <p class="a p22r c4" data-at="0" style="--d:1410;${px(282, 645)}">익힐 개념 줄이기
작업 방해 줄이기</p>
  </div>
  <div class="g at-ut1">
    ${dot(0, 1750, 477, 520, 72, 'background:rgba(209,209,214,.2)')}
    ${dot(0, 1750, 493, 536, 40, 'background:#2A2E34')}
    <p class="a c1" data-at="0" style="--d:1900;${px(492, 451)};font:700 44px/1.35 SUIT;letter-spacing:-.02em">1차 UT</p>
    <p class="a p22m c2" data-at="0" style="--d:1990;${px(493, 605)}">문제 발견</p>
    <p class="a p28s c2" data-at="0" style="--d:2080;${px(493, 645)}">실제 업무 중, 작은 나의 휴식 제안을
받아들이는 효과가 있는지 확인했어요.</p>
    <p class="a p22r c4" data-at="0" style="--d:2170;${px(493, 743)}">참여자 9명 (12/3–12/5)
Think Aloud - 개선안 도출</p>
  </div>
  <div class="g at-prof">
    ${dot(1, 0, 705, 399, 18, ring('#8C8C8C', 3))}
    <p class="a p22s c1" data-at="0" style="--d:2950;${px(705, 317)}">교수님 피드백</p>
    <p class="a p22r" data-at="0" style="--d:3040;${px(705, 351)};color:#6B7078">방향 점검 (작은 나 캐릭터 / 위젯)</p>
  </div>
  <div class="g at-ui2">
    ${dot(1, 1150, 969, 543, 26, ring('var(--orange2)', 4))}
    <p class="a p24s c1" data-at="0" style="--d:4100;${px(969, 492)}">2차 개선 UI</p>
    <p class="a p22m c2" data-at="0" style="--d:4190;${px(968, 605)}">1차 UT + 교수님 피드백 종합</p>
    <p class="a p22r c4" data-at="0" style="--d:4280;${px(968, 645)}">제안 타이밍 · 거절 후 말투
마감 모드 · 작은 나 캐릭터</p>
  </div>
  <div class="g at-ut2">
    ${dot(2, 850, 1269, 520, 72, 'background:rgba(255,139,36,.2)')}
    <i class="dot wave" data-at="0" style="${px(1269, 520, 72, 72)}"></i>
    ${dot(2, 850, 1285, 536, 40, 'background:var(--orange2)')}
    <p class="a or2" data-at="0" style="--d:5900;${px(1282, 451)};font:700 44px/1.35 SUIT;letter-spacing:-.02em">2차 UT</p>
    <p class="a p22m c2" data-at="0" style="--d:5990;${px(1282, 605)}">효과 확인</p>
    <p class="a p28s c2" data-at="0" style="--d:6080;${px(1282, 645)}">올바른 방향성으로 개선됐는지,
더 수정할 것은 없는지 확인했어요.</p>
    <p class="a p22r c4" data-at="0" style="--d:6170;${px(1282, 743)}">참여자 7명 (12/13–12/15)
변경 전과 개선안 비교</p>
  </div>
  <div class="g at-final">
    ${dot(2, 1850, 1715, 543, 26, 'background:var(--orange2)')}
    <p class="a p24s c1" data-at="0" style="--d:6900;${px(1715, 492)}">최종 디자인</p>
    <p class="a p22m c2" data-at="0" style="--d:6990;${px(1715, 605)}">Hi-fi 완성</p>
    <p class="a p22r c4" data-at="0" style="--d:7080;${px(1715, 645)}">2차 UT 결과를
반영한 최종 화면</p>
  </div>
</section>`);
}
