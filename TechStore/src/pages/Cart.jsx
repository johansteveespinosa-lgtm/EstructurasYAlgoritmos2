import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    ShoppingCart, Trash2, ArrowLeft,
    Minus, Plus, ShieldCheck, Package
} from 'lucide-react';

import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { formatPrice } from '../helpers/formatPrice';
import { createOrder } from '../services/orders';
import styles from './Cart.module.scss';

export default function Cart() {
    const {
        items,
        total,
        count,
        removeProduct,
        updateQuantity,
        clearCart
    } = useCart();

    const { user, loading } = useAuth();
    const navigate = useNavigate();

    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    async function checkout() {
        if (busy || loading) return;

        if (!user) {
            navigate('/login', {
                state: { from: '/carrito' }
            });
            return;
        }

        setBusy(true);
        setError('');

        try {
            const { data, error } = await createOrder(items);

            if (error) {
                setError(error.message);
                return;
            }

            clearCart();

            navigate(`/confirmacion/${data}`, {
                replace: true
            });
        } catch {
            setError('No se pudo completar el pedido.');
        } finally {
            setBusy(false);
        }
    }

    return (
        <main className={`container ${styles.cart}`}>
            <p className="text-muted">
                <Link to="/">Inicio</Link> / Mi carrito
            </p>

            <h1>Mi carrito de compras</h1>
            <p className="text-muted">{count} unidades en tu carrito</p>

            {!items.length ? (
                <section className={styles.empty}>
                    <ShoppingCart size={70} strokeWidth={1.2} />
                    <h2>Tu carrito está vacío</h2>
                    <p>Encuentra la tecnología que necesitas.</p>

                    <Link className="btn-primary" to="/catalogo">
                        Explorar catálogo
                    </Link>
                </section>
            ) : (
                <div className={styles.layout}>
                    <section className={styles.items}>
                        {items.map(({ product, quantity }) => (
                            <article key={product.id} className={styles.item}>
                                <Link
                                    className={styles.image}
                                    to={`/producto/${product.id}`}
                                >
                                    {product.image_url
                                        ? <img src={product.image_url} alt={product.name} />
                                        : <Package size={45} />
                                    }
                                </Link>

                                <div className={styles.info}>
                                    <Link to={`/producto/${product.id}`}>
                                        <h3>{product.name}</h3>
                                    </Link>

                                    <p>{formatPrice(product.price)} / unidad</p>

                                    <div className={styles.quantity}>
                                        <button
                                            aria-label="Reducir cantidad"
                                            disabled={quantity <= 1 || busy}
                                            onClick={() => updateQuantity(product.id, quantity - 1)}
                                        >
                                            <Minus size={16} />
                                        </button>

                                        <span>{quantity}</span>

                                        <button
                                            aria-label="Aumentar cantidad"
                                            disabled={quantity >= product.stock || busy}
                                            onClick={() => updateQuantity(product.id, quantity + 1)}
                                        >
                                            <Plus size={16} />
                                        </button>
                                    </div>
                                </div>

                                <div className={styles.itemTotal}>
                                    <strong>
                                        {formatPrice(Number(product.price) * quantity)}
                                    </strong>

                                    <button
                                        aria-label="Eliminar producto"
                                        disabled={busy}
                                        onClick={() => removeProduct(product.id)}
                                    >
                                        <Trash2 size={19} />
                                    </button>
                                </div>
                            </article>
                        ))}

                        <Link className={styles.back} to="/catalogo">
                            <ArrowLeft size={18} /> Seguir comprando
                        </Link>
                    </section>

                    <aside className={styles.summary}>
                        <h2>Resumen del pedido</h2>

                        <div className={styles.line}>
                            <span>Subtotal</span>
                            <strong>{formatPrice(total)}</strong>
                        </div>

                        <div className={styles.line}>
                            <span>Envío simulado</span>
                            <strong>$0</strong>
                        </div>

                        <div className={styles.total}>
                            <span>Total</span>
                            <strong>{formatPrice(total)}</strong>
                        </div>

                        {error && (
                            <p role="alert" className={styles.error}>
                                {error}
                            </p>
                        )}

                        <button
                            className="btn-primary"
                            disabled={busy || loading}
                            onClick={checkout}
                        >
                            {busy
                                ? 'Procesando pedido...'
                                : user
                                    ? 'Confirmar pedido'
                                    : 'Iniciar sesión para comprar'}
                        </button>

                        <div className={styles.notice}>
                            <ShieldCheck size={22} />
                            Compra simulada. No se realizarán cobros reales.
                        </div>
                    </aside>
                </div>
            )}
        </main>
    );
}
