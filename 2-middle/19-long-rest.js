/* 19 긴 휴식 AS IS/TO BE (최종본 49) */
deck.push(`
<section class="scene middle" id="long-rest" data-steps="1" data-compare style="background:#fff">
  <p class="a k">User Test</p>
  <h2 class="a h ls0" data-at="0" style="font-size:42px;font-weight:600;color:#000">긴 휴식은 거절해도 수치로 계속 설득해 부담스러웠어요.
이제 지친 작은 나가 먼저 신호를 보내고, 언제 쉴지는 내가 정해요.</h2>
  <p class="a pg"></p>
  ${part.compare(19, { x: [[98, 140.6], [976, 1018.6]], y: 304, h: 722.6, pill: 344, title: 360, desc: 409, media: 511, big: true }, [
    ['거절할수록 길어지는 설득', `싫다고 해도 작업 속도와 그래프로 다시 권했어요
7명 중 6명이 긴 채팅 설득을 귀찮아했어요`],
    ['지친 모습 하나로 충분한 제안', `작은 나가 지치면 연속 작업 시간만 짧게 알려줘요
미루면 설득하는 대신 ${part.key('“언제 쉴까?”', 1, 1200)}만 물어봐요`]])}
</section>`);
