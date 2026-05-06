import { NextFunction, Request, Response } from "express";
import { Role } from "@/generated/prisma/enums";
/**
 * Middleware to check if the authenticated user has one of the required roles.
 * @param roles Array of allowed roles
 */
export declare const permittedRole: (roles: Role[]) => (req: Request, res: Response, next: NextFunction) => void | Response<any, Record<string, any>>;
//# sourceMappingURL=rbac-middleware.d.ts.map