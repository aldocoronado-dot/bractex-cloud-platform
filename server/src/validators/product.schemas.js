import { z } from 'zod';

export const productQuerySchema = z.object({
  query: z.object({
    search: z.string().optional(),
    category: z.string().optional(),
    garmentType: z.string().optional(),
    branchId: z.string().optional()
  })
});

export const productIdSchema = z.object({
  params: z.object({
    id: z.string().min(1)
  })
});

export const productCreateSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    description: z.string().min(10),
    category: z.string().min(2),
    garmentType: z.string().min(2),
    referencePrice: z.coerce.number().positive(),
    images: z.array(z.string().url()).min(1),
    branchId: z.string().min(1),
    isActive: z.boolean().optional()
  })
});

export const productUpdateSchema = z.object({
  params: z.object({ id: z.string().min(1) }),
  body: productCreateSchema.shape.body.partial()
});
