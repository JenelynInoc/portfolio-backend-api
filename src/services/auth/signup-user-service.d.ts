export declare function SignupUserService(name: string, email: string, password: string): Promise<{
    code: number;
    status: string;
    message: string;
    data?: never;
} | {
    code: number;
    status: string;
    message: string;
    data: {
        user: any;
    };
}>;
//# sourceMappingURL=signup-user-service.d.ts.map