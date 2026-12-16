/* 10 위젯 개선 (3:7676). 클릭 없이 할 일 → 트래킹 위젯, 이어서 고친 내용 */
{
  const widget = (name, x, label, d) => `
  <div class="g ${name}" data-at="0" style="--d:${d}">
    <div class="box c2" style="${px(x, 258, 492, 64)};border-radius:16px;background:#E9EDF0;font:600 22px/normal Pretendard">${label}</div>
    ${part.img('mid-10-' + name, x, 346, 492, 646, 'border-radius:19px;box-shadow:0 0 22.3px rgba(219,226,232,.5)')}
  </div>`;
  const item = (y, t) => `<i class="bl" style="${px(1195, y + 12.5)}"></i><p class="a p24r" style="${px(1219, y)};color:#141518">${t}</p>`;
  deck.push(`
<section class="scene middle" id="he-widget" style="background:#F8F9FA">
  ${part.heHead('위젯', '일하면서도 언제든 내 상태와 할 일을 확인해요.')}
  ${widget('track', 64, '트래킹', 650)}
  ${widget('todo', 596, '할 일', 400)}
  <div class="g feedback" data-at="0" style="--d:250">
    <p class="a p24s" style="${px(1195, 346)};color:#6B7684">휴리스틱 피드백</p>
    ${item(405, '작업하는 동안 오늘의 업무를 볼 수 있으면 좋겠어요')}
    <p class="a p22r c4" style="right:88px;top:406.5px">유용성</p>
  </div>
  <p class="a p24s or fixed" data-at="0" style="--d:1000;${px(1195, 505)}">이렇게 고쳤어요</p>
  <div class="g fix1" data-at="0" style="--d:1130">${item(564, `홈에서 기록했던 할 일 목록을
작업 중에 위젯에서도 확인할 수 있어요.`)}</div>
  <div class="g fix2" data-at="0" style="--d:1500">${item(660, `휴식 관리라는 목적은 유지하기 위해서
할 일 탭뿐만 아니라 트래킹 탭에서 작업 효율도 확인하며
자연스럽게 휴식을 유도해요.`)}</div>
</section>`);
}
