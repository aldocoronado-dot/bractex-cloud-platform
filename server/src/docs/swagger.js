import swaggerJsdoc from 'swagger-jsdoc';

export const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'Bractex Cloud API',
      version: '1.0.0',
      description: 'API REST para gestion de productos textiles, usuarios, pedidos, cotizaciones, favoritos y ventas.'
    },
    servers: [
      { url: 'http://localhost:4000/api', description: 'Local' },
      { url: 'https://bractex-api.onrender.com/api', description: 'Render/Railway ejemplo' }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    },
    paths: {
      '/auth/login': {
        post: {
          tags: ['Autenticacion'],
          summary: 'Inicia sesion por rol.',
          responses: { 200: { description: 'Sesion iniciada.' }, 401: { description: 'Credenciales invalidas.' } }
        }
      },
      '/auth/register': {
        post: {
          tags: ['Autenticacion'],
          summary: 'Registra publicamente solo clientes.',
          responses: { 201: { description: 'Cliente creado.' }, 409: { description: 'Correo duplicado.' } }
        }
      },
      '/products': {
        get: { tags: ['Productos'], summary: 'Lista productos con filtros.' },
        post: { tags: ['Productos'], summary: 'Crea producto. Solo ADMIN.', security: [{ bearerAuth: [] }] }
      },
      '/products/{id}': {
        get: { tags: ['Productos'], summary: 'Obtiene detalle de producto.' },
        put: { tags: ['Productos'], summary: 'Actualiza producto. Solo ADMIN.', security: [{ bearerAuth: [] }] },
        delete: { tags: ['Productos'], summary: 'Elimina logicamente producto. Solo ADMIN.', security: [{ bearerAuth: [] }] }
      },
      '/favorites': {
        get: { tags: ['Favoritos'], summary: 'Lista favoritos del usuario.', security: [{ bearerAuth: [] }] }
      },
      '/quotes': {
        post: { tags: ['Cotizaciones'], summary: 'Crea cotizacion y URL de WhatsApp.', security: [{ bearerAuth: [] }] },
        get: { tags: ['Cotizaciones'], summary: 'Lista cotizaciones. ADMIN/SALES.', security: [{ bearerAuth: [] }] }
      },
      '/orders': {
        post: { tags: ['Pedidos'], summary: 'Registra pedido. ADMIN/SALES.', security: [{ bearerAuth: [] }] },
        get: { tags: ['Pedidos'], summary: 'Lista pedidos. ADMIN/SALES.', security: [{ bearerAuth: [] }] }
      },
      '/sales': {
        post: { tags: ['Ventas'], summary: 'Registra venta. ADMIN/SALES.', security: [{ bearerAuth: [] }] },
        get: { tags: ['Ventas'], summary: 'Lista ventas. ADMIN/SALES.', security: [{ bearerAuth: [] }] }
      },
      '/dashboard/admin': {
        get: { tags: ['Dashboard'], summary: 'Dashboard administrador.', security: [{ bearerAuth: [] }] }
      },
      '/dashboard/sales': {
        get: { tags: ['Dashboard'], summary: 'Dashboard ventas.', security: [{ bearerAuth: [] }] }
      }
    }
  },
  apis: []
});
