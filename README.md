# phew 기말 발표 장표

브라우저에서 넘기는 발표 장표. 빌드 과정 없이 `index.html` 하나가 그대로 배포된다.

## 처음 한 번

```bash
git clone https://github.com/hakyeongpark/phew-final-ppt.git
```

```bash
npm run setup
```

`npm run setup`은 올리기 전에 검수가 자동으로 돌도록 깃 훅을 켠다. node(18 이상)만 있으면 되고 따로 설치할 패키지는 없다.

## 작업 순서

1. 최신으로 맞춘다: `git pull`
2. 브랜치를 만든다: `git switch -c 이름/작업` (예: `hk/intro`)
3. 화면을 띄운다: `npm run dev` → http://127.0.0.1:4190
4. 고친다
5. 검수한다: `npm run check` (오류가 있으면 올라가지 않는다)
6. 올리고 PR을 연다. PR마다 같은 검수가 깃허브에서 한 번 더 돈다
7. 검수가 통과하고 한 명이 확인하면 `main`에 합친다. `main`에 들어가면 버셀이 배포한다

같은 장면을 두 사람이 동시에 고치면 충돌이 난다. 맡은 장면을 미리 나누고, 작업 전에 꼭 `git pull` 한다.

## 장면 만드는 법

`index.html`의 `#stage` 안에 적힌 순서가 발표 순서다. 맡은 자리(인트로 01~30, 중간 31~60, 최종 UI 61~76)에 `<section class="scene">`을 직접 쓰거나, 파일로 나눠 쓴다. 섞어 써도 된다.

파일로 나누면 장표 하나가 파일 하나다. 맡은 폴더에 `.js` 파일을 만들고 아래처럼 감싼 뒤, 들어갈 자리에 `<script src="폴더/파일.js"></script>` 한 줄을 넣는다.

```js
deck.push(`
<section class="scene" id="problem">
  …
</section>`);
```

장면 하나가 `<section class="scene">` 하나다. 무대는 1920×1080 고정이고 화면에 맞춰 통째로 줄어든다. 그래서 피그마 수치(px)를 그대로 쓰면 된다.

```html
<section class="scene" id="problem" data-steps="2">
  <div class="pad">
    <h2 class="t-title">처음부터 보이는 제목</h2>
    <p class="t-body" data-at="1">한 번 누르면 나타남</p>
    <p class="t-body" data-at="2" data-fx="blur">두 번 누르면 나타남</p>
  </div>
</section>
```

| 쓰는 것 | 뜻 |
|---|---|
| `id` | 장면 이름. 겹치면 안 된다 |
| `data-steps="N"` | 이 장면 안에서 누르는 횟수 |
| `data-at="k"` | k번째에 나타남 |
| `data-until="k"` | k번째에 사라짐 |
| `data-fx` | 나타나는 모양: `fade` `scale` `left` `right` `blur` (없으면 아래에서 올라옴) |
| `style="--d:200"` | 0.2초 늦게 나타남(한 단계 안에서 차례로 보여 줄 때) |
| `data-fly="이름"` | 앞뒤 장면에 같은 이름을 주면 그 요소가 자리를 옮겨 가며 이어짐 |
| `data-count="73"` | 숫자가 0에서 73까지 올라감 (`data-dec="1"`이면 소수 한 자리) |
| `data-src` | 그림·영상을 그 장면 근처에서만 불러옴. 영상은 꼭 이걸로 |
| `data-autoplay` | 장면에 들어오면 영상 재생(`muted`가 같이 있어야 함) |
| `data-nonav` | 눌러도 장면이 넘어가지 않는 영역(직접 조작하는 요소) |
| `class="scene dark"` | 어두운 배경 |

색과 글자 크기는 `deck.css` 위쪽 변수와 `t-hero` `t-title` `t-body` `t-cap` `t-num`을 쓴다. 프로토타입에서 쓰는 값 그대로라 새 색을 만들지 않는다. 한 장면에만 필요한 모양은 그 장면 `id`로 `deck.css` 아래쪽에 적는다.

### 중간 장표(31~60)에만 있는 것

`class="scene middle"`인 장면에서만 켜지고 다른 장표에는 영향이 없다. 모양은 `2-middle/middle.css`, 같이 쓰는 조각은 `parts.js`(`${part.이름(...)}`), 장표별 움직임 메모는 `NOTES.md`에 있다.

| 속성 | 뜻 |
|---|---|
| `<p class="a pg"></p>` | 쪽 번호가 자동으로 들어감. 첫 장면의 `data-no="31"`부터 센다 |
| `data-at="0"` | 장면에 들어올 때마다 나타남 |
| `data-fx` 추가 | `pop` `bounce` `chat` `draw` `wipe` `open` `down`. `--t`는 걸리는 시간 |
| `data-wait` | `data-count`가 기다리는 시간(밀리초) |
| `data-play="k"` | k번째에 영상을 처음부터 재생하고, 다른 단계에서는 멈춤 |
| `data-out="ms"` | 다음 장표로 갈 때 앞 장표가 위에 남아 움직이는 시간 |

## 조작

| 키 | 동작 |
|---|---|
| → ↓ Space Enter, 화면 누르기 | 다음 |
| ← ↑ Backspace, 화면 왼쪽 1/4 누르기 | 이전 |
| Home / End | 처음 / 끝 |
| F | 전체 화면 |
| N | 쪽 번호와 진행 막대 켜고 끄기 |

주소 끝의 `#3`은 3번째 장면, `#3.2`는 그 장면의 2번째 단계다. `?static`을 붙이면 움직임 없이 끝 상태만 보여서 화면을 확인하거나 캡처할 때 편하다.

마우스를 움직이면 모든 장표에서 레이저 포인터가 나오고, 2.5초 멈추면 숨는다.

## 용량 기준

`npm run check`가 보는 기준이다.

| 종류 | 권장 | 한도(넘으면 못 올림) |
|---|---|---|
| 그림 한 장 | 300KB | 600KB |
| 150KB 넘는 png·jpg | — | webp로 바꿔야 함 |
| 영상 하나 | 6MB | 12MB |
| index.html · deck.css · deck.js 각각 | 300KB | 600KB |
| 배포되는 파일 전체 | 50MB | 90MB |

그 밖에 이런 것도 잡는다: 없는 파일을 가리키는 경로(대소문자 포함), 쓰지 않는 파일, 한글·공백이 든 파일 이름, 겹치는 장면 `id`, `data-steps`보다 큰 `data-at`, 코드에 통째로 박힌 base64 그림, `muted` 없는 자동 재생 영상, mov·psd·zip 같은 원본 파일.

그림과 영상은 이걸로 줄인다(원본은 `_src/`로 옮겨지고 깃에는 안 올라간다).

```bash
sh scripts/optimize.sh assets/img/foo.png assets/video/bar.mov
```

`brew install webp ffmpeg`가 먼저 필요하다. 피그마에서 그림을 뽑을 때는 2배(3840×2160)면 충분하다.

## 폴더

```
index.html      장면과 발표 순서
2-middle/       중간 장표 30장과 middle.css
front1.css      01~15 모양
front2.css      16~30 모양
back.css        61~76 모양
parts.js        중간 장표가 같이 쓰는 조각
deck.css        공통 모양 + 장면별 모양
nav.js, nav.css 화면 위쪽에 마우스를 올리면 내려오는 목차
deck.js         넘기기, 단계, 이어지는 요소, 숫자 올리기
assets/fonts    글꼴(SUIT, Pretendard, Poppins, Noto Sans KR)과 라이선스. 인터넷이 없어도 보인다
assets/img      그림(webp, svg)
assets/video    영상(mp4)
scripts/        검수(check.mjs), 용량 줄이기(optimize.sh)
CLAUDE.md       Claude Code로 작업할 때 따르는 규칙
```

## 배포

버셀에서 이 레포를 연결하면 된다. 설정은 기본값 그대로(Framework: Other, Build Command 없음, Output: 루트). `main`에 합쳐질 때마다 배포되고, PR마다 미리보기 주소가 생긴다.
