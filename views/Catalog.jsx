import React, { useEffect, useMemo, useState } from 'react';
import { Heart, PackageCheck, Search, ShoppingBag, SlidersHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';
import Shell from '../components/Shell';
import { api } from '../services/api';

const fallbackProducts = [];

const Catalog = () => {
  const [products, setProducts] = useState(fallbackProducts);
  const [filters, setFilters] = useState({ search: '', category: '', garmentType: '', branchId: '' });
  const [filterOptions, setFilterOptions] = useState({ categories: [], garmentTypes: [], branches: [] });
  const [favorites, setFavorites] = useState([]);
  const [message, setMessage] = useState('');
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteForm, setQuoteForm] = useState({
    clientName: '',
    approximateQty: 30,
    educationLevel: 'personalizado',
    phone: '',
    branchId: '',
    observations: ''
  });

  useEffect(() => {
    const loadBase = async () => {
      try {
        const [filterData, favoriteData] = await Promise.all([api.productFilters(), api.favorites()]);
        setFilterOptions(filterData);
        setFavorites(favoriteData.favorites.map((item) => item.productId));
        setQuoteForm((current) => ({ ...current, branchId: filterData.branches[0]?.id || '' }));
      } catch (error) {
        setMessage(error.message);
      }
    };
    loadBase();
  }, []);

  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        const data = await api.products(filters);
        setProducts(data.products);
      } catch (error) {
        setMessage(error.message);
      }
    }, 220);

    return () => clearTimeout(timer);
  }, [filters]);

  const favoriteProducts = useMemo(() => products.filter((product) => favorites.includes(product.id)), [favorites, products]);

  const toggleFavorite = async (productId) => {
    try {
      if (favorites.includes(productId)) {
        await api.removeFavorite(productId);
        setFavorites((current) => current.filter((id) => id !== productId));
      } else {
        await api.addFavorite(productId);
        setFavorites((current) => [...current, productId]);
      }
    } catch (error) {
      setMessage(error.message);
    }
  };

  const submitQuote = async (event) => {
    event.preventDefault();
    if (!favorites.length) {
      setMessage('Agrega al menos un producto a favoritos para solicitar cotizacion.');
      return;
    }

    try {
      const data = await api.createQuote({ ...quoteForm, productIds: favorites });
      window.open(data.whatsappUrl, '_blank', 'noopener,noreferrer');
      setQuoteOpen(false);
      setMessage('Cotizacion generada. WhatsApp se abrira con el mensaje listo para enviar.');
    } catch (error) {
      setMessage(error.message);
    }
  };

  const updateFilter = (field, value) => setFilters((current) => ({ ...current, [field]: value }));
  const updateQuote = (field, value) => setQuoteForm((current) => ({ ...current, [field]: value }));

  return (
    <Shell eyebrow="Catalogo cliente" title="Modelos de referencia para prendas fabricadas por pedido.">
      <div className="grid gap-6 lg:grid-cols-[0.72fr_0.28fr]">
        <section>
          <div className="mb-5 grid gap-3 bg-white p-4 shadow-panel md:grid-cols-[1fr_0.34fr_0.34fr_0.34fr]">
            <div className="flex items-center border border-cocoa/10 px-4">
              <Search className="text-cocoa/45" size={18} />
              <input
                type="search"
                value={filters.search}
                onChange={(event) => updateFilter('search', event.target.value)}
                placeholder="Buscar casacas, polos, poleras, conjuntos..."
                className="w-full bg-transparent px-3 py-3 text-sm outline-none"
              />
            </div>
            <select value={filters.category} onChange={(event) => updateFilter('category', event.target.value)} className="border border-cocoa/10 px-3 text-sm outline-none">
              <option value="">Categorias</option>
              {filterOptions.categories.map((category) => <option key={category} value={category}>{category}</option>)}
            </select>
            <select value={filters.garmentType} onChange={(event) => updateFilter('garmentType', event.target.value)} className="border border-cocoa/10 px-3 text-sm outline-none">
              <option value="">Tipo de prenda</option>
              {filterOptions.garmentTypes.map((type) => <option key={type} value={type}>{type}</option>)}
            </select>
            <select value={filters.branchId} onChange={(event) => updateFilter('branchId', event.target.value)} className="border border-cocoa/10 px-3 text-sm outline-none">
              <option value="">Sedes</option>
              {filterOptions.branches.map((branch) => <option key={branch.id} value={branch.id}>{branch.name}</option>)}
            </select>
          </div>

          {message && <div className="mb-5 border border-cocoa/10 bg-white px-4 py-3 text-sm font-semibold text-cocoa">{message}</div>}

          <div className="grid gap-5 md:grid-cols-3">
            {products.map((item) => (
              <article key={item.id} className="overflow-hidden bg-white shadow-panel">
                <Link to={`/catalog/${item.id}`} className="relative block aspect-[4/5] overflow-hidden">
                  <img src={item.images?.[0]} alt={item.name} className="h-full w-full object-cover transition duration-500 hover:scale-105" />
                </Link>
                <div className="p-5">
                  <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-clay">{item.category}</p>
                  <h2 className="mt-2 font-display text-3xl font-bold">{item.name}</h2>
                  <p className="mt-2 text-sm text-cocoa/65">{item.garmentType} · Sede {item.branch?.name}</p>
                  <p className="mt-4 text-xl font-extrabold">Desde S/ {Number(item.referencePrice).toFixed(2)}</p>
                  <div className="mt-5 grid grid-cols-[1fr_auto] gap-2">
                    <Link to={`/catalog/${item.id}`} className="flex items-center justify-center gap-2 bg-ink px-4 py-3 text-sm font-bold text-white transition hover:bg-cocoa">
                      <ShoppingBag size={17} />
                      Ver detalle
                    </Link>
                    <button onClick={() => toggleFavorite(item.id)} className={`flex h-12 w-12 items-center justify-center border ${favorites.includes(item.id) ? 'border-ink bg-ink text-white' : 'border-cocoa/15 text-cocoa'}`} aria-label="Favorito">
                      <Heart size={18} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="space-y-5">
          <div className="bg-ink p-6 text-white shadow-fashion">
            <p className="text-xs font-extrabold uppercase tracking-[0.28em] text-blush">Favoritos</p>
            <h2 className="mt-3 font-display text-4xl font-bold leading-none">Lista para cotizar</h2>
            <p className="mt-4 text-sm leading-6 text-white/75">
              Bractex fabrica por pedido. Guarda modelos de referencia y solicita una cotizacion por WhatsApp.
            </p>
            <button onClick={() => setQuoteOpen(true)} className="mt-5 flex w-full items-center justify-center gap-2 bg-white px-4 py-3 text-sm font-bold text-ink hover:bg-blush">
              <SlidersHorizontal size={17} />
              Solicitar Cotizacion
            </button>
          </div>
          <div className="space-y-3 bg-white p-5 shadow-panel">
            {favoriteProducts.length ? favoriteProducts.map((item) => (
              <div key={item.id} className="flex items-center justify-between border-b border-cocoa/10 pb-3 last:border-0 last:pb-0">
                <div>
                  <p className="text-sm font-bold">{item.name}</p>
                  <p className="text-xs text-cocoa/60">{item.garmentType}</p>
                </div>
                <PackageCheck className="text-sage" size={18} />
              </div>
            )) : <p className="text-sm text-cocoa/60">Aun no tienes productos favoritos.</p>}
          </div>
        </aside>
      </div>

      {quoteOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink/60 px-4">
          <form onSubmit={submitQuote} className="w-full max-w-2xl bg-porcelain p-6 shadow-fashion">
            <p className="text-xs font-extrabold uppercase tracking-[0.28em] text-clay">Cotizacion WhatsApp</p>
            <h2 className="mt-2 font-display text-5xl font-bold">Cuéntanos tu pedido</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              <input required placeholder="Nombre del cliente" value={quoteForm.clientName} onChange={(e) => updateQuote('clientName', e.target.value)} className="border border-cocoa/10 px-4 py-3 outline-none" />
              <input required type="number" min="1" placeholder="Cantidad aproximada" value={quoteForm.approximateQty} onChange={(e) => updateQuote('approximateQty', Number(e.target.value))} className="border border-cocoa/10 px-4 py-3 outline-none" />
              <select value={quoteForm.educationLevel} onChange={(e) => updateQuote('educationLevel', e.target.value)} className="border border-cocoa/10 px-4 py-3 outline-none">
                <option value="inicial">Inicial</option>
                <option value="primaria">Primaria</option>
                <option value="secundaria">Secundaria</option>
                <option value="universidad">Universidad</option>
                <option value="personalizado">Personalizado</option>
              </select>
              <input required placeholder="Telefono WhatsApp" value={quoteForm.phone} onChange={(e) => updateQuote('phone', e.target.value)} className="border border-cocoa/10 px-4 py-3 outline-none" />
              <select value={quoteForm.branchId} onChange={(e) => updateQuote('branchId', e.target.value)} className="border border-cocoa/10 px-4 py-3 outline-none">
                {filterOptions.branches.map((branch) => <option key={branch.id} value={branch.id}>{branch.name}</option>)}
              </select>
              <input placeholder="Observaciones" value={quoteForm.observations} onChange={(e) => updateQuote('observations', e.target.value)} className="border border-cocoa/10 px-4 py-3 outline-none" />
            </div>
            <div className="mt-6 flex gap-3">
              <button type="submit" className="flex-1 bg-ink px-5 py-4 text-sm font-bold text-white hover:bg-cocoa">Abrir WhatsApp</button>
              <button type="button" onClick={() => setQuoteOpen(false)} className="border border-cocoa/15 px-5 py-4 text-sm font-bold text-cocoa">Cancelar</button>
            </div>
          </form>
        </div>
      )}
    </Shell>
  );
};

export default Catalog;
