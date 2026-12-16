#!/bin/sh
# 그림은 webp로, 영상은 가벼운 mp4로 바꾼다. 원본은 지우지 않고 _src/ 로 옮긴다(_src 는 깃에 안 올라간다).
#   sh scripts/optimize.sh assets/img/foo.png assets/video/bar.mov
# 필요한 도구: brew install webp ffmpeg
set -eu
[ "$#" -gt 0 ] || { echo "바꿀 파일을 적어 주세요: sh scripts/optimize.sh <파일...>"; exit 1; }
mkdir -p _src
for f in "$@"; do
  [ -f "$f" ] || { echo "없는 파일: $f"; continue; }
  base="${f%.*}"
  ext=$(printf '%s' "${f##*.}" | tr 'A-Z' 'a-z')
  case "$ext" in
    png|jpg|jpeg)
      command -v cwebp >/dev/null || { echo "cwebp 가 없다: brew install webp"; exit 1; }
      # 긴 변이 3840을 넘으면 줄인다(무대가 1920×1080이라 2배면 충분)
      cwebp -quiet -q 82 -resize 3840 0 "$f" -o "$base.webp" 2>/dev/null || cwebp -quiet -q 82 "$f" -o "$base.webp"
      ;;
    mov|mp4|webm|gif)
      command -v ffmpeg >/dev/null || { echo "ffmpeg 가 없다: brew install ffmpeg"; exit 1; }
      out="$base.mp4"; [ "$ext" = mp4 ] && out="$base.min.mp4"
      # 1080p, 소리 없음. 소리가 필요하면 -an 을 빼고 직접 돌린다
      ffmpeg -loglevel error -y -i "$f" -vf "scale='min(1920,iw)':-2" -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -movflags +faststart -an "$out"
      ;;
    *) echo "건너뜀(바꿀 형식이 아님): $f"; continue ;;
  esac
  mv "$f" "_src/$(basename "$f")"
  echo "완료: $f → 원본은 _src/ 로"
done
echo "index.html 에서 파일 이름(확장자)을 바꿨는지 확인하고 npm run check 를 돌린다."
