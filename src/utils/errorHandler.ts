import { Response } from 'express';
import { ZodError, ZodIssue } from 'zod';

export const handleError = (res: Response, error: unknown, message = 'Server Error') => {
  if (error instanceof ZodError) {
    return res.status(400).json({
      success: false,
      message: 'Validation Error',
      errors: error.issues.map((issue: ZodIssue) => ({
        path: issue.path.join('.'),   // Fixed: use .issues + join
        message: issue.message
      }))
    });
  }

  if (error instanceof Error) {
    return res.status(500).json({
      success: false,
      message,
      error: error.message
    });
  }

  res.status(500).json({ success: false, message });
};