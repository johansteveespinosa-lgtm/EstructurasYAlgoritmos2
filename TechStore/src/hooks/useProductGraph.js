import { useEffect, useState, useMemo } from 'react';
import { supabase } from '../services/supabase';
import { Graph } from '../structures';

export function useProductGraph(products) {
    const [relations, setRelations] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        let active = true;

        async function load() {
            const { data, error } = await supabase
                .from('product_relations')
                .select('*');

            if (!active) return;

            if (error) setError(error.message);
            else setRelations(data ?? []);
        }

        load();

        return () => { active = false; };
    }, []);

    const graph = useMemo(() => {
        const result = new Graph();

        products.forEach(product => result.addVertex(product));

        relations.forEach(relation => {
            result.addEdge(
                relation.product_id,
                relation.related_product_id
            );
        });

        return result;
    }, [products, relations]);

    return { graph, error };
}
