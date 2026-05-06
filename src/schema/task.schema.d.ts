import { z } from 'zod';
export declare const createTaskSchema: z.ZodObject<{
    body: z.ZodObject<{
        title: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        status: z.ZodOptional<z.ZodEnum<{
            PENDING: "PENDING";
            IN_PROGRESS: "IN_PROGRESS";
            COMPLETED: "COMPLETED";
        }>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const updateTaskSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
    }, z.core.$strip>;
    body: z.ZodObject<{
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        status: z.ZodOptional<z.ZodEnum<{
            PENDING: "PENDING";
            IN_PROGRESS: "IN_PROGRESS";
            COMPLETED: "COMPLETED";
        }>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const getTaskParamsSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
//# sourceMappingURL=task.schema.d.ts.map