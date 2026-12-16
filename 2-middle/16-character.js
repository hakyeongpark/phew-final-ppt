/* 16 캐릭터 AS IS/TO BE (3:8388) */
deck.push(`
<section class="scene middle" id="character" data-steps="1" data-compare style="background:#fff">
  <p class="a k">User Test 01</p>
  <h2 class="a h ls0" data-at="0">‘작은 나’가 남이 아니라 더욱 나처럼 느껴지도록
그림체를 수정하고 커스텀 파츠를 늘렸어요</h2>
  <p class="a pg"></p>
  ${part.compare(16, { x: [[98, 141.1], [976, 1019]], y: 304, h: 720.6, pill: 331, title: 383, desc: 429, media: 523 }, [
    ['둥근 몸의 귀여운 캐릭터', `“노란색 캐릭터가 힘들어하는 모습은 오히려 남남처럼 느껴져요”
“나라기보다 내가 키우는 캐릭터 같아요”`],
    ['지금의 나를 닮은 캐릭터', `실제 얼굴형, 머리, 안경을 반영했어요.
지금 나의 모습과 비슷한 모습이고, 여전히 자유롭게 커스터마이징이 가능해요`]])}
</section>`);
