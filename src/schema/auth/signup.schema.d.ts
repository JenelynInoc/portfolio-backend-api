import { z } from "zod";
export declare const signupSchema: z.ZodObject<{
    body: z.ZodObject<{
        name: z.ZodString;
        email: z.ZodString;
        password: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export type SignupInput = z.infer<typeof signupSchema>["body"];
//# sourceMappingURL=signup.schema.d.ts.map