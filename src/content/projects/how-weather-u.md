---
order: 4
title: 하우웨더유
summary: 날씨·요일·시간대를 읽고 Claude가 위로·응원 메시지와 옷차림·활동·음식을 추천하는 앱. Google Play에 출시해 1.8.5 버전까지 직접 운영하고 있습니다.
tag: Google Play
category: web
period: "2026.04 –"
team: 개인 프로젝트
role: [기획 · 개발 · 출시 · 운영]
stats:
  - { value: "1.8.5", label: "직접 운영하며 올린 버전" }
stack: [React Native, Expo, Supabase, Edge Functions, Claude API, Sentry]
live:
  - { label: Google Play, href: "https://play.google.com/store/apps/details?id=com.howweatheryou.app" }
  - { label: 웹 소개 페이지, href: "https://how-weather-u.pages.dev" }
repo: https://github.com/lys0318/how-weather-u
cover: ../../assets/shots/hwu_home.jpg
gallery: [../../assets/shots/hwu_home.jpg, ../../assets/shots/hwu_1.jpg, ../../assets/shots/hwu_2.jpg, ../../assets/shots/hwu_3.jpg, ../../assets/shots/hwu_4.jpg, ../../assets/shots/hwu_5.jpg, ../../assets/shots/hwu_6.jpg, ../../assets/shots/hwu_7.jpg]
---

- **사용자 요청 반영** — "정해진 시간이 아니라 원하는 시간대에 알림을 받고 싶다"는 요청을 받아 알림 시간을 직접 고르도록 바꿨습니다.
- **로그로 원인 추적** — 기상청 응답이 조용히 실패하던 문제를 Sentry에 오류 본문을 남겨 추적했고, 위치 권한을 거부하면 멈추던 문제를 재현해 고쳤습니다.
- **서버리스 AI 백엔드** — React Native(Expo) → Supabase Edge Functions → Claude API. 키는 서버에만 두고 프롬프트 캐싱과 일일 한도로 비용을 통제합니다.
