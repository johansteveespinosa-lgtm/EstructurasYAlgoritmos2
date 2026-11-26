import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserRound, Package, Headphones, LogOut, ShieldCheck } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import styles from './Account.module.scss';

export default function Account() {
    const { user, profile, isAdmin, logout } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    async function handleLogout() {
        const { error } = await logout();

        if (error) {
            setError(error.message);
            return;
        }

        navigate('/');
    }

    return (
        <main className={`container ${styles.account}`}>
            <p className="text-muted">Mi cuenta / Mi información</p>

            <h1>Hola, {profile?.full_name || 'cliente'}.</h1>
            <p className="text-muted">Administra tu cuenta y consulta tus compras.</p>

            <div className={styles.layout}>
                <aside className={styles.sidebar}>
                    <Link to="/cuenta"><UserRound /> Mi información</Link>
                    <Link to="/pedidos"><Package /> Mis pedidos</Link>
                    <Link to="/soporte"><Headphones /> Soporte</Link>

                    {isAdmin && (
                        <Link to="/admin"><ShieldCheck /> Administración</Link>
                    )}

                    <button onClick={handleLogout}>
                        <LogOut /> Cerrar sesión
                    </button>
                </aside>

                <section className={styles.panel}>
                    <h2>Información personal</h2>

                    <div>
                        <span>Nombre completo</span>
                        <strong>{profile?.full_name}</strong>
                    </div>

                    <div>
                        <span>Correo electrónico</span>
                        <strong>{user?.email}</strong>
                    </div>

                    <div>
                        <span>Tipo de cuenta</span>
                        <strong>{isAdmin ? 'Administrador' : 'Cliente'}</strong>
                    </div>

                    {error && <p role="alert">{error}</p>}
                </section>
            </div>
        </main>
    );
}
