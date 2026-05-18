import { Router } from 'express';
import { productController } from '../controllers/product.controller.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { productCreateSchema, productIdSchema, productQuerySchema, productUpdateSchema } from '../validators/product.schemas.js';

export const productRoutes = Router();

productRoutes.get('/', validate(productQuerySchema), productController.list);
productRoutes.get('/filters', productController.filters);
productRoutes.get('/:id', validate(productIdSchema), productController.get);
productRoutes.post('/', authenticate, authorize('ADMIN'), validate(productCreateSchema), productController.create);
productRoutes.put('/:id', authenticate, authorize('ADMIN'), validate(productUpdateSchema), productController.update);
productRoutes.delete('/:id', authenticate, authorize('ADMIN'), validate(productIdSchema), productController.remove);
