import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { iconFor } from './lib/stack';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      title: z.string(),
      summary: z.string(),
      tag: z.string(),
      category: z.enum(['web', 'ai', 'tool']),
      period: z.string(),
      team: z.string(),
      role: z.array(z.string()),
      stats: z.array(z.object({ value: z.string(), label: z.string() })).max(4),
      // 모르는 기술 이름이면 iconFor가 throw → 빌드 실패 (아이콘이 조용히 빠지지 않게)
      stack: z.array(z.string()).superRefine((names) => names.forEach((n) => iconFor(n))),
      live: z.array(z.object({ label: z.string(), href: z.string().url() })).optional(),
      // 저장소가 여럿이면(프론트·백엔드) 이름을 붙인 목록으로 쓴다
      repo: z.union([z.string().url(), z.array(z.object({ label: z.string(), href: z.string().url() }))]).nullable(),
      cover: image().optional(),
      gallery: z.array(image()).default([]),
    }),
});

export const collections = { projects };
