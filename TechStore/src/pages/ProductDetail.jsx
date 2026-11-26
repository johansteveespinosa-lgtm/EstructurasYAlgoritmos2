import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Laptop, Cpu, Mouse, Monitor, Headphones, HardDrive, ShoppingCart } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { useProducts } from '../hooks/useProducts';
import { useProductGraph } from '../hooks/useProductGraph';
import { formatPrice } from '../helpers/formatPrice';
import ProductCard from '../components/ProductCard';
import styles from './ProductDetail.module.scss';

const icons = {
    Portatiles: Laptop,
    Componentes: Cpu,
    Perifericos: Mouse,
    Monitores: Monitor,
    Audio: Headphones,
    Almacenamiento: HardDrive
};

export default function ProductDetail() {
    const { id } = useParams();
    const { addProduct } = useCart();
    const [feedback, setFeedback] = useState('');
    const { products, loading, error } = useProducts();
    const { graph, error: graphError } = useProductGraph(products);
    const [quantity, setQuantity] = useState(1);

    const product = products.find(p => String(p.id) === id);

    if (loading) return <main className="container">Cargando...</main>;
    if (error) return <main className="container">{error}</main>;
    if (!product) return <main className="container">Producto no encontrado.</main>;

    const Icon = icons[product.categories?.name] || Cpu;
    const related = graph.bfs(product.id, 3);
    const selectedQuantity = Math.min(quantity, product.stock);

    return (
        <main className={`container ${styles.detail}`}>
            <p className={styles.breadcrumb}>
                <Link to="/">Inicio</Link> / <Link to="/catalogo">Catálogo</Link> / {product.name}
            </p>

            <section className={styles.layout}>
                <div className={styles.image}>
                    {product.image_url
                        ? <img src={product.image_url} alt={product.name} />
                        : <Icon size={240} strokeWidth={1} />
                    }
                </div>

                <div className={styles.info}>
                    <span className="text-accent">
                        {product.categories?.name?.toUpperCase()}
                    </span>

                    <h1>{product.name}</h1>
                    <p className="text-muted">{product.description}</p>

                    <strong className={styles.price}>
                        {formatPrice(product.price)}
                    </strong>

                    <p className="text-muted">COP · Compra simulada</p>

                    <p className={styles.stock}>
                        {product.stock > 0
                            ? `Disponible · ${product.stock} unidades`
                            : 'Producto agotado'}
                    </p>

                    <div className={styles.actions}>
                        <div className={styles.quantity}>
                            <button
                                disabled={selectedQuantity <= 1}
                                onClick={() => setQuantity(selectedQuantity - 1)}
                            >-</button>

                            <span>{selectedQuantity}</span>

                            <button
                                disabled={selectedQuantity >= product.stock}
                                onClick={() => setQuantity(selectedQuantity + 1)}
                            >+</button>
                        </div>

                        <button className="btn-primary" disabled={product.stock <= 0} onClick={() => setFeedback(addProduct(product, selectedQuantity) ? "Producto agregado al carrito." : "No hay suficiente stock.")}>
                            <ShoppingCart size={19} />
                            Agregar al carrito
                        </button>
                    </div>

                    <small className="text-muted">
                        {feedback}
                    </small>
                </div>
            </section>

            <section className={styles.specifications}>
                <h2>Información del producto</h2>
                <p>{product.description}</p>
                <p>Categoría: {product.categories?.name}</p>
                <p>Unidades disponibles: {product.stock}</p>
            </section>

            <section className={styles.related}>
                <h2>Completa tu equipo</h2>

                {graphError && <p role="alert">{graphError}</p>}

                {!graphError && !related.length && (
                    <p className="text-muted">No hay recomendaciones disponibles.</p>
                )}

                <div className={styles.grid}>
                    {related.map(item => (
                        <ProductCard key={item.id} product={item} />
                    ))}
                </div>
            </section>
        </main>
    );
}

