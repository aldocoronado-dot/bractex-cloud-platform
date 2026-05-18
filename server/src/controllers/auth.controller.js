import { authService } from '../services/auth.service.js';
import { sendSuccess } from '../utils/responses.js';

export const authController = {
  async login(req, res, next) {
    try {
      const data = await authService.login(req.body);
      sendSuccess(res, { message: 'Inicio de sesion exitoso.', data });
    } catch (error) {
      next(error);
    }
  },

  async register(req, res, next) {
    try {
      const user = await authService.registerClient(req.body);
      sendSuccess(res, { status: 201, message: 'Cuenta cliente creada correctamente.', data: { user } });
    } catch (error) {
      next(error);
    }
  },

  async recover(req, res, next) {
    try {
      const data = await authService.requestPasswordRecovery(req.body);
      sendSuccess(res, { message: data.message, data });
    } catch (error) {
      next(error);
    }
  },

  async reset(req, res, next) {
    try {
      await authService.resetPassword(req.body);
      sendSuccess(res, { message: 'Contrasena actualizada correctamente.' });
    } catch (error) {
      next(error);
    }
  },

  async me(req, res) {
    sendSuccess(res, { data: { user: authService.me(req.user) } });
  }
};
