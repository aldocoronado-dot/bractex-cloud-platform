import { z } from 'zod';

export const favoriteSchema = z.object({
  params: z.object({ productId: z.string().min(1) })
});

export const quoteCreateSchema = z.object({
  body: z.object({
    productIds: z.array(z.string().min(1)).min(1),
    clientName: z.string().min(3),
    approximateQty: z.coerce.number().int().positive(),
    educationLevel: z.enum(['inicial', 'primaria', 'secundaria', 'universidad', 'personalizado']),
    phone: z.string().min(7),
    branchId: z.string().min(1),
    observations: z.string().optional()
  })
});

export const orderCreateSchema = z.object({
  body: z.object({
    clientName: z.string().min(3),
    quantity: z.coerce.number().int().positive(),
    garmentType: z.string().min(2),
    branchId: z.string().min(1),
    productId: z.string().optional(),
    total: z.coerce.number().nonnegative().optional()
  })
});

export const orderStatusSchema = z.object({
  params: z.object({ id: z.string().min(1) }),
  body: z.object({
    status: z.enum(['PREPARANDO_PEDIDO', 'EN_PROCESO', 'TERMINADO_PAGADO'])
  })
});

export const saleCreateSchema = z.object({
  body: z.object({
    orderId: z.string().min(1),
    total: z.coerce.number().positive(),
    paid: z.boolean().optional()
  })
});

export const userUpdateSchema = z.object({
  params: z.object({ id: z.string().min(1) }),
  body: z.object({
    name: z.string().min(3).optional(),
    status: z.enum(['ACTIVE', 'INACTIVE']).optional(),
    role: z.enum(['ADMIN', 'SALES', 'CLIENT']).optional(),
    branchId: z.string().nullable().optional()
  })
});
