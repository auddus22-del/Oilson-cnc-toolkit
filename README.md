# 오일손 자동복합선반 툴킷 10종 v1.1.1 — 공식 소개 페이지 · 무료 탭 기초홀 표

Oilson Swiss-Type CNC Toolkit 10-in-1 — official info page + free tap drill charts.

- 공개 페이지: https://auddus22-del.github.io/Oilson-cnc-toolkit/
- 한국어: `index.html` → https://auddus22-del.github.io/Oilson-cnc-toolkit/
- English: `en/index.html` → https://auddus22-del.github.io/Oilson-cnc-toolkit/en/
- 日本語: `ja/index.html` → https://auddus22-del.github.io/Oilson-cnc-toolkit/ja/
- sitemap: https://auddus22-del.github.io/Oilson-cnc-toolkit/sitemap.xml

## 구성

| 경로 | 내용 |
|---|---|
| `index.html` / `en/index.html` / `ja/index.html` | 언어별 대표 페이지 (hreflang + 언어 전환) |
| `privacy.html` | 개인정보처리방침 (국문 본문 + 영문·일문 요약, Google Play 등록용) |
| `assets/style.css`, `assets/site.js` | 다크/라이트 테마(로컬 저장), 기초홀 표 검색 필터 (추적·외부 요청 없음) |
| `assets/oilson-toolkit-v1.1.1.png` | 대표 이미지 (OG 이미지·히어로) |
| `assets/favicon.svg` | 파비콘 |
| `sitemap.xml`, `robots.txt` | 검색엔진 등록용 |
| `.nojekyll` | GitHub Pages Jekyll 처리 생략 |

## 배포 방식

- GitHub Pages: `gh-pages` 브랜치 `/` (루트) → https://auddus22-del.github.io/Oilson-cnc-toolkit/ (https 강제)
- `main` 브랜치와 내용이 같습니다. 페이지를 고칠 때는 **`main`과 `gh-pages` 두 브랜치에 같은 커밋을 push**하면 GitHub Pages가 자동으로 다시 빌드합니다.
- 페이지 소스(HTML/CSS/JS)는 `work/oilson-cnc-toolkit-build/build.py`(표·JSON-LD·sitemap 생성)와 `make_og.py`(EN·JA OG 이미지)로 다시 만들 수 있습니다.

## 무료 공개 레퍼런스

- 넘버탭 기초홀 표 `#0-80` ~ `#12-28` (UNC/UNF) — 절삭탭 표준 드릴 + 전조탭 참고값
- `PT(Rc)` · `NPT` · `PF(G)` 기초홀 표 `1/16″` ~ `1″`
- `PT`·`NPT` G76 테이퍼 `R = ΔZ ÷ 32` 계산 원리와 예시 코드 (`PT 1/2-14` 내경)

수치는 `mini-apps/rolltap-calc`·`thread-g76-calc` 계산기와 JIS B 0202 / B 0203, ISO 228-1, ASME B1.20.1, YAMAWA·OSG 카탈로그를 대조해 정리한 참고값입니다.

## 포함하지 않은 것

이 저장소에는 판매용 APK·잠금 HTML·시리얼 발급기 등 제품 파일이 들어 있지 않습니다. 소개 페이지와 무료 참고 표만 있습니다.

© 2026 오일손 (Oilson)
