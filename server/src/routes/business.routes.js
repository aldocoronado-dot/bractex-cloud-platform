import { Router } from 'express';
import { businessController } from '../controllers/business.controller.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { favoriteSchema, orderCreateSchema, orderStatusSchema, quoteCreateSchema, saleCreateSchema, userUpdateSchema } from '../validators/business.schemas.js';

export const businessRoutes = Router();

businessRoutes.get('/branches', businessController.branches);

businessRoutes.get('/favorites', authenticate, authorize('CLIENT', 'ADMIN', 'SALES'), businessController.favorites);
businessRoutes.post('/favorites/:productId', authenticate, validate(favoriteSchema), businessController.addFavorite);
businessRoutes.delete('/favorites/:productId', authenticate, validate(favoriteSchema), businessController.removeFavorite);

businessRoutes.post('/quotes', authenticate, validate(quoteCreateSchema), businessController.createQuote);
businessRoutes.get('/quotes', authenticate, authorize('ADMIN', 'SALES'), businessController.listQuotes);

businessRoutes.post('/orders', authenticate, authorize('ADMIN', 'SALES'), validate(orderCreateSchema), businessController.createOrder);
businessRoutes.get('/orders', authenticate, authorize('ADMIN', 'SALES'), businessController.listOrders);
businessRoutes.patch('/orders/:id/status', authenticate, authorize('ADMIN', 'SALES'), validate(orderStatusSchema), businessController.updateOrderStatus);

businessRoutes.post('/sales', authenticate, authorize('ADMIN', 'SALES'), validate(saleCreateSchema), businessController.createSale);
businessRoutes.get('/sales', authenticate, authorize('ADMIN', 'SALES'), businessController.listSales);

businessRoutes.get('/dashboard/admin', authenticate, authorize('ADMIN'), businessController.adminDashboard);
businessRoutes.get('/dashboard/sales', authenticate, authorize('SALES'), businessController.salesDashboard);

businessRoutes.get('/users', authenticate, authorize('ADMIN'), businessController.users);
businessRoutes.patch('/users/:id', authenticate, authorize('ADMIN'), validate(userUpdateSchema), businessController.updateUser);
