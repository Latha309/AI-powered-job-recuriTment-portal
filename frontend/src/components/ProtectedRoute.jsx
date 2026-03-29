import { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function ProtectedRoute({ allowRoles }) {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div className="min-h-[calc(100vh-80px)] flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;

  if (allowRoles && !allowRoles.includes(user.role)) {
    return <div className="p-8 text-center text-red-600">Unauthorized role.</div>;
  }

  return <Outlet />;
}
