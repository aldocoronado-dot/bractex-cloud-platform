import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, ShoppingBag, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const roleHome = {
  admin: '/admin',
  sales: '/sales',
  client: '/catalog'
};

const Shell = ({ eyebrow, title, children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/', { replace: true, state: { message: 'Sesion cerrada correctamente.' } });
  };

  return (
    <main className="min-h-screen bg-porcelain text-ink">
      <nav className="sticky top-0 z-20 border-b border-cocoa/10 bg-porcelain/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link to={roleHome[user.role]} className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-porcelain">
              <Sparkles size={18} />
            </span>
            <span>
              <span className="block font-display text-2xl font-bold leading-none tracking-wide">Bractex</span>
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-cocoa/60">Fashion ops</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-bold">{user.name}</p>
              <p className="text-xs uppercase tracking-[0.18em] text-cocoa/60">{user.branch?.name || 'Online'}</p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cocoa/15 bg-white text-cocoa transition hover:bg-ink hover:text-white"
              aria-label="Cerrar sesion"
            >
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </nav>

      <section className="border-b border-cocoa/10 bg-linen">
        <div className="fabric-grid mx-auto flex max-w-7xl flex-col gap-5 px-5 py-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.32em] text-clay">{eyebrow}</p>
            <h1 className="max-w-3xl font-display text-5xl font-bold leading-[0.95] text-ink md:text-7xl">{title}</h1>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-cocoa/10 bg-white px-4 py-2 text-sm font-semibold text-cocoa shadow-panel">
            <ShoppingBag size={17} />
            Bractex live showroom
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-8">{children}</section>
    </main>
  );
};

export default Shell;
