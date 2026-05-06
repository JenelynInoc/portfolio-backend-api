import { Request, Response, NextFunction } from 'express';
import { TaskService } from '@/services/task.service';
import { successResponse } from '@/utils/response';
export const createTask = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const task = await TaskService.createTask(userId, req.body);
        return successResponse(res, 201, 'Task created successfully', { task });
    }
    catch (error) {
        next(error);
    }
};
export const getTasks = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const tasks = await TaskService.getTasks(userId);
        return successResponse(res, 200, 'Tasks retrieved successfully', { tasks });
    }
    catch (error) {
        next(error);
    }
};
export const getTask = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const task = await TaskService.getTaskById(req.params.id, userId);
        return successResponse(res, 200, 'Task retrieved successfully', { task });
    }
    catch (error) {
        next(error);
    }
};
export const updateTask = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const task = await TaskService.updateTask(req.params.id, userId, req.body);
        return successResponse(res, 200, 'Task updated successfully', { task });
    }
    catch (error) {
        next(error);
    }
};
export const deleteTask = async (req, res, next) => {
    try {
        const userId = req.user.id;
        await TaskService.deleteTask(req.params.id, userId);
        return successResponse(res, 200, 'Task deleted successfully');
    }
    catch (error) {
        next(error);
    }
};
//# sourceMappingURL=task.controller.js.map