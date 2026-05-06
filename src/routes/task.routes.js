import { Router } from 'express';
import * as taskController from '@/controllers/task.controller';
import { AuthMiddleware } from '@/middlewares/auth-middleware';
import { validateSchema } from '@/middlewares/validate-schema';
import { createTaskSchema, updateTaskSchema, getTaskParamsSchema } from '@/schema/task.schema';
const router = Router();
const authMiddleware = new AuthMiddleware();
// All task routes require authentication
router.use(authMiddleware.execute);
router.post('/', validateSchema(createTaskSchema), taskController.createTask);
router.get('/', taskController.getTasks);
router.get('/:id', validateSchema(getTaskParamsSchema), taskController.getTask);
router.patch('/:id', validateSchema(updateTaskSchema), taskController.updateTask);
router.delete('/:id', validateSchema(getTaskParamsSchema), taskController.deleteTask);
export default router;
//# sourceMappingURL=task.routes.js.map