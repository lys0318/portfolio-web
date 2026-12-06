---
order: 3
title: Privacy Lens
summary: 사진을 올리기 전, 배경 속 택배 송장·신분증·처방전·모니터 화면을 찾아 판정 근거와 함께 보여 주고 물건째 가린 사본을 만듭니다.
tag: 팀 5인
category: ai
period: "2026.10"
team: 수원대 시스템보안프로젝트 · 5인 팀
role: [YOLO 학습 · 모델 관리 총괄, 테스트 · 검수, 프론트엔드 참여, GPU 가속 제안 · 적용]
stats:
  - { value: "1.3~2.3초", label: "GPU 환경 사진 한 장 분석 (CPU에선 OCR만 약 7초)" }
  - { value: "4종", label: "찾아 가리는 개인정보 물건" }
stack: [Python, FastAPI, PaddleOCR, YOLO, YuNet, Colab]
live:
  - { label: privacy-lens.2jang.dev, href: "https://privacy-lens.2jang.dev" }
repo: https://github.com/2026-usw-project/privacy-lens
cover: ../../assets/shots/pl_review.jpg
gallery: [../../assets/shots/pl_review.jpg, ../../assets/shots/pl_compare.jpg, ../../assets/shots/pl_home.jpg]
---

화면 속 사진과 정보는 모두 가상 샘플입니다.

## 내가 맡은 일

- **YOLO 학습 총괄** — Google Colab 학습 환경을 구성하고, 명찰·화면·작은 문서·책장 속 카드처럼 찾기 어려운 장면을 만드는 한국형 합성 데이터 생성기로 데이터셋을 만들어 학습시키고 모델을 관리했습니다.
- **테스트와 검수** — 박스 자동 점검과 검수 시트, AI 허브 실사 데이터로 서비스를 재는 평가, 문서 검출 전후 비교를 만들었습니다.
- **속도 개선 제안** — CPU로만 돌던 서비스에서 가장 오래 걸리던 OCR을 GPU로 돌리자고 제안해 적용했습니다. CPU에서 OCR만 약 7초였던 처리가 GPU 설치 환경에서 사진 한 장 분석 1.3~2.3초가 됐습니다.
- **화면** — 뒤에서 일렁이는 그라데이션 배경과 업로드 칸 뒤를 훑는 돋보기(렌즈) 애니메이션, 사진 확대·이동을 만들었습니다.
