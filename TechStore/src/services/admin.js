import { supabase } from './supabase';

export const adminService = {
    products() {
        return supabase.from('products')
            .select('*, categories(name)')
            .order('id');
    },

    categories() {
        return supabase.from('categories')
            .select('*')
            .order('name');
    },

    orders() {
        return supabase.from('orders')
            .select('*')
            .order('created_at', { ascending: true })
            .order('id', { ascending: true });
    },

    saveProduct(product, id) {
        if (id) {
            return supabase.from('products')
                .update(product).eq('id', id).select().single();
        }

        return supabase.from('products')
            .insert(product).select().single();
    },

    deleteProduct(id) {
        return supabase.from('products')
            .delete().eq('id', id).select('id');
    },

    updateOrder(id, status, previousStatus) {
        return supabase.from('orders')
            .update({ status })
            .eq('id', id)
            .eq('status', previousStatus)
            .select().single();
    }
};
