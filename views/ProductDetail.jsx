import React, { useEffect, useState } from 'react';
import { ArrowLeft, Heart, Mail, Phone, Send } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import Shell from '../components/Shell';
import { api } from '../services/api';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const data = await api.product(id);
        setProduct(data.product);
      } catch (error) {
        setMessage(error.message);
      }
    };
    loadProduct();
  }, [id]);

  const addFavorite = async () => {
    try {
      await api.addFavorite(id);
      setMessage('Producto agregado a favoritos.');
    } catch (error) {
      setMessage(error.message);
    }
  };

  if (!product) {
    return (
      <Shell eyebrow="Detalle" title="Cargando modelo de referencia.">
        <p className="text-cocoa">{message || 'Preparando galeria...'}</p>
      </Shell>
    );
  }

  return (
    <Shell eyebrow={product.category} title={product.name}>
      <Link to="/catalog" className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-cocoa hover:text-ink">
        <ArrowLeft size={17} />
        Volver al catalogo
      </Link>
      {message && <div className="mb-5 border border-cocoa/10 bg-white px-4 py-3 text-sm font-semibold text-cocoa">{message}</div>}
      <div className="grid gap-8 lg:grid-cols-[0.58fr_0.42fr]">
        <section className="grid gap-4 md:grid-cols-2">
          {(product.images || []).map((image) => (
            <img key={image} src={image} alt={product.name} className="aspect-[4/5] w-full object-cover shadow-panel" />
          ))}
        </section>
        <aside className="bg-white p-7 shadow-panel">
          <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-clay">{product.garmentType}</p>
          <h2 className="mt-3 font-display text-5xl font-bold leading-none">Modelo de referencia</h2>
          <p className="mt-5 text-sm leading-7 text-cocoa/75">{product.description}</p>
          <div className="mt-6 grid gap-3 border-y border-cocoa/10 py-5 text-sm">
            <p><strong>Categoria:</strong> {product.category}</p>
            <p><strong>Sede disponible:</strong> {product.branch?.name}</p>
            <p><strong>Precio referencial:</strong> S/ {Number(product.referencePrice).toFixed(2)}</p>
          </div>
          <div className="mt-5 grid gap-2 text-sm text-cocoa">
            <p className="flex items-center gap-2"><Phone size={17} /> {product.branch?.phone || product.branch?.whatsappNumber}</p>
            <p className="flex items-center gap-2"><Mail size={17} /> {product.branch?.email || 'contacto@bractex.com'}</p>
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <button onClick={addFavorite} className="flex items-center justify-center gap-2 border border-cocoa/15 px-4 py-4 text-sm font-bold text-cocoa hover:border-ink hover:text-ink">
              <Heart size={17} />
              Favoritos
            </button>
            <Link to="/catalog" className="flex items-center justify-center gap-2 bg-ink px-4 py-4 text-sm font-bold text-white hover:bg-cocoa">
              <Send size={17} />
              Solicitar cotizacion
            </Link>
          </div>
        </aside>
      </div>
    </Shell>
  );
};

export default ProductDetail;
