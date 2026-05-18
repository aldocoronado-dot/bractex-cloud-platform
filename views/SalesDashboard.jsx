import React, { useEffect, useMemo, useState } from 'react';
import { Boxes, CreditCard, PackageOpen, Plus, Truck } from 'lucide-react';
import Shell from '../components/Shell';
import { api } from '../services/api';

const statusLabels = {
  PREPARANDO_PEDIDO: 'Preparando pedido',
  EN_PROCESO: 'En proceso',
  TERMINADO_PAGADO: 'Terminado / Pagado'
};

const iconMap = [CreditCard, PackageOpen, Truck, Boxes];

const SalesDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [branches, setBranches] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [showSaleForm, setShowSaleForm] = useState(false);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({ clientName: '', quantity: 1, garmentType: 'Polos', branchId: '', total: 0 });

  const loadData = async () => {
    try {
      const [ordersData, branchesData, dashboardData] = await Promise.all([api.orders(), api.branches(), api.salesDashboard()]);
      setOrders(ordersData.orders);
      setBranches(branchesData.branches);
      setMetrics(dashboardData.metrics);
      setForm((current) => ({ ...current, branchId: branchesData.branches[0]?.id || current.branchId }));
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const metricCards = useMemo(() => [
    { label: 'Pedidos activos', value: metrics?.orders ?? orders.length, detail: 'Gestionados por sede' },
    { label: 'Cotizaciones', value: metrics?.quotes ?? 0, detail: 'Solicitudes recibidas' },
    { label: 'Ventas', value: metrics?.sales ?? 0, detail: 'Registros cerrados' },
    { label: 'Ingresos', value: `S/ ${Number(metrics?.revenue || 0).toFixed(2)}`, detail: 'Total vendido' }
  ], [metrics, orders.length]);

  const submitOrder = async (event) => {
    event.preventDefault();
    try {
      await api.createOrder({ ...form, quantity: Number(form.quantity), total: Number(form.total) });
      setShowSaleForm(false);
      setMessage('Venta y pedido registrados correctamente.');
      await loadData();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const updateStatus = async (orderId, status) => {
    try {
      await api.updateOrderStatus(orderId, status);
      await loadData();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const updateForm = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  return (
    <Shell eyebrow="Sede de ventas" title="Ventas, pedidos y produccion en una sola vista.">
      {message && <div className="mb-5 border border-cocoa/10 bg-white px-4 py-3 text-sm font-semibold text-cocoa">{message}</div>}
      <div className="grid gap-4 md:grid-cols-4">
        {metricCards.map((metric, index) => {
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
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-clay">Ordenes</p>
            <h2 className="font-display text-4xl font-bold">Pedidos recientes</h2>
          </div>
          <button onClick={() => setShowSaleForm(true)} className="flex items-center gap-2 bg-ink px-4 py-3 text-sm font-bold text-white hover:bg-cocoa">
            <Plus size={17} />
            Nueva venta
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-cocoa/10 text-xs uppercase tracking-[0.18em] text-cocoa/55">
              <tr>
                <th className="py-3">Pedido</th>
                <th>Cliente</th>
                <th>Prenda</th>
                <th>Cantidad</th>
                <th>Sede</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-cocoa/10 last:border-0">
                  <td className="py-4 font-bold">{order.code}</td>
                  <td>{order.clientName}</td>
                  <td>{order.garmentType}</td>
                  <td>{order.quantity}</td>
                  <td className="text-cocoa/60">{order.branch?.name}</td>
                  <td>
                    <select value={order.status} onChange={(event) => updateStatus(order.id, event.target.value)} className="rounded-full bg-linen px-3 py-2 text-xs font-bold text-cocoa outline-none">
                      {Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {showSaleForm && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink/60 px-4">
          <form onSubmit={submitOrder} className="w-full max-w-2xl bg-porcelain p-6 shadow-fashion">
            <p className="text-xs font-extrabold uppercase tracking-[0.28em] text-clay">Nueva venta</p>
            <h2 className="mt-2 font-display text-5xl font-bold">Registrar pedido</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              <input required placeholder="Cliente" value={form.clientName} onChange={(e) => updateForm('clientName', e.target.value)} className="border border-cocoa/10 px-4 py-3 outline-none" />
              <input required type="number" min="1" placeholder="Cantidad" value={form.quantity} onChange={(e) => updateForm('quantity', e.target.value)} className="border border-cocoa/10 px-4 py-3 outline-none" />
              <input required placeholder="Tipo de prenda" value={form.garmentType} onChange={(e) => updateForm('garmentType', e.target.value)} className="border border-cocoa/10 px-4 py-3 outline-none" />
              <input type="number" min="0" placeholder="Total referencial" value={form.total} onChange={(e) => updateForm('total', e.target.value)} className="border border-cocoa/10 px-4 py-3 outline-none" />
              <select value={form.branchId} onChange={(e) => updateForm('branchId', e.target.value)} className="border border-cocoa/10 px-4 py-3 outline-none md:col-span-2">
                {branches.map((branch) => <option key={branch.id} value={branch.id}>{branch.name}</option>)}
              </select>
            </div>
            <div className="mt-6 flex gap-3">
              <button type="submit" className="flex-1 bg-ink px-5 py-4 text-sm font-bold text-white hover:bg-cocoa">Registrar venta</button>
              <button type="button" onClick={() => setShowSaleForm(false)} className="border border-cocoa/15 px-5 py-4 text-sm font-bold text-cocoa">Cancelar</button>
            </div>
          </form>
        </div>
      )}
    </Shell>
  );
};

export default SalesDashboard;
