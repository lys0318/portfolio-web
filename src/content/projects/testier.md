---
order: 11
title: Testier
summary: 반응속도·에임·기억력·집중력·타자 테스트 18종을 브론즈부터 챔피언까지 티어로 보여 주는 한·영 사이트입니다.
tag: test-tier.com
category: web
period: "2026.06"
team: 개인 프로젝트
role: [기획 · 개발 · 운영]
stats:
  - { value: "18종", label: "반응·인지 테스트" }
  - { value: "80ms", label: "미만 반응은 서버에서 거부 (리더보드 조작 방지)" }
stack: [Next.js, React, Tailwind CSS, Cloudflare, Workers, D1]
live:
  - { label: test-tier.com, href: "https://test-tier.com" }
repo: https://github.com/lys0318/reaction-test-web
cover: ../../assets/shots/testier_home.jpg
gallery: [../../assets/shots/testier_home.jpg, ../../assets/shots/testier_share.jpg]
---

- **배포 후 SSG 페이지 전부 404** — 프리렌더 캐시를 정적 자산에서 직접 읽게 바꿔 해결했습니다.
- **리더보드 조작 방지** — Cloudflare D1 서버에서 닉네임을 정화하고, 사람이 낼 수 없는 80ms 미만 반응을 거부합니다.
