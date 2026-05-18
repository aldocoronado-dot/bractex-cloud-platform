import { prisma } from '../config/prisma.js';
import { ApiError } from '../utils/ApiError.js';

const serializeProduct = (product) => ({
  ...product,
  referencePrice: Number(product.referencePrice)
});

export const productService = {
  async list(filters = {}) {
    const where = {
      isActive: true,
      ...(filters.branchId ? { branchId: filters.branchId } : {}),
      ...(filters.category ? { category: { equals: filters.category, mode: 'insensitive' } } : {}),
      ...(filters.garmentType ? { garmentType: { equals: filters.garmentType, mode: 'insensitive' } } : {}),
      ...(filters.search
        ? {
            OR: [
              { name: { contains: filters.search, mode: 'insensitive' } },
              { description: { contains: filters.search, mode: 'insensitive' } },
              { category: { contains: filters.search, mode: 'insensitive' } },
              { garmentType: { contains: filters.search, mode: 'insensitive' } }
            ]
          }
        : {})
    };

    const products = await prisma.product.findMany({
      where,
      include: { branch: true },
      orderBy: { createdAt: 'desc' }
    });

    return products.map(serializeProduct);
  },

  async getById(id) {
    const product = await prisma.product.findUnique({
      where: { id },
      include: { branch: true }
    });

    if (!product || !product.isActive) {
      throw new ApiError(404, 'Producto no encontrado.');
    }

    return serializeProduct(product);
  },

  async create(data) {
    const product = await prisma.product.create({
      data: {
        ...data,
        referencePrice: data.referencePrice
      },
      include: { branch: true }
    });

    return serializeProduct(product);
  },

  async update(id, data) {
    try {
      const product = await prisma.product.update({
        where: { id },
        data,
        include: { branch: true }
      });
      return serializeProduct(product);
    } catch {
      throw new ApiError(404, 'Producto no encontrado.');
    }
  },

  async remove(id) {
    try {
      await prisma.product.update({
        where: { id },
        data: { isActive: false }
      });
      return true;
    } catch {
      throw new ApiError(404, 'Producto no encontrado.');
    }
  },

  async filters() {
    const [branches, products] = await Promise.all([
      prisma.branch.findMany({ orderBy: { name: 'asc' } }),
      prisma.product.findMany({ where: { isActive: true }, select: { category: true, garmentType: true } })
    ]);

    return {
      branches,
      categories: [...new Set(products.map((item) => item.category))],
      garmentTypes: [...new Set(products.map((item) => item.garmentType))]
    };
  }
};
