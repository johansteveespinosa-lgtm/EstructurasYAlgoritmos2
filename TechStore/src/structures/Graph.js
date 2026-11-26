export class Graph {
    constructor() {
        this.vertices = new Map();
        this.adjacency = new Map();
    }

    addVertex(product) {
        this.vertices.set(product.id, product);

        if (!this.adjacency.has(product.id)) {
            this.adjacency.set(product.id, new Set());
        }
    }

    addEdge(from, to) {
        if (!this.vertices.has(from) || !this.vertices.has(to)) {
            return false;
        }

        this.adjacency.get(from).add(to);
        this.adjacency.get(to).add(from);

        return true;
    }

    getNeighbors(id) {
        const neighbors = this.adjacency.get(id) ?? new Set();

        return [...neighbors].map(key => this.vertices.get(key));
    }

    bfs(start, limit = 6) {
        if (!this.vertices.has(start)) return [];

        const visited = new Set([start]);
        const queue = [start];
        const result = [];

        let index = 0;

        while (index < queue.length && result.length < limit) {
            const current = queue[index++];

            for (const neighbor of this.adjacency.get(current) ?? []) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push(neighbor);
                    result.push(this.vertices.get(neighbor));

                    if (result.length >= limit) break;
                }
            }
        }

        return result;
    }
}

export default Graph;
