class TreeNode {
    constructor(product) {
        this.product = product;
        this.left = null;
        this.right = null;
    }
}

export class BinarySearchTree {
    constructor() {
        this.root = null;
    }

    insert(product) {
        const node = new TreeNode(product);

        if (!this.root) {
            this.root = node;
            return;
        }

        let current = this.root;

        while (true) {
            if (Number(product.price) < Number(current.product.price)) {
                if (!current.left) {
                    current.left = node;
                    return;
                }

                current = current.left;
            } else {
                if (!current.right) {
                    current.right = node;
                    return;
                }

                current = current.right;
            }
        }
    }

    inOrder(descending = false) {
        const result = [];

        function traverse(node) {
            if (!node) return;

            traverse(descending ? node.right : node.left);
            result.push(node.product);
            traverse(descending ? node.left : node.right);
        }

        traverse(this.root);
        return result;
    }

    searchRange(min, max) {
        const result = [];

        function search(node) {
            if (!node) return;

            const price = Number(node.product.price);

            if (price >= min) search(node.left);

            if (price >= min && price <= max) {
                result.push(node.product);
            }

            if (price <= max) search(node.right);
        }

        search(this.root);
        return result;
    }
}

export default BinarySearchTree;
