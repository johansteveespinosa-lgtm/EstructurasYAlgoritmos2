import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function UserRoutes() {
    const { user, profile, loading, error } = useAuth();
    const location = useLocation();

    if (loading) {
        return <main className="container">Verificando sesión...</main>;
    }

    if (!user) {
        return (
            <Navigate
                to="/login"
                state={{ from: location.pathname }}
                replace
            />
        );
    }

    if (error || !profile) {
        return <main className="container">No se pudo cargar tu perfil: {error}</main>;
    }

    return <Outlet />;
}
