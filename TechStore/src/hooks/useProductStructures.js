import { useMemo } from 'react';
import { BinarySearchTree, Trie } from '../structures';

export function useProductStructures(products) {
    return useMemo(() => {
        const tree = new BinarySearchTree();
        const trie = new Trie();

        products.forEach(product => {
            tree.insert(product);
            trie.insertProduct(product);
        });

        return { tree, trie };
    }, [products]);
}
