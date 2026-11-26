class CartNode {
    constructor(product, quantity = 1) {
        this.product = product;
        this.quantity = quantity;
        this.next = null;
    }
}

export class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    find(id) {
        let current = this.head;

        while (current) {
            if (current.product.id === id) return current;
            current = current.next;
        }

        return null;
    }

    add(product, quantity = 1) {
        if (!Number.isInteger(quantity) || quantity < 1) return false;

        const existing = this.find(product.id);

        if (existing) {
            if (existing.quantity + quantity > product.stock) return false;
            existing.quantity += quantity;
            return true;
        }

        if (quantity > product.stock) return false;

        const node = new CartNode(product, quantity);

        if (!this.head) {
            this.head = node;
        } else {
            let current = this.head;

            while (current.next) {
                current = current.next;
            }

            current.next = node;
        }

        this.size++;
        return true;
    }

    remove(id) {
        let current = this.head;
        let previous = null;

        while (current) {
            if (current.product.id === id) {
                if (previous) previous.next = current.next;
                else this.head = current.next;

                this.size--;
                return true;
            }

            previous = current;
            current = current.next;
        }

        return false;
    }

    updateQuantity(id, quantity) {
        const node = this.find(id);

        if (!node || !Number.isInteger(quantity)) return false;
        if (quantity <= 0) return this.remove(id);
        if (quantity > node.product.stock) return false;

        node.quantity = quantity;
        return true;
    }

    toArray() {
        const items = [];
        let current = this.head;

        while (current) {
            items.push({
                product: current.product,
                quantity: current.quantity
            });

            current = current.next;
        }

        return items;
    }

    getTotal() {
        let total = 0;
        let current = this.head;

        while (current) {
            total += Number(current.product.price) * current.quantity;
            current = current.next;
        }

        return total;
    }

    getCount() {
        let count = 0;
        let current = this.head;

        while (current) {
            count += current.quantity;
            current = current.next;
        }

        return count;
    }

    clear() {
        this.head = null;
        this.size = 0;
    }
}

export default LinkedList;
