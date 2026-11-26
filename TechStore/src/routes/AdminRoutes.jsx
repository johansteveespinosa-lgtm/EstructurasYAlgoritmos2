import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function AdminRoutes() {
    const { user, isAdmin, loading } = useAuth();

    if (loading) {
        return <main className="container">Verificando permisos...</main>;
    }

    if (!user) return <Navigate to="/login" replace />;
    if (!isAdmin) return <Navigate to="/cuenta" replace />;

    return <Outlet />;
}
