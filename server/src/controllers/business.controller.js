import { businessService } from '../services/business.service.js';
import { dashboardService } from '../services/dashboard.service.js';
import { userService } from '../services/user.service.js';
import { sendSuccess } from '../utils/responses.js';

export const businessController = {
  async branches(_req, res, next) {
    try {
      sendSuccess(res, { data: { branches: await businessService.listBranches() } });
    } catch (error) {
      next(error);
    }
  },

  async favorites(req, res, next) {
    try {
      sendSuccess(res, { data: { favorites: await businessService.listFavorites(req.user.id) } });
    } catch (error) {
      next(error);
    }
  },

  async addFavorite(req, res, next) {
    try {
      const favorite = await businessService.addFavorite(req.user.id, req.params.productId);
      sendSuccess(res, { status: 201, message: 'Producto agregado a favoritos.', data: { favorite } });
    } catch (error) {
      next(error);
    }
  },

  async removeFavorite(req, res, next) {
    try {
      await businessService.removeFavorite(req.user.id, req.params.productId);
      sendSuccess(res, { message: 'Producto eliminado de favoritos.' });
    } catch (error) {
      next(error);
    }
  },

  async createQuote(req, res, next) {
    try {
      const data = await businessService.createQuote(req.user.id, req.body);
      sendSuccess(res, { status: 201, message: 'Cotizacion creada correctamente.', data });
    } catch (error) {
      next(error);
    }
  },

  async listQuotes(_req, res, next) {
    try {
      sendSuccess(res, { data: { quotes: await businessService.listQuotes() } });
    } catch (error) {
      next(error);
    }
  },

  async createOrder(req, res, next) {
    try {
      const order = await businessService.createOrder(req.body, req.user.id);
      sendSuccess(res, { status: 201, message: 'Pedido registrado correctamente.', data: { order } });
    } catch (error) {
      next(error);
    }
  },

  async listOrders(req, res, next) {
    try {
      sendSuccess(res, { data: { orders: await businessService.listOrders(req.user) } });
    } catch (error) {
      next(error);
    }
  },

  async updateOrderStatus(req, res, next) {
    try {
      const order = await businessService.updateOrderStatus(req.params.id, req.body.status);
      sendSuccess(res, { message: 'Estado del pedido actualizado.', data: { order } });
    } catch (error) {
      next(error);
    }
  },

  async createSale(req, res, next) {
    try {
      const sale = await businessService.createSale(req.body, req.user);
      sendSuccess(res, { status: 201, message: 'Venta registrada correctamente.', data: { sale } });
    } catch (error) {
      next(error);
    }
  },

  async listSales(req, res, next) {
    try {
      sendSuccess(res, { data: { sales: await businessService.listSales(req.user) } });
    } catch (error) {
      next(error);
    }
  },

  async adminDashboard(_req, res, next) {
    try {
      sendSuccess(res, { data: await dashboardService.admin() });
    } catch (error) {
      next(error);
    }
  },

  async salesDashboard(req, res, next) {
    try {
      sendSuccess(res, { data: await dashboardService.sales(req.user) });
    } catch (error) {
      next(error);
    }
  },

  async users(_req, res, next) {
    try {
      sendSuccess(res, { data: { users: await userService.list() } });
    } catch (error) {
      next(error);
    }
  },

  async updateUser(req, res, next) {
    try {
      const user = await userService.update(req.params.id, req.body);
      sendSuccess(res, { message: 'Usuario actualizado correctamente.', data: { user } });
    } catch (error) {
      next(error);
    }
  }
};
