import { Request, Response, NextFunction } from "express";

export const responseMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  // Add custom response methods
  res.success = (data: any, message: string = "Success", statusCode: number = 200) => {
    res.status(statusCode).json({
      success: true,
      message,
      data
    });
  };

  res.error = (message: string = "Error", statusCode: number = 500, errors?: any) => {
    res.status(statusCode).json({
      success: false,
      message,
      ...(errors && { errors })
    });
  };

  next();
};

// Extend Express Response interface
declare global {
  namespace Express {
    interface Response {
      success(data?: any, message?: string, statusCode?: number): void;
      error(message?: string, statusCode?: number, errors?: any): void;
    }
  }
}