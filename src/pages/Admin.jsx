import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
    LayoutDashboard, Package, ShoppingBag,
    MessageCircle, Plus, Pencil, Trash2,
    DollarSign, Clock, RefreshCw, LogOut
} from 'lucide-react';

import { useAuth } from '../hooks/useAuth';
import { Queue } from '../structures';
import { adminService } from '../services/admin';
import { formatPrice } from '../helpers/formatPrice';
import styles from './Admin.module.scss';

const emptyProduct = {
    name: '',
    description: '',
    price: '',
    stock: '',
    category_id: '',
    image_url: '',
    featured: false
};

const statuses = {
    pending: 'Pendiente',
    processing: 'En proceso',
    completed: 'Completado',
    cancelled: 'Cancelado'
};

export default function Admin() {
    const { profile, logout } = useAuth();

    const [tab, setTab] = useState('dashboard');
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const [notice, setNotice] = useState('');
    const [editor, setEditor] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState(emptyProduct);

    async function load() {
        setLoading(true);
        setError('');

        try {
            const results = await Promise.all([
                adminService.products(),
                adminService.categories(),
                adminService.orders()
            ]);

            const failed = results.find(result => result.error);

            if (failed) throw failed.error;

            setProducts(results[0].data ?? []);
            setCategories(results[1].data ?? []);
            setOrders(results[2].data ?? []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        load();
    }, []);

    const queue = useMemo(() => {
        const result = new Queue();

        orders
            .filter(order => order.status === 'pending')
            .sort((a, b) =>
                new Date(a.created_at) - new Date(b.created_at) ||
                a.id - b.id
            )
            .forEach(order => result.enqueue(order));

        return result;
    }, [orders]);

    const pending = queue.toArray();
    const nextOrder = queue.peek();

    const revenue = orders
        .filter(order => order.status === 'completed')
        .reduce((sum, order) => sum + Number(order.total), 0);

    function openEditor(product = null) {
        setEditingId(product?.id ?? null);

        setForm(product ? {
            name: product.name,
            description: product.description || '',
            price: product.price,
            stock: product.stock,
            category_id: product.category_id || '',
            image_url: product.image_url || '',
            featured: Boolean(product.featured)
        } : { ...emptyProduct });

        setEditor(true);
        setError('');
        setNotice('');
    }

    function changeField(name, value) {
        setForm(previous => ({
            ...previous,
            [name]: value
        }));
    }

    async function saveProduct(event) {
        event.preventDefault();
        if (busy) return;

        setBusy(true);
        setError('');
        setNotice('');

        try {
            const product = {
                name: form.name.trim(),
                description: form.description.trim(),
                price: Number(form.price),
                stock: Number(form.stock),
                category_id: Number(form.category_id),
                image_url: form.image_url.trim() || null,
                featured: form.featured
            };

            const { error } = await adminService.saveProduct(
                product, editingId
            );

            if (error) throw error;

            setEditor(false);
            setNotice(editingId
                ? 'Producto actualizado correctamente.'
                : 'Producto creado correctamente.');

            await load();
        } catch (err) {
            setError(err.message);
        } finally {
            setBusy(false);
        }
    }

    async function removeProduct(product) {
        if (busy) return;

        if (!window.confirm(`Eliminar ${product.name}?`)) return;

        setBusy(true);
        setError('');
        setNotice('');

        try {
            const { data, error } =
                await adminService.deleteProduct(product.id);

            if (error) throw error;

            if (!data?.length) {
                throw new Error('No se pudo eliminar el producto.');
            }

            setNotice('Producto eliminado.');
            await load();
        } catch (err) {
            setError(
                err.code === '23503'
                    ? 'El producto pertenece a pedidos existentes y no puede eliminarse.'
                    : err.message
            );
        } finally {
            setBusy(false);
        }
    }

    async function processNext() {
        if (!nextOrder || busy) return;

        setBusy(true);
        setError('');
        setNotice('');

        try {
            // Copia de la cola para ejecutar dequeue sin mutar React.
            const processingQueue = new Queue();

            pending.forEach(order =>
                processingQueue.enqueue(order)
            );

            const order = processingQueue.dequeue();

            const { error } = await adminService.updateOrder(
                order.id, 'processing', 'pending'
            );

            if (error) throw error;

            setNotice(`Pedido #${order.id} enviado a procesamiento mediante FIFO.`);
            await load();
        } catch (err) {
            await load();
            setError(err.message);
        } finally {
            setBusy(false);
        }
    }

    async function completeOrder(order) {
        if (busy) return;

        setBusy(true);
        setError('');
        setNotice('');

        try {
            const { error } = await adminService.updateOrder(
                order.id, 'completed', 'processing'
            );

            if (error) throw error;

            setNotice(`Pedido #${order.id} completado.`);
            await load();
        } catch (err) {
            setError(err.message);
        } finally {
            setBusy(false);
        }
    }

    function changeTab(value) {
        setTab(value);
        setEditor(false);
        setError('');
        setNotice('');
    }

    return (
        <main className={`container ${styles.admin}`}>
            <aside className={styles.sidebar}>
                <h2>Tech<span>Store</span></h2>
                <p>Panel administrativo</p>

                <button
                    className={tab === 'dashboard' ? styles.active : ''}
                    onClick={() => changeTab('dashboard')}
                >
                    <LayoutDashboard /> Dashboard
                </button>

                <button
                    className={tab === 'products' ? styles.active : ''}
                    onClick={() => changeTab('products')}
                >
                    <Package /> Productos
                </button>

                <button
                    className={tab === 'orders' ? styles.active : ''}
                    onClick={() => changeTab('orders')}
                >
                    <ShoppingBag /> Pedidos
                </button>

                <Link to="/soporte">
                    <MessageCircle /> Mensajes
                </Link>

                <Link to="/">Volver a la tienda</Link>

                <button onClick={logout}>
                    <LogOut /> Cerrar sesión
                </button>
            </aside>

            <section className={styles.content}>
                <header className={styles.heading}>
                    <div>
                        <p className="text-muted">Administración / {tab}</p>
                        <h1>
                            {tab === 'dashboard' && 'Panel de control'}
                            {tab === 'products' && 'Gestión de productos'}
                            {tab === 'orders' && 'Gestión de pedidos'}
                        </h1>
                        <p className="text-muted">
                            Bienvenido, {profile?.full_name}.
                        </p>
                    </div>

                    <button
                        className={styles.secondary}
                        disabled={loading || busy}
                        onClick={load}
                    >
                        <RefreshCw size={17} /> Actualizar
                    </button>
                </header>

                {loading && <p>Cargando información...</p>}
                {error && <p role="alert" className={styles.error}>{error}</p>}
                {notice && <p role="status" className={styles.notice}>{notice}</p>}

                {tab === 'dashboard' && (
                    <>
                        <div className={styles.stats}>
                            <article>
                                <Package />
                                <p>Total productos</p>
                                <strong>{products.length}</strong>
                            </article>

                            <article>
                                <ShoppingBag />
                                <p>Total pedidos</p>
                                <strong>{orders.length}</strong>
                            </article>

                            <article>
                                <Clock />
                                <p>Pedidos pendientes</p>
                                <strong>{pending.length}</strong>
                            </article>

                            <article>
                                <DollarSign />
                                <p>Ventas simuladas completadas</p>
                                <strong>{formatPrice(revenue)}</strong>
                            </article>
                        </div>

                        <section className={styles.panel}>
                            <h2>Inventario bajo</h2>

                            {products.filter(p => p.stock <= 5).length === 0 &&
                                <p className="text-muted">
                                    No hay productos con inventario bajo.
                                </p>
                            }

                            {products.filter(p => p.stock <= 5).map(p => (
                                <div className={styles.stockRow} key={p.id}>
                                    <span>{p.name}</span>
                                    <strong>{p.stock} unidades</strong>
                                </div>
                            ))}
                        </section>

                        <section className={styles.panel}>
                            <h2>Resumen de pedidos</h2>

                            {Object.entries(statuses).map(([key, label]) => (
                                <div className={styles.stockRow} key={key}>
                                    <span>{label}</span>
                                    <strong>
                                        {orders.filter(o => o.status === key).length}
                                    </strong>
                                </div>
                            ))}
                        </section>
                    </>
                )}

                {tab === 'products' && (
                    <>
                        <div className={styles.toolbar}>
                            <p>{products.length} productos registrados</p>

                            <button
                                className="btn-primary"
                                onClick={() => openEditor()}
                            >
                                <Plus size={18} /> Nuevo producto
                            </button>
                        </div>

                        {editor && (
                            <section className={styles.panel}>
                                <h2>
                                    {editingId ? 'Editar producto' : 'Nuevo producto'}
                                </h2>

                                <form className={styles.form} onSubmit={saveProduct}>
                                    <label>
                                        Nombre
                                        <input
                                            required
                                            value={form.name}
                                            onChange={e => changeField('name', e.target.value)}
                                        />
                                    </label>

                                    <label>
                                        Categoría
                                        <select
                                            required
                                            value={form.category_id}
                                            onChange={e => changeField('category_id', e.target.value)}
                                        >
                                            <option value="">Seleccionar</option>

                                            {categories.map(c => (
                                                <option key={c.id} value={c.id}>
                                                    {c.name}
                                                </option>
                                            ))}
                                        </select>
                                    </label>

                                    <label>
                                        Precio COP
                                        <input
                                            type="number"
                                            min="0"
                                            step="1"
                                            required
                                            value={form.price}
                                            onChange={e => changeField('price', e.target.value)}
                                        />
                                    </label>

                                    <label>
                                        Inventario
                                        <input
                                            type="number"
                                            min="0"
                                            step="1"
                                            required
                                            value={form.stock}
                                            onChange={e => changeField('stock', e.target.value)}
                                        />
                                    </label>

                                    <label className={styles.full}>
                                        Descripción
                                        <textarea
                                            rows="4"
                                            value={form.description}
                                            onChange={e => changeField('description', e.target.value)}
                                        />
                                    </label>

                                    <label className={styles.full}>
                                        URL de imagen
                                        <input
                                            type="url"
                                            value={form.image_url}
                                            onChange={e => changeField('image_url', e.target.value)}
                                        />
                                    </label>

                                    <label className={styles.check}>
                                        <input
                                            type="checkbox"
                                            checked={form.featured}
                                            onChange={e => changeField('featured', e.target.checked)}
                                        />
                                        Producto destacado
                                    </label>

                                    <div className={styles.formActions}>
                                        <button
                                            type="button"
                                            className={styles.secondary}
                                            onClick={() => setEditor(false)}
                                        >
                                            Cancelar
                                        </button>

                                        <button className="btn-primary" disabled={busy}>
                                            Guardar producto
                                        </button>
                                    </div>
                                </form>
                            </section>
                        )}

                        <div className={styles.tableWrap}>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Producto</th>
                                        <th>Categoría</th>
                                        <th>Precio</th>
                                        <th>Stock</th>
                                        <th>Acciones</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {products.map(product => (
                                        <tr key={product.id}>
                                            <td>{product.name}</td>
                                            <td>{product.categories?.name}</td>
                                            <td>{formatPrice(product.price)}</td>
                                            <td>{product.stock}</td>
                                            <td>
                                                <div className={styles.actions}>
                                                    <button
                                                        aria-label="Editar"
                                                        onClick={() => openEditor(product)}
                                                    >
                                                        <Pencil size={17} />
                                                    </button>

                                                    <button
                                                        aria-label="Eliminar"
                                                        disabled={busy}
                                                        onClick={() => removeProduct(product)}
                                                    >
                                                        <Trash2 size={17} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}

                {tab === 'orders' && (
                    <>
                        <section className={styles.panel}>
                            <h2>Cola de procesamiento FIFO</h2>
                            <p className="text-muted">
                                Primero en entrar, primero en salir.
                            </p>

                            <div className={styles.queue}>
                                {pending.map((order, index) => (
                                    <div key={order.id} className={styles.queueItem}>
                                        <small>Posición {index + 1}</small>
                                        <strong>#{order.id}</strong>
                                        <span>{formatPrice(order.total)}</span>
                                    </div>
                                ))}

                                {!pending.length && (
                                    <p>No hay pedidos pendientes.</p>
                                )}
                            </div>

                            <button
                                className="btn-primary"
                                disabled={!nextOrder || busy || loading}
                                onClick={processNext}
                            >
                                {nextOrder
                                    ? `Procesar siguiente pedido #${nextOrder.id}`
                                    : 'Cola vacía'}
                            </button>
                        </section>

                        <div className={styles.tableWrap}>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Pedido</th>
                                        <th>Fecha</th>
                                        <th>Total</th>
                                        <th>Estado</th>
                                        <th>Acción</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {orders.map(order => (
                                        <tr key={order.id}>
                                            <td>#{order.id}</td>
                                            <td>
                                                {new Date(order.created_at).toLocaleString('es-CO')}
                                            </td>
                                            <td>{formatPrice(order.total)}</td>
                                            <td>
                                                <span className={`${styles.status} ${styles[order.status] || ''}`}>
                                                    {statuses[order.status]}
                                                </span>
                                            </td>
                                            <td>
                                                {order.status === 'processing' ? (
                                                    <button
                                                        className={styles.secondary}
                                                        disabled={busy}
                                                        onClick={() => completeOrder(order)}
                                                    >
                                                        Completar
                                                    </button>
                                                ) : '-'}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}
            </section>
        </main>
    );
}
