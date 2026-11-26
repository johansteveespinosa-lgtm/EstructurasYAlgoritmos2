class QueueNode {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

export class Queue {
    constructor() {
        this.front = null;
        this.rear = null;
        this.size = 0;
    }

    enqueue(value) {
        const node = new QueueNode(value);

        if (!this.rear) {
            this.front = node;
            this.rear = node;
        } else {
            this.rear.next = node;
            this.rear = node;
        }

        this.size++;
    }

    dequeue() {
        if (!this.front) return null;

        const value = this.front.value;
        this.front = this.front.next;

        if (!this.front) this.rear = null;

        this.size--;
        return value;
    }

    peek() {
        return this.front?.value ?? null;
    }

    isEmpty() {
        return this.size === 0;
    }

    toArray() {
        const values = [];
        let current = this.front;

        while (current) {
            values.push(current.value);
            current = current.next;
        }

        return values;
    }
}

export default Queue;
