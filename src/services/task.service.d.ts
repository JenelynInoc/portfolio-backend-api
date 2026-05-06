export declare class TaskService {
    static createTask(userId: string, data: {
        title: string;
        description?: string;
        status?: string;
    }): Promise<any>;
    static getTasks(userId: string): Promise<any>;
    static getTaskById(taskId: string, userId: string): Promise<any>;
    static updateTask(taskId: string, userId: string, data: any): Promise<any>;
    static deleteTask(taskId: string, userId: string): Promise<null>;
}
//# sourceMappingURL=task.service.d.ts.map