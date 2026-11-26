import { useState, useEffect } from 'react';
import { LinkedList } from '../structures';
import { CartContext } from './CartContext';

function restoreCart() {
    const list = new LinkedList();

    try {
        const saved = JSON.parse(
            localStorage.getItem('techstore-cart') || '[]'
        );

        saved.forEach(item => {
            list.add(item.product, item.quantity);
        });
    } catch {
        return new LinkedList();
    }

    return list;
}

export default function CartProvider({ children }) {
    const [list, setList] = useState(restoreCart);

    const items = list.toArray();
    const total = list.getTotal();
    const count = list.getCount();

    useEffect(() => {
        localStorage.setItem(
            'techstore-cart',
            JSON.stringify(list.toArray())
        );
    }, [list]);

    function cloneList() {
        const next = new LinkedList();

        list.toArray().forEach(item => {
            next.add(item.product, item.quantity);
        });

        return next;
    }

    function addProduct(product, quantity = 1) {
        const next = cloneList();
        const success = next.add(product, quantity);

        if (success) setList(next);

        return success;
    }

    function removeProduct(id) {
        const next = cloneList();
        next.remove(id);
        setList(next);
    }

    function updateQuantity(id, quantity) {
        const next = cloneList();
        const success = next.updateQuantity(id, quantity);

        if (success) setList(next);

        return success;
    }

    function clearCart() {
        setList(new LinkedList());
    }

    return (
        <CartContext.Provider value={{
            items,
            total,
            count,
            addProduct,
            removeProduct,
            updateQuantity,
            clearCart
        }}>
            {children}
        </CartContext.Provider>
    );
}
