---
order: 6
title: classmate
summary: AI와 코딩하면 '수락'만 누르고 넘어가기 쉽습니다. 기능 하나를 완성할 때마다 방금 만든 것을 짧게 설명하고 이해도 퀴즈를 내는 Claude Code · Codex 플러그인입니다.
tag: 플러그인 배포
category: tool
period: "2026.11"
team: 개인 프로젝트
role: [설계 · 개발 · 배포]
stats:
  - { value: "7", label: "명령" }
  - { value: "2", label: "지원 에이전트 (Claude Code · Codex)" }
  - { value: "3", label: "수준별 퀴즈 (입문 · 중급 · 고급)" }
stack: [Claude Code, Codex]
live:
  - { label: 설치 안내 (GitHub), href: "https://github.com/lys0318/classmate-skill" }
repo: https://github.com/lys0318/classmate-skill
---

<div class="term" role="img" aria-label="기능 완성 시 나오는 설명 카드 예시">
<span class="t-dim">── 할 일 추가 ─────────────────────────</span>
<span><b>바뀐 파일</b> : src/todo.js, src/app.js</span>
<span><b>흐름</b> : 입력창 → addTodo() → todos 배열 → render()</span>
<span><b>이유</b> : Map도 고려했지만 순서 유지가 쉬운 배열을 택함</span>
<span><b>막혔던 것</b> : 빈 입력이 추가되는 버그 → trim 검사로 해결</span>
<span class="t-acc">이해도 퀴즈(3문제)를 지금 풀까요?  1. 지금  2. 나중에</span>
</div>

### 설치 · Claude Code

```
/plugin marketplace add lys0318/classmate-skill
/plugin install classmate@classmate-skill
```

| 명령 | 하는 일 |
| --- | --- |
| on · off | 프로젝트별로 켜고 끄기. 켜면 기능 완성마다 자동 실행 |
| level · mode | 난이도(입문·중급·고급)와 빈도(가볍게·꼼꼼하게·직접만) |
| review | 프로젝트 전체 복습, 종합 퀴즈, HTML 이해도 리포트 |
| learn | 이미 완성된 프로젝트를 장 단위로 공부 |

- **배포** — Claude Code 플러그인 마켓플레이스로 두 줄 설치, Codex는 스킬 폴더 복사.
- **설계부터** — 설계 문서와 구현 계획을 먼저 쓰고 만들었고, 지금도 제 개발 환경에서 켜 두고 씁니다.
