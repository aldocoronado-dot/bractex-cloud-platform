import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, KeyRound, Lock, Mail, ShieldCheck, Store, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const roleOptions = [
  { value: 'client', label: 'Log in as Client', icon: UserRound },
  { value: 'sales', label: 'Log in as Sales/Branch', icon: Store },
  { value: 'admin', label: 'Log in as Administrator', icon: ShieldCheck }
];

const redirectByRole = {
  admin: '/admin',
  sales: '/sales',
  client: '/catalog'
};

const Login = () => {
  const { login, recoverPassword, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const routeMessage = location.state?.message;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('client');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(routeMessage || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showRecovery, setShowRecovery] = useState(false);
  const [recoveryEmail, setRecoveryEmail] = useState('');

  const selectedRole = useMemo(() => roleOptions.find((option) => option.value === role), [role]);

  useEffect(() => {
    if (user) {
      navigate(redirectByRole[user.role], { replace: true });
    }
  }, [navigate, user]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');
    setIsSubmitting(true);

    try {
      const loggedUser = await login(email, password, role);
      setSuccess(`Bienvenida, ${loggedUser.name}. Acceso validado.`);
      navigate(redirectByRole[loggedUser.role], { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRecovery = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    try {
      const data = await recoverPassword(recoveryEmail);
      setSuccess(data.token ? `Token de recuperacion demo: ${data.token}` : 'Si el correo existe, recibiras instrucciones de recuperacion.');
      setShowRecovery(false);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="grid min-h-screen bg-porcelain text-ink lg:grid-cols-[1.08fr_0.92fr]">
      <section className="fashion-texture relative hidden min-h-screen overflow-hidden lg:block">
        <div className="absolute inset-x-10 bottom-10">
          <p className="mb-5 max-w-xl font-display text-7xl font-bold leading-[0.9] text-white">
            Gestion con porte de pasarela.
          </p>
          <div className="grid max-w-2xl grid-cols-3 gap-3">
            {['Elegancia', 'Confianza', 'Control'].map((item) => (
              <div key={item} className="border border-white/25 bg-white/12 p-4 text-white backdrop-blur-md">
                <p className="text-xs font-bold uppercase tracking-[0.24em]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="flex min-h-screen items-center justify-center px-5 py-10">
        <div className="w-full max-w-[480px]">
          <div className="mb-9">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.34em] text-clay">Bractex</p>
            <h1 className="font-display text-6xl font-bold leading-[0.92]">Fashion business management</h1>
            <p className="mt-4 max-w-sm text-sm leading-6 text-cocoa/70">
              Ingresa con el tipo de acceso asignado para administrar ventas, sedes o compras de cliente.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-xs font-extrabold uppercase tracking-[0.2em] text-cocoa">
                Tipo de acceso
              </label>
              <div className="grid gap-2">
                {roleOptions.map(({ value, label, icon: Icon }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRole(value)}
                    className={`flex items-center justify-between border px-4 py-3 text-left transition ${
                      role === value
                        ? 'border-ink bg-ink text-white shadow-panel'
                        : 'border-cocoa/12 bg-white text-cocoa hover:border-cocoa/35'
                    }`}
                  >
                    <span className="flex items-center gap-3 text-sm font-bold">
                      <Icon size={18} />
                      {label}
                    </span>
                    {role === value && <CheckCircle2 size={18} />}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-xs font-extrabold uppercase tracking-[0.2em] text-cocoa">
                Email
              </label>
              <div className="flex items-center border border-cocoa/12 bg-white px-4 focus-within:border-ink">
                <Mail className="text-cocoa/50" size={18} />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="tu@email.com"
                  required
                  className="h-12 w-full bg-transparent px-3 text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-xs font-extrabold uppercase tracking-[0.2em] text-cocoa">
                Contrasena
              </label>
              <div className="flex items-center border border-cocoa/12 bg-white px-4 focus-within:border-ink">
                <Lock className="text-cocoa/50" size={18} />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Ingresa tu clave"
                  required
                  className="h-12 w-full bg-transparent px-3 text-sm outline-none"
                />
              </div>
            </div>

            {(error || success) && (
              <div className={`border px-4 py-3 text-sm font-semibold ${error ? 'border-red-200 bg-red-50 text-red-700' : 'border-sage/25 bg-white text-sage'}`}>
                {error || success}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-between bg-ink px-5 py-4 text-sm font-extrabold uppercase tracking-[0.18em] text-white transition hover:bg-cocoa"
            >
              {isSubmitting ? 'Validando acceso...' : `Entrar como ${selectedRole?.label.replace('Log in as ', '')}`}
              <ArrowRight size={18} />
            </button>
          </form>

          <button
            type="button"
            onClick={() => setShowRecovery((current) => !current)}
            className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-cocoa hover:text-ink"
          >
            <KeyRound size={16} />
            Recuperar contrasena
          </button>

          {showRecovery && (
            <form onSubmit={handleRecovery} className="mt-4 border border-cocoa/10 bg-white p-4 shadow-panel">
              <label className="mb-2 block text-xs font-extrabold uppercase tracking-[0.2em] text-cocoa">
                Correo de recuperacion
              </label>
              <input
                type="email"
                value={recoveryEmail}
                onChange={(event) => setRecoveryEmail(event.target.value)}
                required
                placeholder="correo@bractex.com"
                className="mb-3 w-full border border-cocoa/12 px-4 py-3 text-sm outline-none focus:border-ink"
              />
              <button className="w-full bg-cocoa px-4 py-3 text-sm font-bold text-white hover:bg-ink">
                Generar recuperacion
              </button>
            </form>
          )}

          <div className="mt-7 border-t border-cocoa/10 pt-6">
            <p className="text-sm text-cocoa/70">La creacion publica de cuentas solo esta disponible para clientes.</p>
            <Link
              to="/register"
              className="mt-3 inline-flex w-full items-center justify-center border border-cocoa/15 bg-white px-5 py-4 text-sm font-bold text-cocoa transition hover:border-ink hover:text-ink"
            >
              Crear cuenta de cliente
            </Link>
          </div>

          <div className="mt-8 grid gap-1 text-xs text-cocoa/60">
            <p>Credenciales demo:</p>
            <p>Admin: admin@bractex.com / 
                
            </p>
            <p>Ventas: arequipa@bractex.com / Arequipa2026</p>
            <p>Cliente: cliente@bractex.com / Cliente2026</p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Login;
