import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, UserRound, Menu, X } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { useProducts } from '../hooks/useProducts';
import { useProductStructures } from '../hooks/useProductStructures';
import { formatPrice } from '../helpers/formatPrice';
import styles from './Navbar.module.scss';

export default function Navbar() {
    const [search, setSearch] = useState('');
    const [open, setOpen] = useState(false);
    const [focused, setFocused] = useState(false);
    const navigate = useNavigate();
    const { user, isAdmin } = useAuth();
    const { count } = useCart();

    const { products } = useProducts();
    const { trie } = useProductStructures(products);

    const suggestions = useMemo(
        () => trie.search(search, 5),
        [trie, search]
    );

    function handleSearch(event) {
        event.preventDefault();
        navigate('/catalogo?q=' + encodeURIComponent(search.trim()));
        setFocused(false);
        setOpen(false);
    }

    return (
        <header>
            <div className={styles.banner}>
                Tecnología a tu alcance · Proyecto académico
            </div>

            <div className={`container ${styles.navbar}`}>
                <Link to="/" className={styles.logo}>
                    Tech<span>Store</span>
                </Link>

                <form className={styles.search} onSubmit={handleSearch}>
                    <Search size={22} />

                    <input
                        aria-label="Buscar productos"
                        placeholder="Busca tu próxima actualización"
                        value={search}
                        onChange={e => {
                            setSearch(e.target.value);
                            setFocused(true);
                        }}
                        onFocus={() => setFocused(true)}
                        onBlur={() => setFocused(false)}
                        onKeyDown={e => {
                            if (e.key === 'Escape') setFocused(false);
                        }}
                    />

                    {focused && search.trim() && (
                        <div className={styles.suggestions}>
                            {suggestions.length ? suggestions.map(product => (
                                <Link
                                    key={product.id}
                                    to={`/producto/${product.id}`}
                                    onMouseDown={e => e.preventDefault()}
                                    onClick={() => {
                                        setSearch('');
                                        setFocused(false);
                                    }}
                                >
                                    <span>{product.name}</span>
                                    <strong>{formatPrice(product.price)}</strong>
                                </Link>
                            )) : <p>Sin coincidencias</p>}
                        </div>
                    )}
                </form>

                <button
                    className={styles.menu}
                    aria-label="Abrir menú"
                    aria-expanded={open}
                    onClick={() => setOpen(!open)}
                >
                    {open ? <X /> : <Menu />}
                </button>

                <nav className={`${styles.links} ${open ? styles.open : ''}`}>
                    <Link onClick={() => setOpen(false)} to="/catalogo">Catálogo</Link>
                    <Link onClick={() => setOpen(false)} to="/soporte">Soporte</Link>
                    <Link onClick={() => setOpen(false)} to={user ? (isAdmin ? '/admin' : '/cuenta') : '/login'}>
                        <UserRound size={21} /> {isAdmin ? 'Administración' : 'Mi cuenta'}
                    </Link>
                    <Link onClick={() => setOpen(false)} to="/carrito">
                        <ShoppingCart size={21} /> Carrito {count > 0 && <span className={styles.cartCount}>{count}</span>}
                    </Link>
                </nav>
            </div>
        </header>
    );
}


