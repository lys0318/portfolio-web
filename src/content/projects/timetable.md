---
order: 10
title: 수원대 스마트 시간표
summary: 학과별 졸업요건과 공강·통학 시간·강의실 동선을 함께 고려해 시간표 A·B·C안을 만들고, 추천 이유를 점수로 설명합니다.
tag: 우수상
category: web
period: "2026.05"
team: 팀 프로젝트 · 수원대학교 교내 해커톤 우수상
role: [프론트엔드 담당, 균형교양 영역 API는 백엔드까지]
stats:
  - { value: "851", label: "과목" }
  - { value: "1,617", label: "분반" }
  - { value: "A·B·C", label: "추천 시간표 안과 점수 설명" }
stack: [Vanilla JS, FastAPI, SQLAlchemy, MySQL, JWT, Tesseract.js]
live:
  - { label: timetable.2jang.dev, href: "https://timetable.2jang.dev" }
repo: https://github.com/USW-Scytale/timetable-frontend
cover: ../../assets/shots/tt_result.jpg
gallery: [../../assets/shots/tt_result.jpg, ../../assets/shots/tt_picker.jpg, ../../assets/shots/tt_grad_elective_card.jpg, ../../assets/shots/tt_m_menu.jpg]
---

### 내가 맡은 부분

- **졸업요건 분석** — 선택과목 이수현황 패널, 학기 ↔ 필수과목 자동 동기화와 통합 집계를 추천 직전 확인 화면까지 연결했습니다.
- **균형교양 6개 영역** — 영역 표시·필터·우선순위·추천 배지. 영역 데이터와 API는 백엔드까지 직접 작업했습니다.
- **모바일 대응** — 햄버거 메뉴와 내비게이션 통일, 좁은 화면의 시간표·과목표 가로 스크롤.
- **회원가입** — 지원 학과·학번으로 제한하고 준비 중인 학과를 안내합니다.
