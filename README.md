# 제페토92 · GEPPETTO 92

제주시 이도이동의 맞춤 수제 승마화 공방 **제페토92**의 공식 홈페이지입니다.

- 공개 주소: https://sinsin1860-spec.github.io/geppetto92/
- 배포: GitHub Pages가 **`gh-pages` 브랜치 루트(`/`)** 를 바라보고 있습니다. `main`에 수정한 뒤 `gh-pages`로도 함께 올려야 사이트에 반영됩니다.
  ```
  git push origin main && git push origin main:gh-pages
  ```
  (Pages 설정 화면에서 Source를 `main` / `(root)`로 바꾸면 `gh-pages` 없이 `main`만 올려도 됩니다.)

## 구성

| 파일 | 내용 |
|---|---|
| `index.html` | 한 페이지 사이트 (공방 소개 · 맞춤 제작 · 치수 · 작업 사진 · 주문 안내 · 오시는 길) |
| `styles.css` | 디자인 (ivory / espresso / saddle tan / brass) |
| `script.js` | 헤더 상태, 스크롤 등장, 사진 라이트박스 |
| `assets/` | 웹용으로 줄인 사진(JPG)과 파비콘 |
| `robots.txt`, `sitemap.xml` | 검색엔진 안내 |

## 수정 방법

1. 파일을 고쳐 `main`에 커밋한 뒤 `gh-pages`로도 올리면 1~2분 뒤 사이트에 반영됩니다(위 명령).
2. 사진을 바꾸려면 `assets/`의 같은 이름 파일을 교체하면 됩니다. 지금 사이트가 쓰는 사진:
   - `hero.jpg`(첫 화면), `studio.jpg`(공방 소개), `gallery-02.jpg`(치수 섹션), `outdoor.jpg`(오시는 길),
     `model-w1.jpg`·`model-m1.jpg`·`model-w2.jpg`·`basic-boots.jpg`(작업 사진), `og-image.jpg`(SNS 공유 1200×630)
   - `gallery-01.jpg` ~ `gallery-09.jpg`는 이전 작업 사진으로, 지금 페이지에는 쓰이지 않습니다.
3. 문구·연락처는 `index.html` 안에서 수정합니다. 구조화 데이터(JSON-LD)도 `index.html` `<head>`에 함께 있습니다.

## 안내 문구 원칙

- 확인된 정보만 적습니다: 상호, 주소, 전화 `010-9529-1860`, 인스타그램 `@geppetto92gil`, 네이버 플레이스, 블로그, 제작 기간 약 10~15일, 맞춤 승마화 30만 원부터.
- 특가 문구와 배송 조건은 넣지 않습니다. 비대면 주문은 "전화·온라인 치수 상담 주문 가능"으로만 안내합니다.
- 섹션 이동 시 고정 헤더에 제목이 가리지 않도록 `styles.css`의 `.section`에 `scroll-margin-top`이 들어 있습니다.
- CSS/JS를 고치면 `index.html`의 `styles.css?v=N`, `script.js?v=N` 숫자를 올려 주세요(브라우저 캐시 때문에 최대 10분 늦게 반영될 수 있음).
