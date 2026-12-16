/* 15 개선 화면 모아보기 (3:8112) */
{
  const list = [['캐릭터', 'a'], ['위젯 (기본)', 'b'], ['위젯 (확장)', 'c'], ['업무 시작하기', 'd'], ['짧은 휴식', 'e'], ['긴 휴식', 'f']];
  deck.push(`
<section class="scene middle" id="ut1-screens">
  <p class="a k">User Test 01</p>
  <p class="a pg"></p>
  ${list.map(([t, f], i) => {
    const x = 64 + 605.33 * (i % 3), y = i < 3 ? 127.5 : 591.5;
    return `
  <div class="g screen" data-at="0" data-fx="bounce" style="--d:${100 + 100 * i};transform-origin:${x + 290}px ${y + 258}px">
    <div class="box label" style="${px(x, y, 581.3, 60)}">${t}</div>
    <div class="a" style="${px(x, i < 3 ? 203 : 667.5, 581.3, 364)}">${part.img('mid-15-' + f, 0, 0, 581.3, 364, 'width:100%;height:100%;border-radius:16px')}</div>
  </div>`;
  }).join('')}
</section>`);
}
