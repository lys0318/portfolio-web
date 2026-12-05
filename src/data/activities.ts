export const education = {
  school: '수원대학교',
  major: '컴퓨터SW · 클라우드융복합전공 (복수전공)',
  detail: '2022 입학 · 3학년 재학 · 2028년 3월 졸업 예정',
};

export type Activity = {
  id: string;
  kind: 'award' | 'contest' | 'project';
  title: string;
  months?: [number, number?];
  result?: string;
  desc?: string;
  role?: string;
  project?: string;
};

export const activities: Activity[] = [
  // 수상·선정
  { id: 'ibk', kind: 'award', title: 'IBK 기업은행 장학생 선정', result: '2026 하반기' },
  { id: 'univ-hackathon', kind: 'award', title: '수원대학교 교내 해커톤', result: '우수상', months: [5], role: '프론트엔드',
    desc: '졸업요건 기반 시간표 추천 서비스 「수원대 스마트 시간표」', project: 'timetable' },
  { id: 'ilsang', kind: 'award', title: '제1회 일상 뒤집기 공모전', result: '장려상', months: [8],
    desc: '팀플 기여도를 자동 정산하는 앱 「무임승차 내려!」', project: 'nofreeride' },

  // 대회·출품
  { id: 'hwaseong-challenge', kind: 'contest', title: '2026 AI화성챌린지', months: [7, 8], role: '백엔드 담당 · 프론트엔드 개발 참여',
    desc: '버스 수요·공급 미스매칭 대시보드 (팀 오미자, 4인)', project: 'hwaseong' },
  { id: 'kit-vibe', kind: 'contest', title: 'KIT 바이브 코딩 공모전', result: '출품', months: [4],
    desc: 'Claude 기반 학습관리시스템 「LearnAI」', project: 'learnai' },
  { id: 'bankis-league', kind: 'contest', title: 'BanKIS AI리그', months: [10],
    desc: 'Claude 기반 모의투자 자동매매 봇 운영', project: 'bankis-bot' },
  { id: 'sk-hynix', kind: 'contest', title: 'SK하이닉스 AI 해커톤 2026', result: '2차 예선 진출', months: [10, 11] },
  { id: 'lotte-ax', kind: 'contest', title: '롯데 AX 챌린지 2026', result: '참가', months: [11] },
  { id: 'be-my-agent', kind: 'contest', title: '2026 Be My Agent 공모전', result: '출품 준비 중', months: [12],
    desc: '분실물 추적 MCP 서버', project: 'lost-item-mcp' },

  // 타임라인용 프로젝트 기록
  { id: 'p-omokboard', kind: 'project', title: '오목보드', months: [3], desc: '보드게임 14종 웹사이트 공개, 지금도 운영 중', project: 'omokboard' },
  { id: 'p-how-weather-u', kind: 'project', title: '하우웨더유', months: [4], desc: '날씨 × Claude 메시지 앱, Google Play 출시', project: 'how-weather-u' },
  { id: 'p-testier', kind: 'project', title: 'Testier', months: [6], desc: '반응·인지 테스트 18종 사이트', project: 'testier' },
  { id: 'p-hansan', kind: 'project', title: '한산', months: [7, 8], desc: '서울 121곳 실시간 혼잡도 추천', project: 'hansan' },
  { id: 'p-stock-lab', kind: 'project', title: '주식 전략 연구실', months: [9], desc: '백테스트·예측 도구와 AWS 병렬 실험', project: 'stock-lab' },
  { id: 'p-privacy-lens', kind: 'project', title: 'Privacy Lens', months: [10], role: 'YOLO 학습 총괄 · 검수 · 화면 · GPU 가속 제안',
    desc: '사진 속 개인정보 탐지·가림 (5인 팀)', project: 'privacy-lens' },
  { id: 'p-classmate', kind: 'project', title: 'classmate', months: [11], desc: 'Claude Code · Codex 학습 플러그인 배포', project: 'classmate' },
  { id: 'p-skill-lab', kind: 'project', title: 'skill-lab', months: [11], desc: '스킬 선택 평가와 사용 현황 대시보드', project: 'skill-lab' },
];

/** 달이 있는 기록만, 시작 달 순서로 (같은 달은 배열 순서 유지) */
export function timeline(): Activity[] {
  return activities.filter((a) => a.months).sort((a, b) => a.months![0] - b.months![0]);
}
