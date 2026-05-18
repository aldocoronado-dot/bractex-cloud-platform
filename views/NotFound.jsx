import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <main className="fashion-texture flex min-h-screen items-center justify-center px-5 text-white">
    <section className="max-w-2xl text-center">
      <p className="text-xs font-extrabold uppercase tracking-[0.34em] text-blush">404</p>
      <h1 className="mt-4 font-display text-7xl font-bold leading-none">Esta pieza no esta en coleccion.</h1>
      <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-white/80">
        La ruta solicitada no existe o fue movida dentro del showroom Bractex.
      </p>
      <Link to="/" className="mt-7 inline-flex bg-white px-6 py-4 text-sm font-bold text-ink hover:bg-blush">
        Volver al inicio
      </Link>
    </section>
  </main>
);

export default NotFound;
