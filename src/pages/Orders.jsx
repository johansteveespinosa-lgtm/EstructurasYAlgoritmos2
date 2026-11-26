import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package } from 'lucide-react';
import { getOrders } from '../services/orders';
import { formatPrice } from '../helpers/formatPrice';
import styles from './Orders.module.scss';

const statuses = {
    pending: 'Pendiente',
    processing: 'En proceso',
    completed: 'Completado',
    cancelled: 'Cancelado'
};

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;

        async function load() {
            const { data, error } = await getOrders();

            if (!active) return;

            if (error) setError(error.message);
            else setOrders(data ?? []);

            setLoading(false);
        }

        load();
        return () => { active = false; };
    }, []);

    return (
        <main className={`container ${styles.page}`}>
            <p className="text-muted">
                <Link to="/cuenta">Mi cuenta</Link> / Mis pedidos
            </p>

            <h1>Mis pedidos</h1>
            <p className="text-muted">
                Consulta el historial y estado de tus compras.
            </p>

            {loading && <p>Cargando pedidos...</p>}
            {error && <p role="alert">{error}</p>}

            {!loading && !error && !orders.length && (
                <section className={styles.empty}>
                    <Package size={65} />
                    <h2>Aún no tienes pedidos</h2>

                    <Link className="btn-primary" to="/catalogo">
                        Explorar catálogo
                    </Link>
                </section>
            )}

            <div className={styles.orders}>
                {orders.map(order => (
                    <article className={styles.order} key={order.id}>
                        <header>
                            <div>
                                <h3>Pedido #{order.id}</h3>
                                <p>
                                    {new Date(order.created_at).toLocaleString('es-CO')}
                                </p>
                            </div>

                            <span className={`${styles.status} ${styles[order.status] || ''}`}>
                                {statuses[order.status] || order.status}
                            </span>
                        </header>

                        {order.order_items?.map(item => (
                            <div className={styles.item} key={item.id}>
                                <Package size={24} />

                                <div>
                                    <strong>
                                        {item.products?.name || 'Producto'}
                                    </strong>
                                    <p>Cantidad: {item.quantity}</p>
                                </div>

                                <strong>
                                    {formatPrice(Number(item.unit_price) * item.quantity)}
                                </strong>
                            </div>
                        ))}

                        <footer>
                            <span>Total del pedido</span>
                            <strong>{formatPrice(order.total)}</strong>
                        </footer>
                    </article>
                ))}
            </div>
        </main>
    );
}
