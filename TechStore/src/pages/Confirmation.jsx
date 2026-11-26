import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle, Package } from 'lucide-react';
import { supabase } from '../services/supabase';
import { formatPrice } from '../helpers/formatPrice';
import styles from './Confirmation.module.scss';

export default function Confirmation() {
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;

        async function load() {
            const { data, error } = await supabase
                .from('orders')
                .select('*')
                .eq('id', id)
                .single();

            if (!active) return;

            if (error) setError('No se encontró el pedido.');
            else setOrder(data);

            setLoading(false);
        }

        load();
        return () => { active = false; };
    }, [id]);

    if (loading) {
        return <main className="container">Cargando pedido...</main>;
    }

    if (error) {
        return <main className="container">{error}</main>;
    }

    return (
        <main className={`container ${styles.page}`}>
            <section className={styles.card}>
                <CheckCircle size={85} strokeWidth={1.5} />

                <h1>¡Pedido registrado!</h1>

                <p>
                    Tu compra simulada se registró correctamente.
                    Gracias por elegir TechStore.
                </p>

                <div className={styles.details}>
                    <span>Número de pedido</span>
                    <strong>#{order.id}</strong>

                    <span>Total registrado</span>
                    <strong>{formatPrice(order.total)}</strong>

                    <span>Estado</span>
                    <strong>Pendiente</strong>
                </div>

                <div className={styles.actions}>
                    <Link className="btn-primary" to="/pedidos">
                        <Package size={18} /> Ver mis pedidos
                    </Link>

                    <Link to="/catalogo">Seguir comprando</Link>
                </div>
            </section>
        </main>
    );
}
