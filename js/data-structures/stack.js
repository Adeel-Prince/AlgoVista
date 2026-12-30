/**
 * AlgoVista - Stack Data Structure
 * Follows LIFO (Last In, First Out).
 */

export class Stack {
  constructor() {
    this.items = [];
  }

  push(value) {
    this.items.push(value);

    return {
      operation: "push",
      value,
      stack: this.toArray(),
    };
  }

  pop() {
    if (this.isEmpty()) {
      return null;
    }

    const value = this.items.pop();

    return {
      operation: "pop",
      value,
      stack: this.toArray(),
    };
  }

  peek() {
    if (this.isEmpty()) {
      return null;
    }

    return this.items[this.items.length - 1];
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
