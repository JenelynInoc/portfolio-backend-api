import { z } from 'zod';
export const createTaskSchema = z.object({
    body: z.object({
        title: z.string({
            required_error: 'Title is required',
        }).min(3, 'Title must be at least 3 characters'),
        description: z.string().optional(),
        status: z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED']).optional(),
    }),
});
export const updateTaskSchema = z.object({
    params: z.object({
        id: z.string().uuid('Invalid task ID'),
    }),
    body: z.object({
        title: z.string().min(3).optional(),
        description: z.string().optional(),
        status: z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED']).optional(),
    }).refine(data => Object.keys(data).length > 0, {
        message: 'At least one field must be provided for update',
    }),
});
export const getTaskParamsSchema = z.object({
    params: z.object({
        id: z.string().uuid('Invalid task ID'),
    }),
});
//# sourceMappingURL=task.schema.js.map