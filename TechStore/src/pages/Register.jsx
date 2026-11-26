import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import AuthLayout from '../components/AuthLayout';
import styles from '../components/AuthLayout.module.scss';

export default function Register() {
    const { register } = useAuth();
    const navigate = useNavigate();

    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmation, setConfirmation] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');
        setSuccess('');

        if (fullName.trim().length < 3) {
            setError('Ingresa un nombre válido.');
            return;
        }

        if (password.length < 8 || !/[a-zA-Z]/.test(password) || !/\d/.test(password)) {
            setError('La contraseña debe tener mínimo 8 caracteres, una letra y un número.');
            return;
        }

        if (password !== confirmation) {
            setError('Las contraseñas no coinciden.');
            return;
        }

        setBusy(true);

        try {
            const { data, error } = await register(
                fullName.trim(),
                email.trim(),
                password
            );

            if (error) {
                setError(error.message);
            } else if (data.session) {
                navigate('/cuenta', { replace: true });
            } else {
                setSuccess('Revisa tu correo para confirmar tu cuenta y luego inicia sesión.');
            }
        } catch {
            setError('Error de conexión.');
        } finally {
            setBusy(false);
        }
    }

    return (
        <AuthLayout>
            <h2>Tu cuenta, nuevas posibilidades.</h2>
            <p>Regístrate y encuentra tu próximo equipo.</p>

            <form onSubmit={handleSubmit}>
                <label>
                    Nombre completo
                    <input
                        autoComplete="name"
                        placeholder="Tu nombre"
                        value={fullName}
                        onChange={e => setFullName(e.target.value)}
                        required
                    />
                </label>

                <label>
                    Correo electrónico
                    <input
                        type="email"
                        autoComplete="email"
                        placeholder="tu@correo.com"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                    />
                </label>

                <label>
                    Contraseña
                    <input
                        type="password"
                        autoComplete="new-password"
                        placeholder="Crea una contraseña segura"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                    />
                    <small>Mínimo 8 caracteres, una letra y un número.</small>
                </label>

                <label>
                    Confirmar contraseña
                    <input
                        type="password"
                        autoComplete="new-password"
                        placeholder="Repite tu contraseña"
                        value={confirmation}
                        onChange={e => setConfirmation(e.target.value)}
                        required
                    />
                </label>

                {error && <div role="alert" className={styles.error}>{error}</div>}
                {success && <div role="status" className={styles.success}>{success}</div>}

                <button className="btn-primary" disabled={busy}>
                    {busy ? 'Creando cuenta...' : 'Crear cuenta'}
                </button>
            </form>

            <div className={styles.bottom}>
                ¿Ya tienes una cuenta?{' '}
                <Link to="/login">Iniciar sesión</Link>
            </div>
        </AuthLayout>
    );
}
