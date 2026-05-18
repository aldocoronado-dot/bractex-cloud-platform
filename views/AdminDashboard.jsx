import React, { useEffect, useMemo, useState } from 'react';
import { BarChart3, Building2, Crown, Plus, UsersRound } from 'lucide-react';
import Shell from '../components/Shell';
import { api } from '../services/api';

const iconMap = [BarChart3, Building2, Crown, UsersRound];

const AdminDashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [products, setProducts] = useState([]);
  const [branches, setBranches] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [message, setMessage] = useState('');
  const [showProductForm, setShowProductForm] = useState(false);
  const [form, setForm] = useState({
    name: '',
    description: '',
    category: 'Uniformes',
    garmentType: 'Polos',
    referencePrice: 0,
    images: '',
    branchId: ''
  });

  const loadData = async () => {
    try {
      const [dashboardData, productsData, branchesData, usersData, ordersData, quotesData] = await Promise.all([
        api.adminDashboard(),
        api.products(),
        api.branches(),
        api.users(),
        api.orders(),
        api.quotes()
      ]);
      setDashboard(dashboardData);
      setProducts(productsData.products);
      setBranches(branchesData.branches);
      setUsers(usersData.users);
      setOrders(ordersData.orders);
      setQuotes(quotesData.quotes);
      setForm((current) => ({ ...current, branchId: branchesData.branches[0]?.id || current.branchId }));
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const metrics = useMemo(() => [
    { label: 'Ingresos', value: `S/ ${Number(dashboard?.metrics?.revenue || 0).toFixed(2)}`, detail: 'Ventas registradas' },
    { label: 'Sedes', value: dashboard?.branches?.length || branches.length, detail: 'Operativas' },
    { label: 'Productos', value: dashboard?.metrics?.products || products.length, detail: 'Modelos activos' },
    { label: 'Usuarios', value: dashboard?.metrics?.users || users.length, detail: 'Cuentas totales' }
  ], [branches.length, dashboard, products.length, users.length]);

  const updateForm = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const createProduct = async (event) => {
    event.preventDefault();
    try {
      await api.createProduct({
        ...form,
        referencePrice: Number(form.referencePrice),
        images: form.images.split('\n').map((item) => item.trim()).filter(Boolean)
      });
      setShowProductForm(false);
      setMessage('Producto publicado correctamente.');
      await loadData();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const deleteProduct = async (id) => {
    try {
      await api.deleteProduct(id);
      setMessage('Producto eliminado correctamente.');
      await loadData();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const toggleUserStatus = async (user) => {
    try {
      await api.updateUser(user.id, { status: user.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE' });
      await loadData();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <Shell eyebrow="Administrador" title="Direccion comercial para una marca en movimiento.">
      {message && <div className="mb-5 border border-cocoa/10 bg-white px-4 py-3 text-sm font-semibold text-cocoa">{message}</div>}

      <div className="grid gap-4 md:grid-cols-4">
        {metrics.map((metric, index) => {
          const Icon = iconMap[index];
          return (
            <div key={metric.label} className="bg-white p-5 shadow-panel">
              <Icon className="mb-5 text-clay" size={22} />
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-cocoa/55">{metric.label}</p>
              <p className="mt-2 text-3xl font-extrabold">{metric.value}</p>
              <p className="mt-1 text-sm text-sage">{metric.detail}</p>
            </div>
          );
        })}
      </div>

      <section className="mt-6 bg-white p-6 shadow-panel">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-clay">Productos</p>
            <h2 className="font-display text-4xl font-bold">Catalogo administrable</h2>
          </div>
          <button onClick={() => setShowProductForm(true)} className="flex items-center gap-2 bg-ink px-4 py-3 text-sm font-bold text-white hover:bg-cocoa">
            <Plus size={17} />
            Subir producto
          </button>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {products.map((product) => (
            <article key={product.id} className="border border-cocoa/10 p-4">
              <img src={product.images?.[0]} alt={product.name} className="mb-3 aspect-[4/3] w-full object-cover" />
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-clay">{product.category}</p>
              <h3 className="font-display text-2xl font-bold">{product.name}</h3>
              <p className="text-sm text-cocoa/60">{product.garmentType} · {product.branch?.name}</p>
              <div className="mt-4 flex gap-2">
                <button onClick={() => deleteProduct(product.id)} className="border border-red-200 px-3 py-2 text-xs font-bold text-red-700">Eliminar</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="bg-white p-6 shadow-panel">
          <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-clay">Usuarios</p>
          <h2 className="font-display text-4xl font-bold">Gestion de accesos</h2>
          <div className="mt-4 space-y-3">
            {users.map((user) => (
              <div key={user.id} className="flex items-center justify-between border-b border-cocoa/10 pb-3">
                <div>
                  <p className="font-bold">{user.name}</p>
                  <p className="text-sm text-cocoa/60">{user.email} · {user.role}</p>
                </div>
                <button onClick={() => toggleUserStatus(user)} className="bg-linen px-3 py-2 text-xs font-bold text-cocoa">{user.status}</button>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-ink p-6 text-white shadow-fashion">
          <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-blush">Movimientos</p>
          <h2 className="font-display text-4xl font-bold">Pedidos y cotizaciones</h2>
          <div className="mt-5 grid gap-3">
            <p className="border border-white/12 p-4 font-bold">{orders.length} pedidos registrados</p>
            <p className="border border-white/12 p-4 font-bold">{quotes.length} cotizaciones recibidas</p>
            {branches.map((branch) => (
              <p key={branch.id} className="border border-white/12 p-4 text-sm text-white/80">
                {branch.name}: {branch.city} · WhatsApp {branch.whatsappNumber}
              </p>
            ))}
          </div>
        </section>
      </div>

      {showProductForm && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink/60 px-4">
          <form onSubmit={createProduct} className="w-full max-w-3xl bg-porcelain p-6 shadow-fashion">
            <p className="text-xs font-extrabold uppercase tracking-[0.28em] text-clay">Nuevo producto</p>
            <h2 className="mt-2 font-display text-5xl font-bold">Subir modelo</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              <input required placeholder="Nombre" value={form.name} onChange={(e) => updateForm('name', e.target.value)} className="border border-cocoa/10 px-4 py-3 outline-none" />
              <input required placeholder="Categoria" value={form.category} onChange={(e) => updateForm('category', e.target.value)} className="border border-cocoa/10 px-4 py-3 outline-none" />
              <input required placeholder="Tipo de prenda" value={form.garmentType} onChange={(e) => updateForm('garmentType', e.target.value)} className="border border-cocoa/10 px-4 py-3 outline-none" />
              <input required type="number" min="0" placeholder="Precio referencial" value={form.referencePrice} onChange={(e) => updateForm('referencePrice', e.target.value)} className="border border-cocoa/10 px-4 py-3 outline-none" />
              <select value={form.branchId} onChange={(e) => updateForm('branchId', e.target.value)} className="border border-cocoa/10 px-4 py-3 outline-none md:col-span-2">
                {branches.map((branch) => <option key={branch.id} value={branch.id}>{branch.name}</option>)}
              </select>
              <textarea required placeholder="Descripcion" value={form.description} onChange={(e) => updateForm('description', e.target.value)} className="min-h-24 border border-cocoa/10 px-4 py-3 outline-none md:col-span-2" />
              <textarea required placeholder="URLs de imagen, una por linea" value={form.images} onChange={(e) => updateForm('images', e.target.value)} className="min-h-24 border border-cocoa/10 px-4 py-3 outline-none md:col-span-2" />
            </div>
            <div className="mt-6 flex gap-3">
              <button type="submit" className="flex-1 bg-ink px-5 py-4 text-sm font-bold text-white hover:bg-cocoa">Publicar producto</button>
              <button type="button" onClick={() => setShowProductForm(false)} className="border border-cocoa/15 px-5 py-4 text-sm font-bold text-cocoa">Cancelar</button>
            </div>
          </form>
        </div>
      )}
    </Shell>
  );
};

export default AdminDashboard;
