---
order: 1
title: 화성시 버스 미스매칭 대시보드
summary: 교통카드에 찍히지 않는 '버스가 없어 못 탄 수요'까지 계산해, 버스가 부족한 곳을 1km 격자로 찾는 행정 대시보드입니다.
tag: 팀 4인
category: ai
period: "2026.07 – 08"
team: 2026 AI화성챌린지 · 팀 오미자(4인)
role: [백엔드 담당, 프론트엔드 개발 참여]
stats:
  - { value: "30 → 19", label: "사각지대 격자 (예산 30억 원 기준)" }
  - { value: "126 / 163", label: "AI와 함께 작업한 팀 커밋" }
  - { value: "4.8 → 5.3ms", label: "AI가 '빨라진다'던 수정의 실측 → 되돌림" }
  - { value: "786칸", label: "1km 격자 × 4개 시간대" }
stack: [Python, FastAPI, pandas, scikit-learn, Gemini, Vanilla JS, SVG, Cloudflare, EC2]
live:
  - { label: hwaseong-dashboard.pages.dev, href: "https://hwaseong-dashboard.pages.dev" }
repo:
  - { label: 프론트엔드 GitHub, href: "https://github.com/2026-AIHwaseong-project/hwaseong-dashboard" }
  - { label: 백엔드 GitHub, href: "https://github.com/2026-AIHwaseong-project/hwaseong-dashboard-backend" }
cover: ../../assets/shots/mars_map.jpg
gallery: [../../assets/shots/mars_map.jpg, ../../assets/shots/mars_sim.jpg, ../../assets/shots/mars_report.jpg, ../../assets/shots/mars_bot.jpg]
---

## 미스매칭 지수

**MI = z(D) − z(S)** — 수요 D = 0.5 · 승하차 + 0.5 · 잠재수요, 공급 S = 0.78 · 운행빈도 + 0.22 · 접근성. 1km 격자 786칸 × 4개 시간대로 계산하고, 실측 지표 4종과 추정 지표 3종을 화면에서도 구분했습니다.

## 분석에서 정책 시뮬레이션, AI 보고서까지 한 흐름으로

- **정책 시뮬레이션** — 정류장 신설·배차 증편을 지도에 배치하면 KPI가 바로 다시 계산됩니다.
- **추천 배치안** — 그리디 최적화로 예산 안에서 사각지대를 가장 많이 줄이는 배치를 냅니다.
- **실측으로 되돌리기** — AI가 "빨라진다"고 한 수정을 직접 재 보니 4.8ms → 5.3ms로 오히려 느려져 되돌렸습니다.
