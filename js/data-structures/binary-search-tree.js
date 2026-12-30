class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

export class BinarySearchTree {
  constructor() {
    this.root = null;
    this.length = 0;
  }

  // Insert a value
  insert(value) {
    if (this.search(value)) return false;

    const node = new TreeNode(value);

    if (!this.root) {
      this.root = node;
      this.length++;
      return true;
    }

    let current = this.root;

    while (true) {
      if (value < current.value) {
        if (!current.left) {
          current.left = node;
          break;
        }

        current = current.left;
      } else {
        if (!current.right) {
          current.right = node;
          break;
        }

        current = current.right;
      }
    }

    this.length++;
    return true;
  }

  // Search for a value
  search(value) {
    let current = this.root;

    while (current) {
      if (current.value === value) return true;

      current = value < current.value ? current.left : current.right;
    }

    return false;
  }

  // Find minimum value
  findMin() {
    if (!this.root) return null;

    let current = this.root;

    while (current.left) {
      current = current.left;
    }

    return current.value;
  }

  // Find maximum value
  findMax() {
    if (!this.root) return null;

    let current = this.root;

    while (current.right) {
      current = current.right;
    }

    return current.value;
  }

  // Inorder: Left → Root → Right
  inorder() {
    const result = [];

    const traverse = (node) => {
      if (!node) return;

      traverse(node.left);
      result.push(node.value);
      traverse(node.right);
    };

    traverse(this.root);
    return result;
  }

  // Preorder: Root → Left → Right
  preorder() {
    const result = [];

    const traverse = (node) => {
      if (!node) return;

      result.push(node.value);
      traverse(node.left);
      traverse(node.right);
    };

    traverse(this.root);
    return result;
  }

  // Postorder: Left → Right → Root
  postorder() {
    const result = [];

    const traverse = (node) => {
      if (!node) return;

      traverse(node.left);
      traverse(node.right);
      result.push(node.value);
    };

    traverse(this.root);
    return result;
  }

  // Delete a value
  delete(value) {
    let deleted = false;

    const removeNode = (node, value) => {
      if (!node) return null;

      if (value < node.value) {
        node.left = removeNode(node.left, value);
      } else if (value > node.value) {
        node.right = removeNode(node.right, value);
      } else {
        deleted = true;

        // No left child
        if (!node.left) return node.right;

        // No right child
        if (!node.right) return node.left;

        // Two children: find inorder successor
        let successor = node.right;

        while (successor.left) {
          successor = successor.left;
        }

        node.value = successor.value;
        node.right = removeNode(node.right, successor.value);
      }

      return node;
    };

    this.root = removeNode(this.root, value);

    if (deleted) {
      this.length--;
    }

    return deleted;
  }

  // Get total number of nodes
  size() {
    return this.length;
  }

  // Check if tree is empty
  isEmpty() {
    return this.length === 0;
  }

  // Remove all nodes
  clear() {
    this.root = null;
    this.length = 0;
  }
}
