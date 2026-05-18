import { productService } from '../services/product.service.js';
import { sendSuccess } from '../utils/responses.js';

export const productController = {
  async list(req, res, next) {
    try {
      const products = await productService.list(req.query);
      sendSuccess(res, { data: { products } });
    } catch (error) {
      next(error);
    }
  },

  async filters(_req, res, next) {
    try {
      const filters = await productService.filters();
      sendSuccess(res, { data: filters });
    } catch (error) {
      next(error);
    }
  },

  async get(req, res, next) {
    try {
      const product = await productService.getById(req.params.id);
      sendSuccess(res, { data: { product } });
    } catch (error) {
      next(error);
    }
  },

  async create(req, res, next) {
    try {
      const product = await productService.create(req.body);
      sendSuccess(res, { status: 201, message: 'Producto creado correctamente.', data: { product } });
    } catch (error) {
      next(error);
    }
  },

  async update(req, res, next) {
    try {
      const product = await productService.update(req.params.id, req.body);
      sendSuccess(res, { message: 'Producto actualizado correctamente.', data: { product } });
    } catch (error) {
      next(error);
    }
  },

  async remove(req, res, next) {
    try {
      await productService.remove(req.params.id);
      sendSuccess(res, { message: 'Producto eliminado correctamente.' });
    } catch (error) {
      next(error);
    }
  }
};
