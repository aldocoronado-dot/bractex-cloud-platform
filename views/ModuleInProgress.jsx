import React from 'react';
import { Link } from 'react-router-dom';
import { Scissors } from 'lucide-react';

const ModuleInProgress = () => (
  <main className="flex min-h-screen items-center justify-center bg-porcelain px-5 text-ink">
    <section className="max-w-2xl bg-white p-8 text-center shadow-fashion">
      <Scissors className="mx-auto text-clay" size={34} />
      <p className="mt-5 text-xs font-extrabold uppercase tracking-[0.34em] text-clay">Modulo en desarrollo</p>
      <h1 className="mt-3 font-display text-6xl font-bold leading-none">Estamos confeccionando esta experiencia.</h1>
      <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-cocoa/70">
        Este modulo queda reservado para el siguiente avance del sistema cloud Bractex.
      </p>
      <Link to="/" className="mt-7 inline-flex bg-ink px-6 py-4 text-sm font-bold text-white hover:bg-cocoa">
        Ir al acceso principal
      </Link>
    </section>
  </main>
);

export default ModuleInProgress;
