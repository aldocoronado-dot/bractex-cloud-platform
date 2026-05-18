import bcrypt from 'bcryptjs';
import request from 'supertest';
import { beforeAll, describe, expect, it, vi } from 'vitest';

const testUser = {
  id: 'user-test-1',
  name: 'Cliente Test',
  email: 'cliente@test.com',
  role: 'CLIENT',
  status: 'ACTIVE',
  branchId: null,
  branch: null
};

const prismaMock = {
  user: {
    findUnique: vi.fn(),
    create: vi.fn()
  },
  product: {
    findMany: vi.fn(),
    findUnique: vi.fn()
  },
  branch: {
    findMany: vi.fn()
  }
};

vi.mock('../src/config/prisma.js', () => ({
  prisma: prismaMock
}));

let app;

beforeAll(async () => {
  process.env.JWT_SECRET = 'test_secret_for_bractex';
  const module = await import('../src/app.js');
  app = module.createApp();
});

describe('Bractex API', () => {
  it('responde health check correctamente', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });

  it('valida campos obligatorios en login', async () => {
    const response = await request(app).post('/api/auth/login').send({ email: 'correo-invalido' });
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });

  it('inicia sesion con credenciales validas y devuelve JWT', async () => {
    prismaMock.user.findUnique.mockResolvedValueOnce({
      ...testUser,
      passwordHash: await bcrypt.hash('Cliente2026', 12)
    });

    const response = await request(app).post('/api/auth/login').send({
      email: 'cliente@test.com',
      password: 'Cliente2026',
      role: 'CLIENT'
    });

    expect(response.status).toBe(200);
    expect(response.body.data.token).toBeTruthy();
    expect(response.body.data.user.email).toBe('cliente@test.com');
  });

  it('rechaza rutas protegidas sin token', async () => {
    const response = await request(app).get('/api/favorites');
    expect(response.status).toBe(401);
  });

  it('lista productos con estructura JSON', async () => {
    prismaMock.product.findMany.mockResolvedValueOnce([]);
    const response = await request(app).get('/api/products');
    expect(response.status).toBe(200);
    expect(response.body.data.products).toEqual([]);
  });
});
