import { useEffect, useState } from 'react';
import { supabase } from './services/supabase';

function App() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadProducts = async () => {
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .order('id');

            if (error) {
                setError(error.message);
                console.error(error);
            } else {
                setProducts(data);
            }

            setLoading(false);
        };

        loadProducts();
    }, []);

    return (
        <div style={{ padding: '30px' }}>
            <h1>TechStore</h1>

            {loading && <p>Cargando productos...</p>}

            {error && <p>Error: {error}</p>}

            {!loading && !error && (
                <>
                    <h2>Conexión exitosa con Supabase</h2>
                    <p>Productos encontrados: {products.length}</p>

                    {products.map(product => (
                        <div key={product.id}>
                            <h3>{product.name}</h3>
                            <p>
                                Precio: ${Number(product.price)
                                    .toLocaleString('es-CO')}
                            </p>
                            <p>Stock: {product.stock}</p>
                            <hr />
                        </div>
                    ))}
                </>
            )}
        </div>
    );
}

export default App;