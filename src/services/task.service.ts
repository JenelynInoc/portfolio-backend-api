import { TaskRepository } from '@/repositories/task.repository';
import { AppError } from '@/utils/response';

export class TaskService {
  static async createTask(userId: string, data: { title: string; description?: string; status?: string }) {
    const task = await TaskRepository.create({
      ...data,
      userId,
    });
    return task;
  }

  static async getTasks(userId: string) {
    return await TaskRepository.findByUserId(userId);
  }

  static async getTaskById(taskId: string, userId: string) {
    const task = await TaskRepository.findById(taskId);
    if (!task) {
      throw new AppError('Task not found', 404);
    }
    if (task.userId !== userId) {
      throw new AppError('Unauthorized access to this task', 403);
    }
    return task;
  }

  static async updateTask(taskId: string, userId: string, data: any) {
    const task = await this.getTaskById(taskId, userId); // Validates existence and ownership
    return await TaskRepository.update(task.id, data);
  }

  static async deleteTask(taskId: string, userId: string) {
    const task = await this.getTaskById(taskId, userId); // Validates existence and ownership
    await TaskRepository.delete(task.id);
    return null;
  }
}
