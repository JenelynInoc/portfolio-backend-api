import { prisma } from '@/lib/prisma';
import { Prisma } from '@prisma/client';
export class TaskRepository {
    static async create(data) {
        return prisma.task.create({
            data,
        });
    }
    static async findById(id) {
        return prisma.task.findUnique({
            where: { id },
        });
    }
    static async findByUserId(userId) {
        return prisma.task.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
    }
    static async update(id, data) {
        return prisma.task.update({
            where: { id },
            data,
        });
    }
    static async delete(id) {
        return prisma.task.delete({
            where: { id },
        });
    }
}
//# sourceMappingURL=task.repository.js.map