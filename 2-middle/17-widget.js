/* 17 위젯 AS IS/TO BE (3:8472) */
deck.push(`
<section class="scene middle" id="widget" data-steps="1" data-compare style="background:#fff">
  <p class="a k">User Test</p>
  <h2 class="a h ls0" data-at="0">기본위젯/확장위젯으로 나뉘어 정보가 잘 읽히지 않았어요.
이제 하나의 위젯만 사용해서 필요한 정보를 명료하게 확인해요.</h2>
  <p class="a pg"></p>
  ${part.compare(17, { x: [[64, 107.1], [942, 985]], y: 289, h: 720.6, pill: 316, title: 368, desc: 414, media: 508 }, [
    ['여러 곳에 흩어진 정보', `확장 위젯을 열어도 기본 위젯이 따로 떠 있었어요
전체 정보를 한눈에 볼 수 있는 화면이 없었어요`],
    ['하나로 이어지는 위젯', `끌어서 키우는 만큼 정보가 더 보여요
작게 두면 캐릭터만, 크게 키우면 휴식·트래킹·할 일을 한눈에`]])}
</section>`);
