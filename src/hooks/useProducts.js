import { useEffect, useState } from 'react';
import { supabase } from '../services/supabase';

export function useProducts() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let active = true;

        async function load() {
            const { data, error } = await supabase
                .from('products')
                .select('*, categories(name)')
                .order('id');

            if (!active) return;

            if (error) setError(error.message);
            else setProducts(data ?? []);

            setLoading(false);
        }

        load();
        return () => { active = false; };
    }, []);

    return { products, loading, error };
}
