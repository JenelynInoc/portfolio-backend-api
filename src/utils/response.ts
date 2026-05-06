import { Response } from 'express';

export class AppError extends Error {
  public status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export const successResponse = (res: Response, statusCode: number, message: string, data?: any) => {
  return res.status(statusCode).json({
    status: 'success',
    message,
    ...(data && { data }),
  });
};

