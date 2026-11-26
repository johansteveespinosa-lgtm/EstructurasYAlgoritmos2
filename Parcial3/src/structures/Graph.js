export default class Graph {
  constructor() {
    this.adjacencyList = new Map();
  }

  addVertex(song) {
    if (!this.adjacencyList.has(song)) {
      this.adjacencyList.set(song, new Set());
    }
  }

  addEdge(songA, songB) {
    this.addVertex(songA);
    this.addVertex(songB);

    this.adjacencyList.get(songA).add(songB);
    this.adjacencyList.get(songB).add(songA);
  }

  getRecommendations(song) {
    return [...(this.adjacencyList.get(song) || [])];
  }
}
