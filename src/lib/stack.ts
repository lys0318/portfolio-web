import {
  siTypescript, siReact, siNextdotjs, siPython, siFastapi, siSupabase, siExpo, siDocker, siGithubactions,
  siCloudflare, siClaude, siClaudecode, siGooglegemini, siModelcontextprotocol,
  siUltralytics, siPandas, siScikitlearn,
} from 'simple-icons';

type SimpleIcon = { title: string; hex: string; path: string };
// path가 빈 문자열이면 로고 없는 글자 타일(wordmark)
export type StackIcon = { title: string; path: string; color: string };

const ICONS: Record<string, SimpleIcon> = {
  TypeScript: siTypescript, React: siReact, 'Next.js': siNextdotjs, Python: siPython, FastAPI: siFastapi,
  Supabase: siSupabase, Expo: siExpo, Docker: siDocker, 'GitHub Actions': siGithubactions, Cloudflare: siCloudflare,
  Claude: siClaude, 'Claude Code': siClaudecode, Gemini: siGooglegemini, MCP: siModelcontextprotocol,
  YOLO: siUltralytics, pandas: siPandas, 'scikit-learn': siScikitlearn,
};

// 어두운 배경에서 브랜드 원색이 묻히는 경우만 손본다
const COLOR_OVERRIDE: Record<string, string> = { Python: '#4B8BBE', FastAPI: '#05A98F' };

// simple-icons에서 로고가 삭제된 브랜드(상표권 요청) — 로고 대신 브랜드 색 글자로 보여 준다
const WORDMARK: Record<string, string> = { AWS: '#FF9900', Codex: '#FFFFFF' };

// 아이콘 없이 글자 칩으로 보여 주는, 알려진 기술 이름
const TEXT_ONLY = new Set([
  'PaddleOCR', 'React Native', 'Canvas', 'SVG', 'D1', 'Durable Objects', 'Workers', 'Lightsail', 'EC2', 'Fargate',
  'AWS Batch', 'Edge Functions', 'Gemini API', 'Claude API', 'Vanilla JS', 'Leaflet', 'Chart.js',
  'S3', 'YuNet', 'Colab', 'Sentry', 'GA4', 'SQLAlchemy', 'MySQL', 'JWT', 'Tesseract.js', 'Tailwind CSS', 'Vercel',
  'Netlify', 'KIS Open API', 'DART API', 'Telegram', '공공데이터포털', '카카오 로컬 API', 'uv', 'pytest',
  '서울 실시간 도시데이터',
]);

export const TECH_LANE = [
  'TypeScript', 'React', 'Next.js', 'Python', 'FastAPI', 'Supabase', 'Expo', 'Docker', 'GitHub Actions',
  'Cloudflare', 'AWS', 'Claude', 'Gemini', 'Codex', 'MCP', 'YOLO', 'pandas', 'scikit-learn',
];

function luminance(hex: string): number {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function iconFor(name: string): StackIcon | null {
  const icon = ICONS[name];
  if (icon) {
    const color = COLOR_OVERRIDE[name] ?? (luminance(icon.hex) < 0.1 ? '#FFFFFF' : `#${icon.hex.toUpperCase()}`);
    return { title: name, path: icon.path, color };
  }
  if (WORDMARK[name]) return { title: name, path: '', color: WORDMARK[name] };
  if (TEXT_ONLY.has(name)) return null;
  throw new Error('Unknown stack: ' + name);
}
