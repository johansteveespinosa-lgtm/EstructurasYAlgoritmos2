export default class MaxHeap {
  constructor() {
    this.heap = [];
  }

  insert(song) {
    this.heap.push(song);
    this.bubbleUp();
  }

  bubbleUp() {
    let index = this.heap.length - 1;

    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);

      if (this.heap[parent].plays >= this.heap[index].plays) break;

      [this.heap[parent], this.heap[index]] =
        [this.heap[index], this.heap[parent]];

      index = parent;
    }
  }

  extractMax() {
    if (this.heap.length === 0) return null;
    if (this.heap.length === 1) return this.heap.pop();

    const max = this.heap[0];
    this.heap[0] = this.heap.pop();
    this.sinkDown();

    return max;
  }

  sinkDown() {
    let index = 0;

    while (true) {
      const left = 2 * index + 1;
      const right = 2 * index + 2;
      let largest = index;

      if (left < this.heap.length &&
          this.heap[left].plays > this.heap[largest].plays) {
        largest = left;
      }

      if (right < this.heap.length &&
          this.heap[right].plays > this.heap[largest].plays) {
        largest = right;
      }

      if (largest === index) break;

      [this.heap[index], this.heap[largest]] =
        [this.heap[largest], this.heap[index]];

      index = largest;
    }
  }

  getTop(limit = 5) {
    const copy = new MaxHeap();
    copy.heap = [...this.heap];

    const results = [];

    while (copy.heap.length && results.length < limit) {
      results.push(copy.extractMax());
    }

    return results;
  }
}
