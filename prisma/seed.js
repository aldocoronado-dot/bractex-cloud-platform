import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const images = [
  'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1542060748-10c28b62716f?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85'
];

const productNames = ['Casaca Prom', 'Polo Institucional', 'Polera Urbana', 'Conjunto Deportivo', 'Blazer Escolar'];
const categories = ['Uniformes', 'Corporativo', 'Promociones', 'Deportivo', 'Personalizados'];
const garmentTypes = ['Casacas', 'Polos', 'Poleras', 'Conjuntos', 'Personalizados'];

async function main() {
  await prisma.sale.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.quoteItem.deleteMany();
  await prisma.quote.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();
  await prisma.branch.deleteMany();

  const arequipa = await prisma.branch.create({
    data: {
      name: 'Arequipa',
      city: 'Arequipa',
      whatsappNumber: '51941360439',
      email: 'arequipa@bractex.com',
      phone: '941360439',
      address: 'Av. Ejercito 120, Arequipa'
    }
  });

  const lima = await prisma.branch.create({
    data: {
      name: 'Lima',
      city: 'Lima',
      whatsappNumber: '51999999999',
      email: 'lima@bractex.com',
      phone: '999999999',
      address: 'Av. Javier Prado 2400, Lima'
    }
  });

  const passwordHash = await bcrypt.hash('BractexAdmin2026', 12);
  const salesHash = await bcrypt.hash('Arequipa2026', 12);
  const clientHash = await bcrypt.hash('Cliente2026', 12);

  const admin = await prisma.user.create({
    data: { name: 'Administradora General', email: 'admin@bractex.com', passwordHash, role: 'ADMIN' }
  });

  const sales = await prisma.user.create({
    data: { name: 'Sede Arequipa', email: 'arequipa@bractex.com', passwordHash: salesHash, role: 'SALES', branchId: arequipa.id }
  });

  const client = await prisma.user.create({
    data: { name: 'Camila Vargas', email: 'cliente@bractex.com', passwordHash: clientHash, role: 'CLIENT' }
  });

  const branches = [arequipa, lima];
  const products = [];

  for (let index = 0; index < 60; index += 1) {
    const branch = branches[index % branches.length];
    const product = await prisma.product.create({
      data: {
        name: `${productNames[index % productNames.length]} ${String(index + 1).padStart(2, '0')}`,
        description: 'Modelo de referencia confeccionado por pedido para instituciones, promociones y marcas que buscan una prenda elegante, resistente y personalizada.',
        category: categories[index % categories.length],
        garmentType: garmentTypes[index % garmentTypes.length],
        referencePrice: 75 + index * 3,
        images: [images[index % images.length], images[(index + 1) % images.length]],
        branchId: branch.id
      }
    });
    products.push(product);
  }

  for (let index = 0; index < 20; index += 1) {
    const branch = branches[index % branches.length];
    const order = await prisma.order.create({
      data: {
        code: `BTX-${String(index + 1).padStart(4, '0')}`,
        clientName: `Cliente Institucional ${index + 1}`,
        quantity: 25 + index,
        garmentType: garmentTypes[index % garmentTypes.length],
        status: index % 3 === 0 ? 'TERMINADO_PAGADO' : index % 2 === 0 ? 'EN_PROCESO' : 'PREPARANDO_PEDIDO',
        branchId: branch.id,
        clientId: index % 2 === 0 ? client.id : null,
        items: {
          create: [{ productId: products[index].id, quantity: 25 + index }]
        }
      }
    });

    if (index % 3 === 0) {
      await prisma.sale.create({
        data: {
          orderId: order.id,
          total: 1200 + index * 140,
          paid: true,
          branchId: branch.id,
          sellerId: sales.id
        }
      });
    }
  }

  for (let index = 0; index < 20; index += 1) {
    const branch = branches[index % branches.length];
    await prisma.quote.create({
      data: {
        code: `COT-${String(index + 1).padStart(4, '0')}`,
        clientName: `Cotizante ${index + 1}`,
        phone: `94${String(1000000 + index).padStart(7, '0')}`,
        approximateQty: 20 + index,
        educationLevel: ['inicial', 'primaria', 'secundaria', 'universidad', 'personalizado'][index % 5],
        observations: 'Solicitud generada desde seed para pruebas masivas.',
        branchId: branch.id,
        userId: client.id,
        items: { create: [{ productId: products[index + 5].id }] }
      }
    });
  }

  await prisma.favorite.create({
    data: { userId: client.id, productId: products[0].id }
  });

  console.log('Seed Bractex completado:', { admin: admin.email, products: products.length });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
