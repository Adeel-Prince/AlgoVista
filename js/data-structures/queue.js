export class Queue {
  constructor() {
    this.items = [];
  }

  enqueue(value) {
    this.items.push(value);

    return {
      operation: "enqueue",
      value,
      queue: this.toArray(),
    };
  }

  dequeue() {
    if (this.isEmpty()) return null;

    const value = this.items.shift();

    return {
      operation: "dequeue",
      value,
      queue: this.toArray(),
    };
  }

  front() {
    return this.isEmpty() ? null : this.items[0];
  }

  rear() {
    return this.isEmpty() ? null : this.items[this.items.length - 1];
  }

  isEmpty() {
    return this.items.length === 0;
  }

  size() {
    return this.items.length;
  }

  clear() {
    this.items = [];
  }

  toArray() {
    return [...this.items];
  }
}
