class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

export class LinkedList {
  constructor() {
    this.head = null;
    this.length = 0;
  }

  // Insert at the beginning
  prepend(value) {
    const node = new Node(value);
    node.next = this.head;
    this.head = node;
    this.length++;

    return {
      operation: "prepend",
      value,
      list: this.toArray(),
    };
  }

  // Insert at the end
  append(value) {
    const node = new Node(value);

    if (!this.head) {
      this.head = node;
    } else {
      let current = this.head;

      while (current.next) {
        current = current.next;
      }

      current.next = node;
    }

    this.length++;

    return {
      operation: "append",
      value,
      list: this.toArray(),
    };
  }

  // Insert at a specific index
  insertAt(index, value) {
    if (index < 0 || index > this.length) {
      return null;
    }

    if (index === 0) {
      return this.prepend(value);
    }

    const node = new Node(value);
    let current = this.head;

    for (let i = 0; i < index - 1; i++) {
      current = current.next;
    }

    node.next = current.next;
    current.next = node;
    this.length++;

    return {
      operation: "insertAt",
      value,
      index,
      list: this.toArray(),
    };
  }

  // Remove from the beginning
  removeFirst() {
    if (!this.head) return null;

    const value = this.head.value;
    this.head = this.head.next;
    this.length--;

    return {
      operation: "removeFirst",
      value,
      list: this.toArray(),
    };
  }

  // Remove from the end
  removeLast() {
    if (!this.head) return null;

    if (!this.head.next) {
      const value = this.head.value;
      this.head = null;
      this.length--;

      return {
        operation: "removeLast",
        value,
        list: this.toArray(),
      };
    }

    let current = this.head;

    while (current.next.next) {
      current = current.next;
    }

    const value = current.next.value;
    current.next = null;
    this.length--;

    return {
      operation: "removeLast",
      value,
      list: this.toArray(),
    };
  }

  // Remove at a specific index
  removeAt(index) {
    if (index < 0 || index >= this.length) {
      return null;
    }

    if (index === 0) {
      return this.removeFirst();
    }

    let current = this.head;

    for (let i = 0; i < index - 1; i++) {
      current = current.next;
    }

    const value = current.next.value;
    current.next = current.next.next;
    this.length--;

    return {
      operation: "removeAt",
      value,
      index,
      list: this.toArray(),
    };
  }

  // Search for a value
  search(value) {
    let current = this.head;
    let index = 0;

    while (current) {
      if (current.value === value) {
        return index;
      }

      current = current.next;
      index++;
    }

    return -1;
  }

  // Get value at an index
  getAt(index) {
    if (index < 0 || index >= this.length) {
      return null;
    }

    let current = this.head;

    for (let i = 0; i < index; i++) {
      current = current.next;
    }

    return current.value;
  }

  // Check if list is empty
  isEmpty() {
    return this.length === 0;
  }

  // Return list size
  size() {
    return this.length;
  }

  // Remove all nodes
  clear() {
    this.head = null;
    this.length = 0;
  }

  // Convert linked list to array
  toArray() {
    const result = [];
    let current = this.head;

    while (current) {
      result.push(current.value);
      current = current.next;
    }

    return result;
  }
}
