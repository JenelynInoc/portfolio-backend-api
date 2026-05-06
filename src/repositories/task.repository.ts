import { prisma } from '@/lib/prisma';
import { Prisma } from '@/generated/prisma/client';

export class TaskRepository {
  static async create(data: Prisma.TaskUncheckedCreateInput) {
    return prisma.task.create({
      data,
    });
  }

  static async findById(id: string) {
    return prisma.task.findUnique({
      where: { id },
    });
  }

  static async findByUserId(userId: string) {
    return prisma.task.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  static async update(id: string, data: Prisma.TaskUpdateInput) {
    return prisma.task.update({
      where: { id },
      data,
    });
  }

  static async delete(id: string) {
    return prisma.task.delete({
      where: { id },
    });
  }
}

