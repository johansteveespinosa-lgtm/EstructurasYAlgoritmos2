class TrieNode {
    constructor() {
        this.children = new Map();
        this.products = [];
    }
}

export class Trie {
    constructor() {
        this.root = new TrieNode();
    }

    normalize(text) {
        return String(text)
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .trim();
    }

    insert(word, product) {
        let current = this.root;

        for (const char of this.normalize(word)) {
            if (!current.children.has(char)) {
                current.children.set(char, new TrieNode());
            }

            current = current.children.get(char);
        }

        current.products.push(product);
    }

    insertProduct(product) {
        const name = this.normalize(product.name);
        const terms = new Set([name, ...name.split(/\s+/)]);

        for (const term of terms) {
            if (term) this.insert(term, product);
        }
    }

    search(prefix, limit = 10) {
        let current = this.root;
        const normalized = this.normalize(prefix);

        if (!normalized) return [];

        for (const char of normalized) {
            if (!current.children.has(char)) return [];
            current = current.children.get(char);
        }

        const result = new Map();

        function collect(node) {
            for (const product of node.products) {
                if (result.size >= limit) return;
                result.set(product.id, product);
            }

            for (const child of node.children.values()) {
                if (result.size >= limit) return;
                collect(child);
            }
        }

        collect(current);
        return [...result.values()];
    }
}

export default Trie;
