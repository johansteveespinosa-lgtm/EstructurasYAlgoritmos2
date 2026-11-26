import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import AuthLayout from '../components/AuthLayout';
import styles from '../components/AuthLayout.module.scss';

export default function Login() {
    const { login, user, loading, isAdmin } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [show, setShow] = useState(false);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    async function handleSubmit(event) {
        event.preventDefault();
        setBusy(true);
        setError('');

        try {
            const { error } = await login(email.trim(), password);

            if (error) {
                setError('No fue posible iniciar sesión. Revisa tus datos y la confirmación de tu correo.');
            } else {
                navigate(location.state?.from || '/cuenta', { replace: true });
            }
        } catch {
            setError('Error de conexión. Intenta nuevamente.');
        } finally {
            setBusy(false);
        }
    }

    if (!loading && user) {
        return <Navigate to={isAdmin ? '/admin' : '/cuenta'} replace />;
    }

    return (
        <AuthLayout>
            <h2>Qué bueno verte de nuevo.</h2>
            <p>Inicia sesión para continuar con TechStore.</p>

            <form onSubmit={handleSubmit}>
                <label>
                    Correo electrónico
                    <input
                        type="email"
                        placeholder="tu@correo.com"
                        autoComplete="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                    />
                </label>

                <label>
                    Contraseña
                    <div className={styles.password}>
                        <input
                            type={show ? 'text' : 'password'}
                            autoComplete="current-password"
                            placeholder="Tu contraseña"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            required
                        />

                        <button type="button" onClick={() => setShow(!show)}>
                            {show ? 'Ocultar' : 'Mostrar'}
                        </button>
                    </div>
                </label>

                {error && <div role="alert" className={styles.error}>{error}</div>}

                <button className="btn-primary" disabled={busy}>
                    {busy ? 'Ingresando...' : 'Iniciar sesión'}
                </button>
            </form>

            <div className={styles.bottom}>
                ¿Es tu primera vez aquí?{' '}
                <Link to="/registro">Crear una cuenta</Link>
            </div>
        </AuthLayout>
    );
}
