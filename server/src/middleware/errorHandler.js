import { ZodError } from 'zod';
import { ApiError } from '../utils/ApiError.js';

export const notFoundHandler = (req, _res, next) => {
  next(new ApiError(404, `Ruta no encontrada: ${req.method} ${req.originalUrl}`));
};

export const errorHandler = (err, _req, res, _next) => {
  if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      message: 'Datos invalidos.',
      errors: err.errors.map((issue) => ({
        path: issue.path.join('.'),
        message: issue.message
      }))
    });
  }

  const status = err.statusCode || 500;
  const payload = {
    success: false,
    message: status === 500 ? 'Error interno del servidor.' : err.message
  };

  if (err.details) {
    payload.details = err.details;
  }

  if (process.env.NODE_ENV !== 'production' && status === 500) {
    payload.stack = err.stack;
  }

  return res.status(status).json(payload);
};
