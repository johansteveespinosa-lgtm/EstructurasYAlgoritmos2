import { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { useProductStructures } from '../hooks/useProductStructures';
import { formatPrice } from '../helpers/formatPrice';
import ProductCard from '../components/ProductCard';
import styles from './Catalog.module.scss';

const PAGE_SIZE = 6;

export default function Catalog() {
    const { products, loading, error } = useProducts();
    const { tree, trie } = useProductStructures(products);
    const [params, setParams] = useSearchParams();

    const category = params.get('categoria') || '';
    const query = params.get('q') || '';

    const [maxPrice, setMaxPrice] = useState(6000000);
    const [order, setOrder] = useState('asc');
    const [page, setPage] = useState(1);
    const [showFilters, setShowFilters] = useState(false);

    const categories = [...new Set(
        products.map(p => p.categories?.name).filter(Boolean)
    )];

    useEffect(() => {
        setPage(1);
    }, [category, query, maxPrice, order]);

    const filtered = useMemo(() => {
        const range = tree.searchRange(0, maxPrice);
        const allowed = new Set(range.map(p => p.id));

        const matches = query.trim()
            ? new Set(trie.search(query, products.length).map(p => p.id))
            : null;

        return tree.inOrder(order === 'desc').filter(product =>
            allowed.has(product.id) &&
            (!category || product.categories?.name === category) &&
            (!matches || matches.has(product.id))
        );
    }, [tree, trie, category, query, maxPrice, order, products.length]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const currentPage = Math.min(page, totalPages);

    const visible = filtered.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE
    );

    function changeCategory(value) {
        const next = new URLSearchParams(params);

        if (value) next.set('categoria', value);
        else next.delete('categoria');

        setParams(next);
    }

    function clearFilters() {
        setParams({});
        setMaxPrice(6000000);
        setOrder('asc');
        setPage(1);
    }

    return (
        <main className={`container ${styles.catalog}`}>
            <p className={styles.breadcrumb}>
                <Link to="/">Inicio</Link> / Catálogo
            </p>

            <h1>Encuentra tu próxima actualización</h1>
            <p className="text-muted">
                Tecnología para cada forma de crear, trabajar y jugar.
            </p>

            <div className={styles.layout}>
                <button
                    className={styles.mobileFilter}
                    onClick={() => setShowFilters(!showFilters)}
                >
                    {showFilters ? 'Ocultar filtros' : 'Mostrar filtros'}
                </button>

                <aside className={`${styles.filters} ${showFilters ? styles.open : ''}`}>
                    <div className={styles.filterHeading}>
                        <h2>Filtros</h2>
                        <button onClick={clearFilters}>Limpiar</button>
                    </div>

                    <h3>Categoría</h3>

                    {['', ...categories].map(name => (
                        <label key={name} className={styles.option}>
                            <input
                                type="radio"
                                name="category"
                                checked={category === name}
                                onChange={() => changeCategory(name)}
                            />
                            {name || 'Todos los productos'}
                        </label>
                    ))}

                    <h3>Precio máximo (COP)</h3>

                    <input
                        className={styles.range}
                        type="range"
                        min="0"
                        max="6000000"
                        step="50000"
                        value={maxPrice}
                        onChange={e => setMaxPrice(Number(e.target.value))}
                    />

                    <div className={styles.priceRange}>
                        <span>$0</span>
                        <span>{formatPrice(maxPrice)}</span>
                    </div>
                </aside>

                <section>
                    <div className={styles.toolbar}>
                        <span className="text-muted">
                            {filtered.length} productos
                        </span>

                        <select
                            value={order}
                            onChange={e => setOrder(e.target.value)}
                            aria-label="Ordenar productos"
                        >
                            <option value="asc">Precio: menor a mayor</option>
                            <option value="desc">Precio: mayor a menor</option>
                        </select>
                    </div>

                    {query && (
                        <p className={styles.query}>
                            Resultados para: "{query}"
                        </p>
                    )}

                    {loading && <p>Cargando productos...</p>}
                    {error && <p role="alert">{error}</p>}

                    {!loading && !error && !filtered.length && (
                        <p>No encontramos productos con estos filtros.</p>
                    )}

                    <div className={styles.grid}>
                        {visible.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    {totalPages > 1 && (
                        <div className={styles.pagination}>
                            {Array.from({ length: totalPages }, (_, index) => (
                                <button
                                    key={index}
                                    className={currentPage === index + 1 ? styles.active : ''}
                                    onClick={() => {
                                        setPage(index + 1);
                                        window.scrollTo({ top: 0, behavior: 'smooth' });
                                    }}
                                >
                                    {index + 1}
                                </button>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}
