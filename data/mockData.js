export const collections = [
  {
    id: 'linen-aura',
    name: 'Aura Linen Set',
    category: 'Sastreria suave',
    price: 'S/ 189',
    stock: 42,
    status: 'En tendencia',
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 'noir-dress',
    name: 'Noir Slip Dress',
    category: 'Noche',
    price: 'S/ 239',
    stock: 18,
    status: 'Stock bajo',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 'terra-coat',
    name: 'Terra Wrap Coat',
    category: 'Abrigos',
    price: 'S/ 329',
    stock: 27,
    status: 'Nuevo ingreso',
    image: 'https://images.unsplash.com/photo-1542060748-10c28b62716f?auto=format&fit=crop&w=900&q=85'
  }
];

export const salesOrders = [
  { id: 'BTX-1028', client: 'Atelier Sol', value: 'S/ 4,820', status: 'Preparando', date: '18 May' },
  { id: 'BTX-1027', client: 'Maison Lira', value: 'S/ 2,610', status: 'Pagado', date: '17 May' },
  { id: 'BTX-1026', client: 'Clara Moda', value: 'S/ 1,940', status: 'Despachado', date: '17 May' },
  { id: 'BTX-1025', client: 'Lucia Boutique', value: 'S/ 3,240', status: 'Pendiente', date: '16 May' }
];

export const branchMetrics = [
  { label: 'Ventas hoy', value: 'S/ 12.4K', detail: '+18% vs ayer' },
  { label: 'Ordenes activas', value: '48', detail: '12 por despachar' },
  { label: 'Clientes nuevos', value: '16', detail: '7 cuentas premium' },
  { label: 'Rotacion stock', value: '82%', detail: 'Coleccion Primavera' }
];

export const adminMetrics = [
  { label: 'Ingresos mensuales', value: 'S/ 286K', detail: '+24% vs abril' },
  { label: 'Sedes operativas', value: '6', detail: 'Lima, Arequipa, Cusco' },
  { label: 'Margen bruto', value: '61%', detail: '+4.2 pts' },
  { label: 'Clientes activos', value: '1,284', detail: '+96 este mes' }
];

export const inventory = [
  { sku: 'BRX-LIN-004', item: 'Aura Linen Set', branch: 'Arequipa', units: 42, demand: 'Alta' },
  { sku: 'BRX-NOR-012', item: 'Noir Slip Dress', branch: 'Lima', units: 18, demand: 'Critica' },
  { sku: 'BRX-TER-021', item: 'Terra Wrap Coat', branch: 'Cusco', units: 27, demand: 'Media' },
  { sku: 'BRX-SIL-033', item: 'Silk Blouse', branch: 'Online', units: 64, demand: 'Alta' }
];
