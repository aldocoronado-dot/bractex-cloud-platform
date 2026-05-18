import { prisma } from '../config/prisma.js';

export const dashboardService = {
  async admin() {
    const [users, products, orders, quotes, sales, branches] = await Promise.all([
      prisma.user.count(),
      prisma.product.count({ where: { isActive: true } }),
      prisma.order.count(),
      prisma.quote.count(),
      prisma.sale.aggregate({ _sum: { total: true }, _count: true }),
      prisma.branch.findMany({ include: { _count: { select: { orders: true, sales: true, products: true } } } })
    ]);

    return {
      metrics: {
        users,
        products,
        orders,
        quotes,
        sales: sales._count,
        revenue: Number(sales._sum.total || 0)
      },
      branches
    };
  },

  async sales(user) {
    const where = user.branchId ? { branchId: user.branchId } : {};
    const [orders, quotes, sales] = await Promise.all([
      prisma.order.count({ where }),
      prisma.quote.count({ where }),
      prisma.sale.aggregate({ where, _sum: { total: true }, _count: true })
    ]);

    return {
      branch: user.branch,
      metrics: {
        orders,
        quotes,
        sales: sales._count,
        revenue: Number(sales._sum.total || 0)
      }
    };
  }
};
