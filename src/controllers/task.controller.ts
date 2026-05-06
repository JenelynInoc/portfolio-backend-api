import { Request, Response, NextFunction } from 'express';
import { TaskService } from '@/services/task.service';
import { successResponse } from '@/utils/response';

export const createTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.sub;
    const task = await TaskService.createTask(userId, req.body);
    return successResponse(res, 201, 'Task created successfully', { task });
  } catch (error) {
    next(error);
  }
};

export const getTasks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.sub;
    const tasks = await TaskService.getTasks(userId);
    return successResponse(res, 200, 'Tasks retrieved successfully', { tasks });
  } catch (error) {
    next(error);
  }
};

export const getTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.sub;
    const task = await TaskService.getTaskById(req.params.id as string, userId);
    return successResponse(res, 200, 'Task retrieved successfully', { task });
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.sub;
    const task = await TaskService.updateTask(req.params.id as string, userId, req.body);
    return successResponse(res, 200, 'Task updated successfully', { task });
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.sub;
    await TaskService.deleteTask(req.params.id as string, userId);
    return successResponse(res, 200, 'Task deleted successfully');
  } catch (error) {
    next(error);
  }
};

