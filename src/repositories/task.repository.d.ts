import { Prisma } from '@prisma/client';
export declare class TaskRepository {
    static create(data: Prisma.TaskUncheckedCreateInput): Promise<any>;
    static findById(id: string): Promise<any>;
    static findByUserId(userId: string): Promise<any>;
    static update(id: string, data: Prisma.TaskUpdateInput): Promise<any>;
    static delete(id: string): Promise<any>;
}
//# sourceMappingURL=task.repository.d.ts.map