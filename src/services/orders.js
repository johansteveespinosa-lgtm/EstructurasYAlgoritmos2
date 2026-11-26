import { supabase } from './supabase';

export async function createOrder(items) {
    return supabase.rpc('create_order', {
        p_items: items.map(item => ({
            product_id: item.product.id,
            quantity: item.quantity
        }))
    });
}

export async function getOrders() {
    return supabase
        .from('orders')
        .select(`
            *,
            order_items (
                id,
                quantity,
                unit_price,
                products (name, image_url)
            )
        `)
        .order('created_at', { ascending: false });
}
