import { Link } from 'react-router-dom';

export default function Placeholder({ title }) {
    return (
        <main className="container" style={{ padding: '60px 0' }}>
            <h1>{title}</h1>
            <p className="text-muted" style={{ margin: '20px 0' }}>
                Esta sección está en desarrollo.
            </p>
            <Link className="btn-primary" to="/">Volver al inicio</Link>
        </main>
    );
}
