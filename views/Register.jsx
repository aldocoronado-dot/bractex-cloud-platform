import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Lock, Mail, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { registerClient } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');

  const updateForm = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (form.password.length < 8) {
      setError('La contrasena debe tener al menos 8 caracteres.');
      return;
    }

    if (form.password !== form.confirm) {
      setError('Las contrasenas no coinciden.');
      return;
    }

    try {
      await registerClient(form.name, form.email, form.password);
      navigate('/', {
        replace: true,
        state: { message: 'Cuenta de cliente creada. Ya puedes iniciar sesion.' }
      });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="grid min-h-screen bg-porcelain text-ink lg:grid-cols-[0.92fr_1.08fr]">
      <section className="flex min-h-screen items-center justify-center px-5 py-10">
        <div className="w-full max-w-[470px]">
          <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-cocoa hover:text-ink">
            <ArrowLeft size={17} />
            Volver al ingreso
          </Link>

          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.34em] text-clay">Cliente Bractex</p>
          <h1 className="font-display text-6xl font-bold leading-[0.92]">Crea tu cuenta privada</h1>
          <p className="mt-4 text-sm leading-6 text-cocoa/70">
            El registro publico habilita solo acceso de cliente. Administradores y sedes se crean internamente.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="flex items-center border border-cocoa/12 bg-white px-4 focus-within:border-ink">
              <UserRound className="text-cocoa/50" size={18} />
              <input
                type="text"
                value={form.name}
                onChange={(event) => updateForm('name', event.target.value)}
                placeholder="Nombre completo"
                required
                className="w-full bg-transparent px-3 py-4 text-sm outline-none"
              />
            </div>

            <div className="flex items-center border border-cocoa/12 bg-white px-4 focus-within:border-ink">
              <Mail className="text-cocoa/50" size={18} />
              <input
                type="email"
                value={form.email}
                onChange={(event) => updateForm('email', event.target.value)}
                placeholder="correo@cliente.com"
                required
                className="w-full bg-transparent px-3 py-4 text-sm outline-none"
              />
            </div>

            <div className="flex items-center border border-cocoa/12 bg-white px-4 focus-within:border-ink">
              <Lock className="text-cocoa/50" size={18} />
              <input
                type="password"
                value={form.password}
                onChange={(event) => updateForm('password', event.target.value)}
                placeholder="Contrasena"
                required
                className="w-full bg-transparent px-3 py-4 text-sm outline-none"
              />
            </div>

            <div className="flex items-center border border-cocoa/12 bg-white px-4 focus-within:border-ink">
              <Lock className="text-cocoa/50" size={18} />
              <input
                type="password"
                value={form.confirm}
                onChange={(event) => updateForm('confirm', event.target.value)}
                placeholder="Confirmar contrasena"
                required
                className="w-full bg-transparent px-3 py-4 text-sm outline-none"
              />
            </div>

            {error && <div className="border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</div>}

            <button
              type="submit"
              className="flex w-full items-center justify-between bg-ink px-5 py-4 text-sm font-extrabold uppercase tracking-[0.18em] text-white transition hover:bg-cocoa"
            >
              Crear cuenta cliente
              <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </section>

      <section className="fashion-texture hidden min-h-screen items-end p-10 lg:flex">
        <div className="max-w-xl text-white">
          <p className="font-display text-7xl font-bold leading-[0.9]">Tu estilo, tus pedidos, tu showroom.</p>
          <p className="mt-5 max-w-md text-sm leading-6 text-white/80">
            Bractex conecta catalogo, disponibilidad y compras en una experiencia sobria, calida y pensada para moda.
          </p>
        </div>
      </section>
    </main>
  );
};

export default Register;
