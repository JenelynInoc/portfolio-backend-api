export declare class UserRepository {
    findById(id: string): Promise<any>;
    findByEmail(email: string): Promise<any>;
    create(data: {
        name?: string | null;
        email?: string | null;
        password?: string | null;
        emailVerified?: Date | null;
    }): Promise<any>;
    markEmailVerified(userId: string): Promise<any>;
}
//# sourceMappingURL=user.repository.d.ts.map