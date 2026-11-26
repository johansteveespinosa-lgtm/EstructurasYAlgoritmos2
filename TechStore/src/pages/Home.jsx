import { Link } from 'react-router-dom';
import {
    ArrowRight, Laptop, Cpu, Mouse,
    Monitor, Headphones, HardDrive
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../hooks/useProducts';
import styles from './Home.module.scss';

const categories = [
    { name: 'Portátiles', value: 'Portatiles', icon: Laptop, description: 'Estudio, trabajo y gaming' },
    { name: 'Componentes', value: 'Componentes', icon: Cpu, description: 'Construye tu mejor versión' },
    { name: 'Periféricos', value: 'Perifericos', icon: Mouse, description: 'Precisión en cada movimiento' },
    { name: 'Monitores', value: 'Monitores', icon: Monitor, description: 'Una nueva perspectiva' },
    { name: 'Audio', value: 'Audio', icon: Headphones, description: 'Escucha cada detalle' },
    { name: 'Almacenamiento', value: 'Almacenamiento', icon: HardDrive, description: 'Espacio para tus ideas' }
];

export default function Home() {
    const { products, loading, error } = useProducts();
    const featured = products.filter(p => p.featured);

    return (
        <main className="container">
            <section className={styles.hero}>
                <div className={styles.heroText}>
                    <span>TU PRÓXIMO NIVEL EMPIEZA AQUÍ</span>
                    <h1>Potencia para todo lo que imaginas.</h1>
                    <p>
                        Computadores, componentes y accesorios
                        que llevan tus ideas más lejos.
                        Elige tecnología a tu medida.
                    </p>
                    <Link to="/catalogo" className="btn-primary">
                        Explorar catálogo <ArrowRight size={18} />
                    </Link>
                    <small>Equipos seleccionados. Rendimiento real.</small>
                </div>

                <div className={styles.heroImage}>
                    <Laptop size={270} strokeWidth={0.9} />
                </div>
            </section>

            <section className={styles.section}>
                <h2>Encuentra tu categoría</h2>
                <div className={styles.categories}>
                    {categories.map(category => {
                        const Icon = category.icon;

                        return (
                            <Link
                                key={category.value}
                                to={'/catalogo?categoria=' + encodeURIComponent(category.value)}
                                className={styles.category}
                            >
                                <div>
                                    <Icon size={27} />
                                    <h3>{category.name}</h3>
                                </div>
                                <p>{category.description}</p>
                            </Link>
                        );
                    })}
                </div>
            </section>

            <section className={styles.section}>
                <div className={styles.heading}>
                    <h2>Productos destacados</h2>
                    <Link to="/catalogo">Ver todos <ArrowRight size={17} /></Link>
                </div>

                {loading && <p>Cargando productos...</p>}
                {error && <p role="alert">{error}</p>}

                <div className={styles.products}>
                    {featured.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>
        </main>
    );
}
