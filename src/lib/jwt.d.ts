import { SignOptions } from "jsonwebtoken";
export type JwtPayload = {
    sub: string;
    role: string;
    type: "access" | "refresh";
};
export declare enum TokenExpiry {
    ACCESS_TOKEN_EXPIRES = "15m",
    REFRESH_TOKEN_EXPIRES = "7d"
}
export declare function signAccessToken(userId: string, role: string, duration: SignOptions["expiresIn"]): never;
export declare function signRefreshToken(userId: string, role: string, duration: SignOptions["expiresIn"]): never;
export declare function verifyAccessToken(token: string): JwtPayload | null;
export declare function verifyRefreshToken(token: string): JwtPayload | null;
export declare function toMilliseconds(duration?: string | number): number | undefined;
//# sourceMappingURL=jwt.d.ts.map