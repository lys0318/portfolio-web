# 이윤성 — 개발자 포트폴리오 웹사이트

채용 담당자가 지원서의 링크로 들어와 보는 포트폴리오 사이트입니다. 프로젝트 14개, 활동·수상 기록, AI와 일하는 방식을 한 페이지에 담고, 프로젝트마다 상세 페이지가 있습니다.

- **Astro 정적 사이트** — 첫 페이지 JS 약 3.5KB, 나머지는 HTML·CSS
- 움직이는 그라데이션 배경, 흐르는 프로젝트 카드·기술 아이콘, 분류 버튼, 활동 상세 패널, 이미지 크게 보기
- 카드 → 상세 페이지 화면 전환(View Transitions), '움직임 줄이기' 설정이면 모든 움직임 정지

## 실행

```sh
npm install
npm run dev      # http://localhost:4321
npm test         # 빌드 후 dist/ 검사 (node:test)
npm run build    # dist/ 생성
```

## 내용 고치기

| 바꿀 것 | 파일 |
| --- | --- |
| 프로젝트 | `src/content/projects/<slug>.md` (기술 이름 오타는 빌드 실패로 잡힘) |
| 학력·수상·대회·타임라인 | `src/data/activities.ts` |
| 기술 아이콘 | `src/lib/stack.ts` |
| PDF | `public/portfolio.pdf` |

### 글자를 새로 썼다면: 폰트 다시 만들기

사이트에 쓰인 글자만 담은 Pretendard 한 장(`public/fonts/pretendard-subset.woff2`)을 씁니다. 새 글자가 생기면 `npm test`가 실패하며 알려 주니, 아래 명령으로 다시 만드세요(Python과 `pip install fonttools brotli` 필요).

```sh
npm run font
```

## 배포

https://portfolio-web-8ut.pages.dev (Cloudflare Pages). 주소가 바뀌면 `astro.config.mjs`의 `site`도 바꿔야 링크 미리보기 이미지와 검색엔진 정본 주소가 맞게 나옵니다.
