export class Graph {
  constructor() {
    this.adjacencyList = new Map();
  }

  // Add a vertex
  addVertex(vertex) {
    if (this.adjacencyList.has(vertex)) {
      return false;
    }

    this.adjacencyList.set(vertex, []);
    return true;
  }

  // Add an edge (undirected graph)
  addEdge(vertex1, vertex2) {
    if (
      !this.adjacencyList.has(vertex1) ||
      !this.adjacencyList.has(vertex2) ||
      vertex1 === vertex2
    ) {
      return false;
    }

    const neighbors1 = this.adjacencyList.get(vertex1);
    const neighbors2 = this.adjacencyList.get(vertex2);

    if (neighbors1.includes(vertex2)) {
      return false;
    }

    neighbors1.push(vertex2);
    neighbors2.push(vertex1);

    return true;
  }

  // Remove an edge
  removeEdge(vertex1, vertex2) {
    if (!this.adjacencyList.has(vertex1) || !this.adjacencyList.has(vertex2)) {
      return false;
    }

    const neighbors1 = this.adjacencyList.get(vertex1);
    const neighbors2 = this.adjacencyList.get(vertex2);

    if (!neighbors1.includes(vertex2)) {
      return false;
    }

    this.adjacencyList.set(
      vertex1,
      neighbors1.filter((vertex) => vertex !== vertex2),
    );

    this.adjacencyList.set(
      vertex2,
      neighbors2.filter((vertex) => vertex !== vertex1),
    );

    return true;
  }

  // Remove a vertex and all connected edges
  removeVertex(vertex) {
    if (!this.adjacencyList.has(vertex)) {
      return false;
    }

    const neighbors = [...this.adjacencyList.get(vertex)];

    for (const neighbor of neighbors) {
      this.removeEdge(vertex, neighbor);
    }

    this.adjacencyList.delete(vertex);

    return true;
  }

  // Get neighboring vertices
  getNeighbors(vertex) {
    if (!this.adjacencyList.has(vertex)) {
      return null;
    }

    return [...this.adjacencyList.get(vertex)];
  }

  // Breadth First Search
  bfs(startVertex) {
    if (!this.adjacencyList.has(startVertex)) {
      return [];
    }

    const visited = new Set([startVertex]);
    const queue = [startVertex];
    const result = [];

    while (queue.length > 0) {
      const current = queue.shift();
      result.push(current);

      for (const neighbor of this.adjacencyList.get(current)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    return result;
  }

  // Depth First Search
  dfs(startVertex) {
    if (!this.adjacencyList.has(startVertex)) {
      return [];
    }

    const visited = new Set();
    const result = [];

    const traverse = (vertex) => {
      visited.add(vertex);
      result.push(vertex);

      for (const neighbor of this.adjacencyList.get(vertex)) {
        if (!visited.has(neighbor)) {
          traverse(neighbor);
        }
      }
    };

    traverse(startVertex);

    return result;
  }

  // Get all vertices
  getVertices() {
    return [...this.adjacencyList.keys()];
  }

  // Get number of vertices
  size() {
    return this.adjacencyList.size;
  }

  // Check if graph is empty
  isEmpty() {
    return this.adjacencyList.size === 0;
  }

  // Clear graph
  clear() {
    this.adjacencyList.clear();
  }

  // Return adjacency list as an object
  toObject() {
    return Object.fromEntries(
      [...this.adjacencyList.entries()].map(([vertex, neighbors]) => [
        vertex,
        [...neighbors],
      ]),
    );
  }
}
