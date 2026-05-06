import { Request, Response } from "express";
export declare class AuthController {
    private setAuthCookies;
    signup: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    verifyEmail: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    login: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    refresh: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    logout: (req: Request, res: Response) => Response<any, Record<string, any>>;
    resendEmailVerification: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
}
//# sourceMappingURL=auth.controller.d.ts.map