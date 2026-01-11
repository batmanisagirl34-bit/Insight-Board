import { z } from 'zod';
import { insertKpiSchema, insertAnalyticsSchema, kpis, analytics } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  kpis: {
    list: {
      method: 'GET' as const,
      path: '/api/kpis',
      responses: {
        200: z.array(z.custom<typeof kpis.$inferSelect>()),
      },
    },
    getAnalytics: {
      method: 'GET' as const,
      path: '/api/kpis/:id/analytics',
      responses: {
        200: z.array(z.custom<typeof analytics.$inferSelect>()),
        404: errorSchemas.notFound,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
