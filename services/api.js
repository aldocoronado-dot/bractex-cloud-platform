const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

const getToken = () => localStorage.getItem('bractex_token');

export const apiRequest = async (path, options = {}) => {
  const token = getToken();
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers
    }
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.message || 'No se pudo completar la solicitud.');
  }

  return payload.data ?? payload;
};

export const api = {
  login: (body) => apiRequest('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  register: (body) => apiRequest('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  recoverPassword: (body) => apiRequest('/auth/recover-password', { method: 'POST', body: JSON.stringify(body) }),
  me: () => apiRequest('/auth/me'),
  branches: () => apiRequest('/branches'),
  products: (params = {}) => {
    const query = new URLSearchParams(Object.entries(params).filter(([, value]) => Boolean(value))).toString();
    return apiRequest(`/products${query ? `?${query}` : ''}`);
  },
  product: (id) => apiRequest(`/products/${id}`),
  productFilters: () => apiRequest('/products/filters'),
  createProduct: (body) => apiRequest('/products', { method: 'POST', body: JSON.stringify(body) }),
  updateProduct: (id, body) => apiRequest(`/products/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteProduct: (id) => apiRequest(`/products/${id}`, { method: 'DELETE' }),
  favorites: () => apiRequest('/favorites'),
  addFavorite: (productId) => apiRequest(`/favorites/${productId}`, { method: 'POST' }),
  removeFavorite: (productId) => apiRequest(`/favorites/${productId}`, { method: 'DELETE' }),
  createQuote: (body) => apiRequest('/quotes', { method: 'POST', body: JSON.stringify(body) }),
  quotes: () => apiRequest('/quotes'),
  orders: () => apiRequest('/orders'),
  createOrder: (body) => apiRequest('/orders', { method: 'POST', body: JSON.stringify(body) }),
  updateOrderStatus: (id, status) => apiRequest(`/orders/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  sales: () => apiRequest('/sales'),
  createSale: (body) => apiRequest('/sales', { method: 'POST', body: JSON.stringify(body) }),
  adminDashboard: () => apiRequest('/dashboard/admin'),
  salesDashboard: () => apiRequest('/dashboard/sales'),
  users: () => apiRequest('/users'),
  updateUser: (id, body) => apiRequest(`/users/${id}`, { method: 'PATCH', body: JSON.stringify(body) })
};
