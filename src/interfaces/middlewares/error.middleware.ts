import { Request, Response, NextFunction } from "express";

export const errorMiddleware = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error("Error:", error);

  // Default error response
  let statusCode = 500;
  let message = "Internal server error";

  // Handle specific error types
  if (error.message.includes("Invalid credentials")) {
    statusCode = 401;
    message = "Invalid credentials";
  } else if (error.message.includes("User already exists")) {
    statusCode = 409;
    message = "User already exists with this email";
  } else if (error.message.includes("User not found")) {
    statusCode = 404;
    message = "User not found";
  } else if (error.message.includes("Account is deactivated")) {
    statusCode = 403;
    message = "Account is deactivated";
  } else if (error.message.includes("Database error")) {
    statusCode = 500;
    message = "Database error occurred";
  } else if (error.message.includes("Validation failed")) {
    statusCode = 400;
    message = error.message;
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === "development" && { stack: error.stack })
  });
};