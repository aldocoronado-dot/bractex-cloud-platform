import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loadingSession } = useAuth();
  const location = useLocation();

  if (loadingSession) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-porcelain text-ink">
        <p className="font-display text-4xl font-bold">Validando sesion Bractex...</p>
      </main>
    );
  }

  if (!user) {
    return (
      <Navigate
        to="/"
        replace
        state={{
          message: 'Necesitas autenticarte para continuar.',
          from: location.pathname
        }}
      />
    );
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <Navigate
        to="/"
        replace
        state={{ message: 'No tienes permisos para acceder a esa seccion.' }}
      />
    );
  }

  return children;
};

export default ProtectedRoute;
