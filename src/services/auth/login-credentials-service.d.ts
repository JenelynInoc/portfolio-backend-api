export declare function LoginCredentialsService(email: string, password: string): Promise<{
    code: number;
    status: string;
    message: string;
    data?: never;
} | {
    code: number;
    status: string;
    message: string;
    data: {
        tokens: {
            accessToken: any;
            refreshToken: any;
            expiresIn: any;
            refreshExpiresIn: any;
        };
        user: {
            id: any;
            email: any;
            name: any;
            role: any;
        };
    };
}>;
//# sourceMappingURL=login-credentials-service.d.ts.map