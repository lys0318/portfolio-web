---
order: 5
title: 오목보드
summary: 설치·가입 없이 브라우저에서 바로 하는 보드게임 14종. 게임 AI와 온라인 대전을 직접 만들고, 실제 이용자 데이터를 보며 계속 고칩니다.
tag: 하루 120명
category: web
period: "2026.03 –"
team: 개인 프로젝트
role: [기획 · 개발 · 운영]
stats:
  - { value: "120", label: "하루 평균 이용자" }
  - { value: "14", label: "게임" }
  - { value: "10", label: "온라인 대전 지원" }
stack: [Vanilla JS, Cloudflare, Workers, Durable Objects, GA4]
live:
  - { label: omokboard.com, href: "https://omokboard.com" }
repo: https://github.com/lys0318/Omokboard
cover: ../../assets/shots/omok_play.jpg
gallery: [../../assets/shots/omok_play.jpg, ../../assets/shots/omok_home.jpg]
---

- **게임 AI 직접 설계** — 알파베타 미니맥스, 위협 평가, 물리 시뮬레이션. 난이도별 AI 실측 기록과 개발 일지를 사이트에 공개했습니다.
- **데이터로 개선** — GA4로 게임별 참여와 이탈을 보고 결과 창의 다른 게임 추천, 모바일 화면 문제를 우선 수정했습니다.
- **테스트로 찾은 버그** — 부하 테스트로 온라인 방 자리 배정 경쟁 상태를, E2E 테스트로 온라인 대전 버그 4종을 찾아 고쳤습니다.
- **직접 플레이로 찾은 버그** — 대국 중 상대가 나가면 상대 차례에서 무한루프에 빠지던 문제를 고쳤습니다.
