import { NextFunction, Request, Response } from "express";
export declare class AuthMiddleware {
    execute: (req: Request, res: Response, next: NextFunction) => Promise<void | Response<any, Record<string, any>>>;
    private extractBearerToken;
}
//# sourceMappingURL=auth-middleware.d.ts.map