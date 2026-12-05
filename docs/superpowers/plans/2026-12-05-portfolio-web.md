# 포트폴리오 웹사이트 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 채용 담당자가 링크로 여는 이윤성 개인 포트폴리오 사이트(첫 페이지 + 프로젝트 상세 14개 + PDF 다운로드)를 Astro 정적 사이트로 만든다.

**Architecture:** Astro 정적 빌드. 프로젝트는 콘텐츠 컬렉션(`src/content/projects/*.md`), 활동은 `src/data/activities.ts`, 기술 아이콘은 `src/lib/stack.ts`가 `simple-icons`에서 꺼내 준다. 움직임은 CSS 애니메이션 + 작은 바닐라 스크립트, 페이지 전환은 브라우저 기본 cross-document View Transitions(`@view-transition`)로 JS 라우터 없이 처리한다.

**Tech Stack:** Astro 7, TypeScript, simple-icons 16, Pretendard Variable(로컬 woff2), node:test(빌드 결과 검사), Playwright MCP(브라우저 확인)

**Spec:** `docs/superpowers/specs/2026-12-05-portfolio-web-design.md`

## Global Constraints

- 작업 폴더 `C:\dev2\portfolio-web`. `C:\portpolio`는 읽기만 한다(이미지·PDF·문구 출처).
- 색: 배경 `#0E0D10`, 본문 `#F4F2F7`, 보조 `#B7B2C0`, 선 `rgba(255,255,255,.12)`, 그라데이션 `#FF7A3D → #F0458F → #8B5CF6`.
- 글꼴 Pretendard Variable 하나. 문서 언어 `ko`.
- 헤드라인 문구 고정: "AI와 함께 만들고, 직접 재서 검증하고, **끝까지 배포합니다.**" / 한 줄 소개: "버스가 없어 못 탄 수요를 찾는 대시보드부터 하루 120명이 쓰는 보드게임 사이트까지, 14개 프로젝트를 만들고 운영했습니다." / 배지 "이윤성 · Developer".
- 개인정보: 이름·GitHub(github.com/lys0318)·이메일(tosca0318@gmail.com)만. 전화·주소 금지.
- 사실만: 숫자·성과는 `C:\portpolio\portfolio-2026.html`에 있는 값만 옮긴다. 새 숫자를 만들지 않는다.
- 움직임은 `transform`/`opacity`만 애니메이트. `prefers-reduced-motion: reduce`에서 모두 정지.
- 첫 페이지 클라이언트 JS 합계 30KB 이하(gzip 전). 외부 CDN·추적 스크립트 없음.
- 배포하지 않는다(완성 후 사용자 승인 별도). 커밋은 사용자가 허락한 경우에만.

## Review Focus

1. **휴대폰(375px)으로 첫 페이지를 연다** → 가로 스크롤이 생기지 않고 헤드라인이 잘리지 않는다. (Task 9: Playwright로 `scrollWidth <= innerWidth` 확인)
2. **지원서에 붙은 상세 페이지 링크를 바로 연다**(카드를 거치지 않음) → 상단 메뉴·"전체 프로젝트로" 링크가 있고, 전환 없이도 온전히 보인다. (Task 8 테스트 `detail pages stand alone`)
3. **'애니메이션 줄이기'를 켠 기기** → 배경 정지, 흐르는 줄은 멈춘 가로 스크롤 목록, 카운트업 없이 최종값. (Task 4 테스트 `reduced motion rules exist` + Task 9 Playwright `emulateMedia`)
4. **키보드만 쓰는 사람** → 카드·활동 칩·갤러리를 Tab/Enter로 열고 Esc로 닫으며, 닫으면 누른 요소로 포커스가 돌아온다. (Task 6·8의 `<dialog>` 사용 + Task 9 Playwright 키보드 확인)
5. **프로젝트 문서에 기술 이름 오타**(예: `Reactt`) → 아이콘이 조용히 빠지지 않고 빌드가 실패한다. (Task 2 테스트 `unknown stack name throws`)

---

## 파일 구조

```
astro.config.mjs                 site 설정, build.format 'directory'
package.json                     scripts: dev, build, test(= astro build && node --test tests/)
public/portfolio.pdf             C:\portpolio\이윤성_포트폴리오_2026.pdf 복사본
public/fonts/PretendardVariable.woff2
src/assets/shots/*.jpg           C:\portpolio\assets2\*.jpg 복사본
src/styles/global.css            토큰, 리셋, 공통 유틸(.grad, .pill, .section), reduced-motion
src/layouts/Base.astro           <html lang="ko">, 메타/OG, 폰트 preload, Nav, @view-transition
src/components/Nav.astro         LYS. · 소개 · 프로젝트 · 활동 · 연락 · [PDF ↓]
src/components/Aurora.astro      떠다니는 빛 배경(블롭 3개)
src/components/Hero.astro        배지·헤드라인·버튼 + TechLane + ProjectLane
src/components/TechLane.astro    브랜드 아이콘 타일 흐름(오른쪽)
src/components/ProjectLane.astro 서비스 화면 카드 흐름(왼쪽)
src/components/About.astro       한 문장 + 숫자 4개(카운트업)
src/components/ProjectGrid.astro 분류 칩 + 카드 14개(틸트)
src/components/Activity.astro    학력·수상·대회·2026 타임라인 + 상세 <dialog>
src/components/HowIWork.astro    64% + 원칙 4개
src/components/Contact.astro     이메일(복사)·GitHub·서비스 링크·PDF
src/components/StackIcon.astro   이름 → 아이콘 SVG(없으면 글자 칩)
src/lib/stack.ts                 기술 이름 → simple-icons 매핑
src/data/activities.ts           학력·수상·대회·타임라인 데이터
src/content.config.ts            projects 컬렉션 스키마
src/content/projects/<slug>.md   프로젝트 14개
src/pages/index.astro            섹션 조립
src/pages/projects/[slug].astro  상세 페이지
src/scripts/motion.ts            카운트업·틸트·화면 밖 애니메이션 정지·필터·이메일 복사
tests/stack.test.mjs, tests/activities.test.mjs, tests/site.test.mjs
```

---

### Task 1: 프로젝트 뼈대·기본 레이아웃·자산

**Files:**
- Create: 위 구조의 `astro.config.mjs`, `package.json`, `public/*`, `src/assets/shots/*`, `src/styles/global.css`, `src/layouts/Base.astro`, `src/components/Nav.astro`, `src/pages/index.astro`(빈 섹션 자리), `tests/site.test.mjs`, `.gitignore`

**Interfaces:**
- Produces: `Base.astro` props `{ title: string; description: string; ogImage?: string }`, 기본 슬롯. 섹션 id: `about`, `projects`, `activity`, `how`, `contact`. CSS 클래스 `.grad`(그라데이션 글씨), `.pill.w`, `.pill.o`, `.section`.

- [ ] **Step 1:** `npm create astro@latest . -- --template minimal --no-install --no-git --skip-houston --yes` 후 `npm i` 및 `npm i simple-icons`. `astro.config.mjs`에 `site: 'https://example.pages.dev'`(배포 시 교체), `build: { format: 'directory' }`.
- [ ] **Step 2:** 자산 복사: `C:\portpolio\assets2\*.jpg` → `src/assets/shots/`, `PretendardVariable.woff2` → `public/fonts/`, `C:\portpolio\이윤성_포트폴리오_2026.pdf` → `public/portfolio.pdf`.
- [ ] **Step 3: 실패하는 테스트** — `tests/site.test.mjs`. 파일 머리에 이후 태스크가 쓰는 도우미를 둔다: `read(path): string`(utf8), `count(str, re): number`, `readAllCss(): string`(`dist/_astro/*.css` 합침 + html 안 `<style>`), `SLUGS`(스펙 6절 표 순서의 slug 14개 배열).

```js
test('pdf is downloadable', () => {
  const s = statSync('dist/portfolio.pdf');
  assert.ok(s.size > 1_000_000);
});
test('index has lang ko and section anchors', () => {
  const html = read('dist/index.html');
  assert.match(html, /<html lang="ko"/);
  for (const id of ['about', 'projects', 'activity', 'how', 'contact']) assert.match(html, new RegExp(`id="${id}"`));
  assert.match(html, /href="\/portfolio\.pdf"/);
});
```
`package.json` scripts: `"test": "astro build && node --test tests/"`.
- [ ] **Step 4:** 실행 `npm test` → 예상: FAIL (섹션 id 없음).
- [ ] **Step 5:** `global.css`(토큰·리셋·`.grad`·`.pill`·`@font-face`), `Base.astro`(lang, title/description/OG 메타, 폰트 preload, `<style is:global>@view-transition{navigation:auto}</style>`), `Nav.astro`(고정 상단, 스크롤 시 반투명 블러 배경, 섹션 링크 `/#about` 등, `[PDF ↓]`), `index.astro`에 빈 섹션 5개.
- [ ] **Step 6:** `npm test` → 예상: PASS.
- [ ] **Step 7:** (허락 시) 커밋 `chore: scaffold astro site with base layout and assets`

---

### Task 2: 기술 아이콘 매핑

**Files:**
- Create: `src/lib/stack.ts`, `src/components/StackIcon.astro`, `tests/stack.test.mjs`

**Interfaces:**
- Produces:
  - `iconFor(name: string): { title: string; path: string; color: string } | null` — 아이콘이 있는 이름은 객체, 아이콘 없이 글자로만 쓰는 알려진 이름은 `null`, 모르는 이름은 `throw new Error('Unknown stack: ' + name)`.
  - `TECH_LANE: string[]` — 첫 화면 흐름 순서 18개: `TypeScript, React, Next.js, Python, FastAPI, Supabase, Expo, Docker, GitHub Actions, Cloudflare, AWS, Claude, Gemini, Codex, MCP, YOLO, pandas, scikit-learn`
  - `StackIcon.astro` props `{ name: string; size?: number; showLabel?: boolean }`

- [ ] **Step 1: 실패하는 테스트** — `tests/stack.test.mjs` (Node 24 타입 제거로 `.ts` 직접 import):

```js
import { iconFor, TECH_LANE } from '../src/lib/stack.ts';
test('brand color kept', () => assert.equal(iconFor('React').color, '#61DAFB'));
test('too-dark brands become white', () => {
  for (const n of ['Next.js', 'Expo', 'Codex', 'MCP', 'YOLO', 'pandas']) assert.equal(iconFor(n).color, '#FFFFFF');
});
test('text-only known names return null', () => assert.equal(iconFor('PaddleOCR'), null));
test('unknown stack name throws', () => assert.throws(() => iconFor('Reactt'), /Unknown stack/));
test('lane has 18 icons, all with paths', () => {
  assert.equal(TECH_LANE.length, 18);
  for (const n of TECH_LANE) assert.ok(iconFor(n).path.length > 10, n);
});
```
- [ ] **Step 2:** `node --test tests/stack.test.mjs` → FAIL (모듈 없음).
- [ ] **Step 3:** `stack.ts` 구현. simple-icons 대응: `siTypescript, siReact, siNextdotjs, siPython, siFastapi, siSupabase, siExpo, siDocker, siGithubactions, siCloudflare, siAmazonwebservices(AWS), siClaude, siGooglegemini(Gemini), siOpenai(Codex), siModelcontextprotocol(MCP), siUltralytics(YOLO), siPandas, siScikitlearn`. 색은 `#` + hex, 단 상대 휘도 0.2 미만이면 `#FFFFFF`. Python은 `#4B8BBE`, FastAPI는 `#05A98F`로 고정(어두운 배경 대비). 글자 전용 이름: `PaddleOCR, React Native, Canvas, SVG, D1, Durable Objects, Workers, Lightsail, EC2, Fargate, AWS Batch, Edge Functions, Gemini API, Claude API, Claude Code, Vanilla JS, Leaflet, Chart.js` — 프로젝트 문서에서 쓰는 것을 Task 3에서 채워 넣는다.
- [ ] **Step 4:** `node --test tests/stack.test.mjs` → PASS.
- [ ] **Step 5:** `StackIcon.astro`: `iconFor`가 객체면 `<svg viewBox="0 0 24 24" role="img" aria-label={title}><path d={path} fill={color}/></svg>`, `null`이면 `<span class="chip">{name}</span>`.
- [ ] **Step 6:** (허락 시) 커밋 `feat: map stack names to brand icons`

---

### Task 3: 프로젝트·활동 데이터

**Files:**
- Create: `src/content.config.ts`, `src/content/projects/<slug>.md` ×14, `src/data/activities.ts`, `tests/activities.test.mjs`
- Modify: `src/lib/stack.ts`(글자 전용 이름 보충)

**Interfaces:**
- Consumes: `iconFor` (스키마 refine에서 기술 이름 검사)
- Produces:
  - 컬렉션 `projects`, 항목 `id` = slug. frontmatter: `order: number`, `title: string`, `summary: string`(한 줄), `tag: string`(꼬리표), `category: 'web'|'ai'|'tool'`, `period: string`, `team: string`, `role: string[]`, `stats: {value: string; label: string}[]`(0~4개), `stack: string[]`, `live?: {label: string; href: string}[]`, `repo: string | null`(null이면 "비공개 저장소"), `cover?: image()`, `gallery: image()[]`. 본문 = 주요 기능(마크다운, 필요 시 HTML 블록).
  - `activities.ts`: `education: { school: string; major: string; detail: string }`, `type Activity = { id: string; kind: 'award'|'contest'|'project'; title: string; months?: [number, number?]; result?: string; desc?: string; role?: string; project?: string }`, `activities: Activity[]`, `timeline(): Activity[]`(months 있는 것만, 시작 월 → 배열 순서로 정렬).

- [ ] **Step 1: 실패하는 테스트** — `tests/activities.test.mjs`:

```js
import { activities, timeline, education } from '../src/data/activities.ts';
const slugs = readdirSync('src/content/projects').map(f => f.replace('.md', ''));
test('14 project files', () => assert.equal(slugs.length, 14));
test('education fixed copy', () => {
  assert.equal(education.school, '수원대학교');
  assert.match(education.major, /컴퓨터SW · 클라우드융복합전공/);
  assert.match(education.detail, /2022 입학 · 3학년 재학 · 2028년 3월 졸업 예정/);
});
test('contest results', () => {
  const by = Object.fromEntries(activities.map(a => [a.id, a]));
  assert.equal(by['sk-hynix'].result, '2차 예선 진출'); assert.deepEqual(by['sk-hynix'].months, [10, 11]);
  assert.equal(by['lotte-ax'].result, '참가'); assert.deepEqual(by['lotte-ax'].months, [11]);
  assert.match(by['ibk'].title, /IBK 기업은행 장학생/); assert.equal(by['ibk'].months, undefined);
});
test('timeline sorted, no IBK', () => {
  const t = timeline(); const starts = t.map(a => a.months[0]);
  assert.deepEqual(starts, [...starts].sort((a, b) => a - b));
  assert.ok(!t.some(a => a.id === 'ibk'));
});
test('activity project links exist', () => {
  for (const a of activities) if (a.project) assert.ok(slugs.includes(a.project), a.id);
});
```
- [ ] **Step 2:** `node --test tests/activities.test.mjs` → FAIL.
- [ ] **Step 3:** `content.config.ts`: glob 로더 + 위 스키마, `stack`은 `z.array(z.string()).superRefine`으로 각 이름 `iconFor` 호출(throw → 빌드 실패).
- [ ] **Step 4:** 프로젝트 14개 작성. slug·순서·꼬리표는 스펙 6절 표 그대로. 분류: web = omokboard, how-weather-u, timetable, testier, nofreeride, hansan, learnai / ai = hwaseong, stock-lab, privacy-lens, bankis-bot / tool = classmate, skill-lab, lost-item-mcp. 기간(2026): hwaseong 07–08, stock-lab 09–, privacy-lens 10, how-weather-u 04–, omokboard 03–, classmate 11, skill-lab 11, lost-item-mcp 12, bankis-bot 10–, timetable 05, testier 06, nofreeride 08, hansan 07–08, learnai 04. 문구·숫자·역할은 `C:\portpolio\portfolio-2026.html`의 해당 쪽(04–17)에서 옮기고, Privacy Lens 역할은 스펙 5절 문장 그대로. 링크·repo는 스펙 6절 "링크". classmate·lost-item-mcp·bankis-bot은 cover 없음, 본문에 PDF 11·13·14쪽의 터미널 카드/흐름/점수표를 HTML로.
- [ ] **Step 5:** `activities.ts` 작성. 항목 id: `ibk, univ-hackathon, ilsang, hwaseong-challenge, bankis-league, be-my-agent, kit-vibe, sk-hynix, lotte-ax` + 타임라인용 project 항목(오목보드, LearnAI, 하우웨더유, Testier, 한산, 주식 연구실, Privacy Lens, classmate, skill-lab). 월은 스펙 6절 "2026 타임라인 항목".
- [ ] **Step 6:** `node --test tests/activities.test.mjs` 와 `npm test` → PASS(스키마 위반·이미지 누락 시 빌드 실패).
- [ ] **Step 7:** (허락 시) 커밋 `feat: add project and activity content`

---

### Task 4: 첫 화면(오로라·문구·두 줄 흐름)

**Files:**
- Create: `src/components/Aurora.astro`, `Hero.astro`, `TechLane.astro`, `ProjectLane.astro`, `src/scripts/motion.ts`
- Modify: `src/pages/index.astro`, `tests/site.test.mjs`

**Interfaces:**
- Consumes: `TECH_LANE`, `StackIcon`, `getCollection('projects')`(cover 있는 것 11개, order 순)
- Produces: `motion.ts`의 `pauseOffscreen(selector: string): void` — 화면 밖 요소에 `data-paused` 부여(CSS가 `animation-play-state: paused`). 이후 섹션이 재사용.

- [ ] **Step 1: 실패하는 테스트** (site.test.mjs에 추가):

```js
test('tech lane has 18 icons duplicated for loop', () => {
  assert.equal(count(read('dist/index.html'), /class="tech-tile"/g), 36);
});
test('project lane links 11 covered projects', () => {
  const html = read('dist/index.html');
  assert.equal(count(html, /class="lane-card"/g), 22);
  assert.match(html, /class="lane-card"[^>]*href="\/projects\/omokboard\/"/);
});
test('duplicated lane copies are hidden from screen readers', () => {
  assert.equal(count(read('dist/index.html'), /aria-hidden="true" class="lane-copy"/g), 2);
});
test('reduced motion rules exist', () => {
  const css = readAllCss();
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});
test('headline copy is exact', () => {
  assert.match(read('dist/index.html'), /끝까지 배포합니다\./);
});
```
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** 시안 `hero-v2` ①안 그대로 구현: 블롭 3개(14/16/18초 alternate), 배지(초록 점 맥박), 헤드라인 34→clamp(32px, 5.2vw, 64px), 버튼 [프로젝트 보기 → #projects] [PDF 포트폴리오 ↓ → /portfolio.pdf download]. 흐름은 같은 목록을 두 번 렌더(두 번째 `aria-hidden="true" class="lane-copy"`, 링크 `tabindex="-1"`), TechLane 34초 오른쪽, ProjectLane 40초 왼쪽, 호버 시 정지·떠오름, 양끝 페이드 마스크. 첫 화면 높이 `100svh`, 최소 680px.
- [ ] **Step 4:** reduced-motion: 블롭 애니메이션 없음, 레인은 `animation: none; overflow-x: auto` + 복제본 `display:none`.
- [ ] **Step 5:** `npm test` → PASS. `npm run dev`로 띄워 Playwright MCP 스크린샷(1440×900) 확인.
- [ ] **Step 6:** (허락 시) 커밋 `feat: hero with aurora and flowing lanes`

---

### Task 5: 소개·프로젝트 그리드

**Files:**
- Create: `src/components/About.astro`, `ProjectGrid.astro`
- Modify: `src/scripts/motion.ts`, `src/pages/index.astro`, `tests/site.test.mjs`

**Interfaces:**
- Consumes: `getCollection('projects')`, `pauseOffscreen`
- Produces: 카드 이미지에 `style="view-transition-name: shot-<slug>"`(Task 8 상세 대표 이미지와 같은 이름). `motion.ts`: `countUp(el: HTMLElement): void`(data-to, 접미사 `+`/`%` 유지), `bindFilter(root: HTMLElement): void`(칩 `data-filter` → 카드 `data-cat`, `aria-pressed` 토글), `bindTilt(selector: string): void`(포인터 기준 최대 6°, 터치·reduced-motion이면 무동작).

- [ ] **Step 1: 실패하는 테스트**:

```js
test('grid shows 14 cards linking to detail pages', () => {
  const html = read('dist/index.html');
  assert.equal(count(html, /class="project-card"/g), 14);
  for (const s of SLUGS) assert.match(html, new RegExp(`href="/projects/${s}/"`));
});
test('every card has a known category', () => {
  const cats = [...read('dist/index.html').matchAll(/class="project-card"[^>]*data-cat="([a-z]+)"/g)].map(m => m[1]);
  assert.equal(cats.length, 14); assert.ok(cats.every(c => ['web', 'ai', 'tool'].includes(c)));
});
test('stats show final values in html', () => {
  const html = read('dist/index.html');
  for (const v of ['14', '6', '670+', '64%']) assert.match(html, new RegExp(`data-to="${v.replace('+', '\\+')}"`));
});
test('all images have alt', () => {
  for (const tag of read('dist/index.html').match(/<img[^>]*>/g)) assert.match(tag, /alt="/);
});
```
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** About: "아이디어를 실제로 동작하는 서비스로 만들고, 그 결과를 숫자로 확인하는 사람입니다." + 숫자 4개(PDF 2쪽 라벨 그대로). HTML에는 최종값을 쓰고 JS가 0부터 올린다(JS 없거나 reduced-motion이면 최종값 그대로).
- [ ] **Step 4:** ProjectGrid: 칩 전체/웹·앱/AI·데이터/개발 도구, 카드 = 번호·꼬리표·제목·한 줄·대표 이미지(없으면 그라데이션 타일 + 제목), 호버 틸트와 그라데이션 테두리 빛. 그리드 3열 → 2열(≤960px) → 1열(≤600px).
- [ ] **Step 5:** `npm test` → PASS, 스크린샷 확인.
- [ ] **Step 6:** (허락 시) 커밋 `feat: about stats and filterable project grid`

---

### Task 6: 활동(학력·수상·대회·타임라인·상세 패널)

**Files:**
- Create: `src/components/Activity.astro`
- Modify: `src/scripts/motion.ts`, `src/pages/index.astro`, `tests/site.test.mjs`

**Interfaces:**
- Consumes: `education`, `activities`, `timeline()`
- Produces: `motion.ts`의 `bindActivityPanel(root: HTMLElement): void` — `[data-activity=id]` 클릭 → `<template id="act-<id>">` 내용을 하나의 `<dialog class="act-panel">`에 채워 `showModal()`, 닫으면 누른 버튼으로 포커스 복귀.

- [ ] **Step 1: 실패하는 테스트**:

```js
test('every activity trigger has a template', () => {
  const html = read('dist/index.html');
  const ids = [...html.matchAll(/data-activity="([a-z0-9-]+)"/g)].map(m => m[1]);
  assert.ok(ids.length >= 9);
  for (const id of new Set(ids)) assert.match(html, new RegExp(`<template id="act-${id}"`));
});
test('education and new contests are on the page', () => {
  const html = read('dist/index.html');
  for (const s of ['수원대학교', '2028년 3월 졸업 예정', 'IBK 기업은행 장학생', 'SK하이닉스 AI 해커톤', '2차 예선 진출', '롯데 AX 챌린지']) assert.ok(html.includes(s), s);
});
test('activity panel is a dialog', () => assert.match(read('dist/index.html'), /<dialog[^>]*class="act-panel"/));
```
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** 구현: 학력 카드 → 수상·선정 칩 / 대회·출품 칩(결과 작은 글씨) → 2026 가로 타임라인(03–12 눈금, 점 + 이름, 같은 달 여러 개는 세로로 쌓음, ≤720px에서는 세로 타임라인). 패널: 데스크톱 오른쪽 슬라이드(폭 min(440px, 92vw)), ≤720px 아래 시트. 내용 = 제목·시기·결과·desc·role·[프로젝트 보기 → /projects/<slug>/](project 있을 때만). 바깥 클릭·Esc·닫기 버튼으로 닫힘.
- [ ] **Step 4:** `npm test` → PASS, 패널 열림 스크린샷.
- [ ] **Step 5:** (허락 시) 커밋 `feat: activity section with timeline and detail panel`

---

### Task 7: AI와 일하는 방식·연락·푸터

**Files:**
- Create: `src/components/HowIWork.astro`, `Contact.astro`
- Modify: `src/scripts/motion.ts`, `src/pages/index.astro`, `tests/site.test.mjs`

**Interfaces:**
- Produces: `motion.ts`의 `bindCopy(btn: HTMLElement): void` — `data-copy` 값을 클립보드에 넣고 버튼 글자를 2초간 "복사됨"으로.

- [ ] **Step 1: 실패하는 테스트**:

```js
test('contact has mailto, github, pdf and no phone', () => {
  const html = read('dist/index.html');
  assert.match(html, /href="mailto:tosca0318@gmail\.com"/);
  assert.match(html, /href="https:\/\/github\.com\/lys0318"/);
  assert.doesNotMatch(html, /01[016789]-?\d{3,4}-?\d{4}/);
});
test('live links open in new tab safely', () => {
  for (const tag of read('dist/index.html').match(/<a[^>]*target="_blank"[^>]*>/g)) assert.match(tag, /rel="noopener/);
});
```
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** HowIWork: PDF 18쪽(64%, 670여 개 중 431개, 원칙 4개) 문구 그대로. Contact: PDF 19쪽 마무리 문장 + 이메일(복사 버튼) + GitHub + "지금 써 볼 수 있는 것" 링크 7개 + PDF. 푸터: "© 2026 이윤성".
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** (허락 시) 커밋 `feat: how-i-work and contact sections`

---

### Task 8: 프로젝트 상세 페이지

**Files:**
- Create: `src/pages/projects/[slug].astro`
- Modify: `src/scripts/motion.ts`, `tests/site.test.mjs`

**Interfaces:**
- Consumes: `getCollection('projects')`, `render`, `StackIcon`, Task 5의 `view-transition-name: shot-<slug>`
- Produces: `motion.ts`의 `bindGallery(root: HTMLElement): void` — 썸네일 클릭 → `<dialog class="lightbox">`에 큰 이미지, ←/→로 넘김, Esc 닫기, 포커스 복귀.

- [ ] **Step 1: 실패하는 테스트**:

```js
test('14 detail pages exist with og meta', () => {
  for (const s of SLUGS) {
    const html = read(`dist/projects/${s}/index.html`);
    assert.match(html, /<meta property="og:title"/);
    assert.match(html, /<meta property="og:image" content="https?:\/\//);
  }
});
test('detail pages stand alone', () => {
  for (const s of SLUGS) {
    const html = read(`dist/projects/${s}/index.html`);
    assert.match(html, /href="\/#projects"/); assert.match(html, /class="nav"/);
  }
});
test('prev/next chain covers all projects', () => {
  for (const s of SLUGS) assert.equal(count(read(`dist/projects/${s}/index.html`), /class="pn-link"/g), 2);
});
test('private repos are labeled', () => {
  assert.match(read('dist/projects/privacy-lens/index.html'), /비공개 저장소/);
  assert.match(read('dist/projects/omokboard/index.html'), /github\.com\/lys0318\/Omokboard/);
});
```
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** 구현: 상단 작은 오로라 + 번호·꼬리표 → 제목·한 줄 → 기간·팀·역할 표 → 숫자 카드 → 대표 이미지(`view-transition-name: shot-<slug>`) + 갤러리 썸네일 → 본문(주요 기능) → 기술 아이콘 → [서비스 열기] [GitHub/비공개 저장소] → 이전/다음(순환). OG 이미지 = cover의 절대 URL(없으면 `/og-default.png`, 1200×630 그라데이션 + 이름 — `public/`에 한 장 생성).
- [ ] **Step 4:** `npm test` → PASS. Playwright로 카드 클릭 → 이미지가 커지며 넘어가는지(Chrome) 확인.
- [ ] **Step 5:** (허락 시) 커밋 `feat: project detail pages with gallery and transitions`

---

### Task 9: 디자인 점검·다듬기·브라우저 검증

**Files:**
- Modify: 점검에서 나온 컴포넌트·CSS

- [ ] **Step 1:** ui-ux-pro-max 스킬로 색 대비·글자 크기·터치 영역·UX 점검, impeccable 스킬로 전체 비평 → 고칠 목록(심각도순) 작성 후 반영.
- [ ] **Step 2:** Playwright MCP: 1440×900, 768×1024, 375×812에서 첫 페이지·상세 1개 전체 스크린샷. 375px에서 `document.documentElement.scrollWidth <= innerWidth` → true.
- [ ] **Step 3:** `emulateMedia({ reducedMotion: 'reduce' })` 후 `getAnimations().filter(a => a.playState === 'running').length` → 0.
- [ ] **Step 4:** 키보드: Tab으로 활동 칩 도달 → Enter로 패널 열림 → Esc 닫힘 → `document.activeElement`가 그 칩. 갤러리도 같은 확인.
- [ ] **Step 5:** `npm run build && npx astro preview` 후 Lighthouse(Chrome headless) 성능·접근성 ≥ 90, 첫 페이지 JS 합계 ≤ 30KB 확인.
- [ ] **Step 6:** `npm test` 전체 PASS.
- [ ] **Step 7:** (허락 시) 커밋 `polish: design review fixes and verification`
