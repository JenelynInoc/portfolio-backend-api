import type { Token } from "@/generated/prisma/client";
export declare class TokenRepository {
    createEmailVerificationToken(params: {
        userId: string;
        token: string;
        expiresAt: Date;
    }): Promise<any>;
    createRefreshToken(params: {
        userId: string;
        token: string;
        expiresAt: Date;
    }): Promise<any>;
    findActiveRefreshToken(token: string): Promise<Token | null>;
    findActiveEmailVerificationToken(token: string): Promise<Token | null>;
    findLatestEmailVerificationTokenByUser(userId: string): Promise<Token | null>;
    consumeToken(id: string): Promise<any>;
    revokeToken(id: string): Promise<any>;
}
//# sourceMappingURL=token.repository.d.ts.map