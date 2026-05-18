import { prisma } from '../config/prisma.js';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

const nextCode = async (model, prefix) => {
  const total = await prisma[model].count();
  return `${prefix}-${String(total + 1).padStart(4, '0')}`;
};

const orderInclude = { branch: true, items: { include: { product: true } }, sale: true };

export const businessService = {
  async listBranches() {
    return prisma.branch.findMany({ orderBy: { name: 'asc' } });
  },

  async listFavorites(userId) {
    const favorites = await prisma.favorite.findMany({
      where: { userId },
      include: { product: { include: { branch: true } } },
      orderBy: { createdAt: 'desc' }
    });
    return favorites.map((favorite) => ({
      ...favorite,
      product: {
        ...favorite.product,
        referencePrice: Number(favorite.product.referencePrice)
      }
    }));
  },

  async addFavorite(userId, productId) {
    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product || !product.isActive) {
      throw new ApiError(404, 'Producto no encontrado.');
    }
    return prisma.favorite.upsert({
      where: { userId_productId: { userId, productId } },
      update: {},
      create: { userId, productId }
    });
  },

  async removeFavorite(userId, productId) {
    await prisma.favorite.deleteMany({ where: { userId, productId } });
    return true;
  },

  async createQuote(userId, data) {
    const branch = await prisma.branch.findUnique({ where: { id: data.branchId } });
    if (!branch) throw new ApiError(404, 'Sede no encontrada.');

    const products = await prisma.product.findMany({ where: { id: { in: data.productIds }, isActive: true } });
    if (products.length !== data.productIds.length) throw new ApiError(400, 'Uno o mas productos no existen.');

    const quote = await prisma.quote.create({
      data: {
        code: await nextCode('quote', 'COT'),
        clientName: data.clientName,
        approximateQty: data.approximateQty,
        educationLevel: data.educationLevel,
        phone: data.phone,
        observations: data.observations,
        branchId: data.branchId,
        userId,
        items: {
          create: data.productIds.map((productId) => ({ productId }))
        }
      },
      include: { branch: true, items: { include: { product: true } } }
    });

    const productNames = quote.items.map((item) => item.product.name).join(', ');
    const branchKey = branch.name.toLowerCase().includes('lima') ? 'lima' : 'arequipa';
    const whatsappNumber = branch.whatsappNumber || env.whatsapp[branchKey];
    const message = `Hola, mi nombre es ${quote.clientName} y deseo solicitar una cotizacion del producto ${productNames} para aproximadamente ${quote.approximateQty} personas del nivel ${quote.educationLevel}. Mi numero de contacto es ${quote.phone} y deseo realizar la cotizacion con la sede de ${branch.name}.`;

    return {
      quote,
      whatsappUrl: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      message
    };
  },

  async listQuotes() {
    return prisma.quote.findMany({
      include: { branch: true, items: { include: { product: true } }, user: true },
      orderBy: { createdAt: 'desc' }
    });
  },

  async createOrder(data, sellerId = null) {
    const branch = await prisma.branch.findUnique({ where: { id: data.branchId } });
    if (!branch) throw new ApiError(404, 'Sede no encontrada.');

    const order = await prisma.order.create({
      data: {
        code: await nextCode('order', 'BTX'),
        clientName: data.clientName,
        quantity: data.quantity,
        garmentType: data.garmentType,
        branchId: data.branchId,
        items: {
          create: [
            {
              productId: data.productId || null,
              quantity: data.quantity
            }
          ]
        },
        ...(data.total
          ? {
              sale: {
                create: {
                  total: data.total,
                  paid: false,
                  branchId: data.branchId,
                  sellerId
                }
              }
            }
          : {})
      },
      include: orderInclude
    });

    return order;
  },

  async listOrders(user) {
    const where = user.role === 'SALES' && user.branchId ? { branchId: user.branchId } : {};
    return prisma.order.findMany({ where, include: orderInclude, orderBy: { createdAt: 'desc' } });
  },

  async updateOrderStatus(id, status) {
    try {
      return await prisma.order.update({ where: { id }, data: { status }, include: orderInclude });
    } catch {
      throw new ApiError(404, 'Pedido no encontrado.');
    }
  },

  async createSale(data, user) {
    const order = await prisma.order.findUnique({ where: { id: data.orderId } });
    if (!order) throw new ApiError(404, 'Pedido no encontrado.');

    return prisma.sale.create({
      data: {
        orderId: data.orderId,
        total: data.total,
        paid: data.paid ?? false,
        branchId: order.branchId,
        sellerId: user.id
      },
      include: { order: true, branch: true, seller: true }
    });
  },

  async listSales(user) {
    const where = user.role === 'SALES' && user.branchId ? { branchId: user.branchId } : {};
    return prisma.sale.findMany({ where, include: { order: true, branch: true, seller: true }, orderBy: { createdAt: 'desc' } });
  }
};
