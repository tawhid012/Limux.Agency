import { z } from 'zod';
import { 
  insertInquirySchema, 
  insertProjectSchema, 
  insertTestimonialSchema, 
  insertSubscriberSchema,
  inquiries, 
  projects, 
  testimonials,
  subscribers,
  type InquiryInput,
  type ProjectInput,
  type ReachOutInput
} from './schema';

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
  inquiries: {
    list: {
      method: 'GET' as const,
      path: '/api/inquiries',
      responses: {
        200: z.array(z.custom<typeof inquiries.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/inquiries',
      input: insertInquirySchema,
      responses: {
        201: z.custom<typeof inquiries.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
  projects: {
    list: {
      method: 'GET' as const,
      path: '/api/projects',
      responses: {
        200: z.array(z.custom<typeof projects.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/projects',
      input: insertProjectSchema,
      responses: {
        201: z.custom<typeof projects.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
  testimonials: {
    list: {
      method: 'GET' as const,
      path: '/api/testimonials',
      responses: {
        200: z.array(z.custom<typeof testimonials.$inferSelect>()),
      },
    },
  },
  subscribers: {
    list: {
      method: 'GET' as const,
      path: '/api/subscribers',
      responses: {
        200: z.array(z.custom<typeof subscribers.$inferSelect>()),
      },
    },
    subscribe: {
      method: 'POST' as const,
      path: '/api/subscribers',
      input: insertSubscriberSchema,
      responses: {
        201: z.custom<typeof subscribers.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    reachOut: {
      method: 'POST' as const,
      path: '/api/subscribers/reach-out',
      input: z.object({
        subject: z.string(),
        content: z.string(),
      }),
      responses: {
        200: z.object({ success: z.boolean(), message: z.string() }),
        400: errorSchemas.validation,
      },
    }
  }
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

// Re-export types from schema to fix frontend imports
export type { InquiryInput, ProjectInput, ReachOutInput };
