---
order: 13
title: 한산
summary: 서울 121곳의 실시간 혼잡도를 지도에 띄우고 지금 가기 좋은 곳을 점수로 추천합니다. 이 기능은 이후 하우웨더유에 들어갔습니다.
tag: 실시간 데이터
category: web
period: "2026.07 – 08"
team: 개인 프로젝트
role: [기획 · 개발]
stats:
  - { value: "121곳", label: "서울 실시간 혼잡도" }
  - { value: "122 → 2", label: "브라우저 요청 수 (5분 엣지 캐시)" }
stack: [Vanilla JS, Cloudflare, 서울 실시간 도시데이터]
repo: https://github.com/lys0318/seoul-hansan
cover: ../../assets/shots/hansan_home.jpg
gallery: [../../assets/shots/hansan_home.jpg, ../../assets/shots/hansan_detail.jpg]
---

- **브라우저 요청 122 → 2** — Cloudflare Pages Functions로 만든 얇은 백엔드에서 121곳을 모아 5분 엣지 캐시로 돌려줍니다.
- **'성공처럼 보이는 실패'** — 200 OK와 함께 HTML을 주는 함정을 JSON 파싱 여부로 판정합니다.
