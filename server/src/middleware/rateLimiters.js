import rateLimit from 'express-rate-limit';

const jsonRateLimit = (message, max) =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      message
    }
  });

export const authLimiter = jsonRateLimit('Demasiados intentos de acceso. Intenta nuevamente en unos minutos.', 8);
export const registerLimiter = jsonRateLimit('Demasiados registros desde esta IP. Intenta mas tarde.', 5);
export const recoveryLimiter = jsonRateLimit('Demasiadas solicitudes de recuperacion. Intenta mas tarde.', 4);
