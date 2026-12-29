import z from 'zod';

export const addProblemSchema = z.object({
  title: z
    .string()
    .min(3, { message: 'Title must be at least 10 characters long' })
    .max(80, { message: 'Title must be at most 80 characters long' })
    .trim(),
  description: z
    .string()
    .min(3, { message: 'Description must be at least 20 characters long' })
    .max(1000, { message: 'Description must be at most 1000 characters long' })
    .trim(),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  requirements: z.array(z.string()).optional(),
  questions: z.array(z.string()).optional(),
  solutionArticleLink: z.string().optional(),
  explainationVideoLink: z.string().optional(),
});

export const querySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(6),
  difficulty: z.enum(['easy', 'medium', 'hard']).optional(),
  search: z.string().trim().optional(),
});

export type AddProblemSchema = z.infer<typeof addProblemSchema>;
export type QuerySchema = z.infer<typeof querySchema>;
