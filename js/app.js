import { sortingAlgorithms } from "./algorithms/sorting.js";
import { searchingAlgorithms } from "./algorithms/searching.js";
import { Stack } from "./data-structures/stack.js";
import { Queue } from "./data-structures/queue.js";
import { LinkedList } from "./data-structures/linked-list.js";
import { BinarySearchTree } from "./data-structures/binary-search-tree.js";
import { Graph } from "./data-structures/graph.js";
// ========================================
// ALGOVISTA - SORTING VISUALIZER
// ========================================

const elements = {
  algorithm: document.getElementById("sorting-algorithm"),
  arraySize: document.getElementById("array-size"),
  arraySizeValue: document.getElementById("array-size-value"),
  visualization: document.getElementById("array-visualization"),

  generate: document.getElementById("generate-array"),
  start: document.getElementById("start-sort"),
  pause: document.getElementById("pause-sort"),
  next: document.getElementById("next-step"),
  reset: document.getElementById("reset-sort"),

  speed: document.getElementById("sorting-speed"),

  comparisons: document.getElementById("comparison-count"),
  swaps: document.getElementById("swap-count"),
  elementCount: document.getElementById("element-count"),

  timeComplexity: document.getElementById("time-complexity"),
  spaceComplexity: document.getElementById("space-complexity"),
};

// ========================================
// STATE
// ========================================

let originalArray = [];
let currentArray = [];

let sortingSteps = [];
let currentStep = 0;

let comparisonCount = 0;
let swapCount = 0;

let sortedIndices = new Set();
let activeIndices = [];
let activeType = "";

let animationTimer = null;
let isRunning = false;

// ========================================
// COMPLEXITY INFORMATION
// ========================================

const complexityData = {
  bubble: {
    time: "O(n²)",
    space: "O(1)",
  },

  selection: {
    time: "O(n²)",
    space: "O(1)",
  },

  insertion: {
    time: "O(n²)",
    space: "O(1)",
  },

  merge: {
    time: "O(n log n)",
    space: "O(n)",
  },

  quick: {
    time: "O(n log n) average",
    space: "O(log n) average",
  },
};

function updateComplexity() {
  const selected = elements.algorithm.value;
  const complexity = complexityData[selected];

  elements.timeComplexity.textContent = complexity.time;
  elements.spaceComplexity.textContent = complexity.space;
}

// ========================================
// ARRAY GENERATION
// ========================================

function generateRandomArray(size) {
  return Array.from(
    { length: size },
    () => Math.floor(Math.random() * 90) + 10,
  );
}

// ========================================
// VISUALIZATION RENDERING
// ========================================

function renderArray() {
  elements.visualization.innerHTML = "";

  if (!currentArray.length) {
    elements.visualization.innerHTML =
      '<p class="empty-state">No elements available.</p>';
    return;
  }

  const maxValue = Math.max(...currentArray);

  currentArray.forEach((value, index) => {
    const bar = document.createElement("div");

    bar.className = "array-bar";

    const height = (value / maxValue) * 90;

    bar.style.height = `${height}%`;

    // Determine bar state
    if (activeIndices.includes(index)) {
      if (activeType === "pivot") {
        bar.classList.add("pivot");
      } else if (activeType === "swap") {
        bar.classList.add("swapping");
      } else {
        bar.classList.add("comparing");
      }
    } else if (sortedIndices.has(index)) {
      bar.classList.add("sorted");
    }

    const label = document.createElement("span");

    label.className = "bar-value";
    label.textContent = value;

    bar.appendChild(label);
    elements.visualization.appendChild(bar);
  });
}

// ========================================
// STATISTICS
// ========================================

function updateStatistics() {
  elements.comparisons.textContent = comparisonCount;
  elements.swaps.textContent = swapCount;
  elements.elementCount.textContent = currentArray.length;
}

// ========================================
// BUTTON STATES
// ========================================

function updateControls() {
  elements.start.disabled = isRunning;
  elements.pause.disabled = !isRunning;

  const finished = currentStep >= sortingSteps.length;

  elements.next.disabled = isRunning || finished;
}

// ========================================
// RESET SORTING STATE
// ========================================

function resetSortingState() {
  stopAnimation();

  currentStep = 0;

  comparisonCount = 0;
  swapCount = 0;

  sortedIndices.clear();
  activeIndices = [];
  activeType = "";

  currentArray = [...originalArray];

  updateStatistics();
  renderArray();
  updateControls();
}

// ========================================
// STOP ANIMATION
// ========================================

function stopAnimation() {
  if (animationTimer !== null) {
    clearInterval(animationTimer);
    animationTimer = null;
  }

  isRunning = false;
  updateControls();
}

// ========================================
// PREPARE SORTING STEPS
// ========================================

function prepareSorting() {
  const selectedAlgorithm = elements.algorithm.value;

  const algorithm = sortingAlgorithms[selectedAlgorithm];

  sortingSteps = algorithm([...originalArray]);

  currentStep = 0;

  comparisonCount = 0;
  swapCount = 0;

  sortedIndices.clear();

  activeIndices = [];
  activeType = "";

  currentArray = [...originalArray];

  updateStatistics();
  renderArray();
  updateControls();
}

// ========================================
// PROCESS NEXT STEP
// ========================================

function processNextStep() {
  if (currentStep >= sortingSteps.length) {
    stopAnimation();

    activeIndices = [];
    activeType = "";

    renderArray();
    return;
  }

  const step = sortingSteps[currentStep];

  currentArray = [...step.array];

  activeIndices = step.indices || [];
  activeType = step.type;

  // Count comparisons
  if (step.type === "compare") {
    comparisonCount++;
  }

  // Count actual swaps
  if (step.type === "swap") {
    swapCount++;
  }

  // Maintain sorted positions
  if (step.type === "sorted") {
    step.indices?.forEach((index) => {
      sortedIndices.add(index);
    });
  }

  currentStep++;

  updateStatistics();
  renderArray();

  if (currentStep >= sortingSteps.length) {
    stopAnimation();

    activeIndices = [];
    activeType = "";

    renderArray();
  }

  updateControls();
}

// ========================================
// ANIMATION SPEED
// ========================================

function getAnimationDelay() {
  const speed = Number(elements.speed.value);

  return 1100 - speed * 90;
}

// ========================================
// START SORTING
// ========================================

function startSorting() {
  if (isRunning) return;

  if (currentStep >= sortingSteps.length) {
    resetSortingState();
    prepareSorting();
  }

  isRunning = true;
  updateControls();

  animationTimer = setInterval(processNextStep, getAnimationDelay());
}

// ========================================
// PAUSE SORTING
// ========================================

function pauseSorting() {
  stopAnimation();
}

// ========================================
// GENERATE NEW ARRAY
// ========================================

function handleGenerateArray() {
  stopAnimation();

  const size = Number(elements.arraySize.value);

  originalArray = generateRandomArray(size);

  prepareSorting();
}

// ========================================
// EVENT LISTENERS
// ========================================

// Algorithm selection
elements.algorithm.addEventListener("change", () => {
  updateComplexity();
  prepareSorting();
});

// Array size
elements.arraySize.addEventListener("input", () => {
  elements.arraySizeValue.textContent = elements.arraySize.value;

  elements.elementCount.textContent = elements.arraySize.value;
});

elements.arraySize.addEventListener("change", handleGenerateArray);

// Generate new array
elements.generate.addEventListener("click", handleGenerateArray);

// Start
elements.start.addEventListener("click", startSorting);

// Pause
elements.pause.addEventListener("click", pauseSorting);

// Next step
elements.next.addEventListener("click", () => {
  if (isRunning) return;

  processNextStep();
});

// Reset
elements.reset.addEventListener("click", resetSortingState);

// ========================================
// INITIALIZATION
// ========================================

function initializeVisualizer() {
  originalArray = generateRandomArray(Number(elements.arraySize.value));

  currentArray = [...originalArray];

  updateComplexity();
  updateStatistics();
  renderArray();
  prepareSorting();
}

initializeVisualizer();

console.log("AlgoVista Sorting Visualizer initialized.");
console.log("Available algorithms:", Object.keys(sortingAlgorithms));

// ========================================
// ALGOVISTA - SEARCHING VISUALIZER
// ========================================

const searchUI = {
  algorithm: document.getElementById("search-algorithm"),
  target: document.getElementById("search-target"),
  size: document.getElementById("search-array-size"),
  sizeValue: document.getElementById("search-array-size-value"),

  visualization: document.getElementById("search-visualization"),

  generate: document.getElementById("generate-search-array"),
  start: document.getElementById("start-search"),
  pause: document.getElementById("pause-search"),
  next: document.getElementById("next-search-step"),
  reset: document.getElementById("reset-search"),
  speed: document.getElementById("search-speed"),

  comparisons: document.getElementById("search-comparisons"),
  result: document.getElementById("search-result"),
  count: document.getElementById("search-element-count"),

  time: document.getElementById("search-time-complexity"),
  space: document.getElementById("search-space-complexity"),
};

// ========================================
// SEARCHING STATE
// ========================================

let searchOriginalArray = [];
let searchCurrentArray = [];
let searchSteps = [];

let searchStepIndex = 0;
let searchComparisonCount = 0;

let searchTimer = null;
let searchRunning = false;

let searchActiveIndices = [];
let searchActiveType = "";
let searchFoundIndex = -1;

// ========================================
// COMPLEXITY
// ========================================

const searchComplexities = {
  linear: {
    time: "O(n)",
    space: "O(1)",
  },
  binary: {
    time: "O(log n)",
    space: "O(1)",
  },
  rotated: {
    time: "O(log n)",
    space: "O(1)",
  },
};

function updateSearchComplexity() {
  const data = searchComplexities[searchUI.algorithm.value];

  searchUI.time.textContent = data.time;
  searchUI.space.textContent = data.space;
}

// ========================================
// ARRAY GENERATION
// ========================================

function generateSearchArray() {
  const size = Number(searchUI.size.value);
  const algorithm = searchUI.algorithm.value;

  let array = [];

  if (algorithm === "linear") {
    array = Array.from(
      { length: size },
      () => Math.floor(Math.random() * 90) + 10,
    );
  } else {
    // Unique sorted values for binary search
    array = Array.from({ length: size }, (_, index) => (index + 1) * 5);

    if (algorithm === "rotated") {
      const rotation = Math.floor(Math.random() * size);

      array = [...array.slice(rotation), ...array.slice(0, rotation)];
    }
  }

  return array;
}

// ========================================
// RENDER ARRAY
// ========================================

function renderSearchArray() {
  searchUI.visualization.innerHTML = "";

  searchCurrentArray.forEach((value, index) => {
    const bar = document.createElement("div");

    bar.className = "array-bar";

    const maxValue = Math.max(...searchCurrentArray);
    bar.style.height = `${(value / maxValue) * 90}%`;

    if (searchActiveIndices.includes(index)) {
      if (searchActiveType === "found") {
        bar.classList.add("sorted");
      } else {
        bar.classList.add("comparing");
      }
    }

    const label = document.createElement("span");
    label.className = "bar-value";
    label.textContent = value;

    bar.appendChild(label);
    searchUI.visualization.appendChild(bar);
  });
}

// ========================================
// STATISTICS
// ========================================

function updateSearchStatistics() {
  searchUI.comparisons.textContent = searchComparisonCount;
  searchUI.count.textContent = searchCurrentArray.length;

  searchUI.result.textContent = searchFoundIndex >= 0 ? searchFoundIndex : "-";
}

// ========================================
// BUTTON STATES
// ========================================

function updateSearchControls() {
  searchUI.start.disabled = searchRunning;
  searchUI.pause.disabled = !searchRunning;

  searchUI.next.disabled =
    searchRunning || searchStepIndex >= searchSteps.length;
}

// ========================================
// STOP ANIMATION
// ========================================

function stopSearchAnimation() {
  if (searchTimer !== null) {
    clearTimeout(searchTimer);
    searchTimer = null;
  }

  searchRunning = false;
  updateSearchControls();
}

// ========================================
// PREPARE SEARCH
// ========================================

function prepareSearch() {
  stopSearchAnimation();

  const target = Number(searchUI.target.value);

  searchStepIndex = 0;
  searchComparisonCount = 0;
  searchFoundIndex = -1;

  searchActiveIndices = [];
  searchActiveType = "";

  searchCurrentArray = [...searchOriginalArray];

  const algorithm = searchingAlgorithms[searchUI.algorithm.value];

  searchSteps = algorithm(searchCurrentArray, target);

  updateSearchStatistics();
  renderSearchArray();
  updateSearchControls();
}

// ========================================
// PROCESS NEXT STEP
// ========================================

function processSearchStep() {
  if (searchStepIndex >= searchSteps.length) {
    stopSearchAnimation();
    return;
  }

  const step = searchSteps[searchStepIndex];

  searchCurrentArray = [...step.array];
  searchActiveIndices = step.indices || [];
  searchActiveType = step.type;

  if (step.type === "compare") {
    searchComparisonCount++;
  }

  if (step.type === "found") {
    searchFoundIndex = step.foundIndex;
  }

  if (step.type === "not-found") {
    searchFoundIndex = -1;
  }

  searchStepIndex++;

  updateSearchStatistics();
  renderSearchArray();
  updateSearchControls();

  if (searchStepIndex >= searchSteps.length) {
    stopSearchAnimation();
  }
}

// ========================================
// ANIMATION
// ========================================

function getSearchDelay() {
  return 1100 - Number(searchUI.speed.value) * 90;
}

function runSearchAnimation() {
  if (!searchRunning) return;

  processSearchStep();

  if (searchRunning) {
    searchTimer = setTimeout(runSearchAnimation, getSearchDelay());
  }
}

function startSearch() {
  if (searchRunning) return;

  if (searchStepIndex >= searchSteps.length) {
    prepareSearch();
  }

  searchRunning = true;
  updateSearchControls();

  searchTimer = setTimeout(runSearchAnimation, getSearchDelay());
}

// ========================================
// RESET
// ========================================

function resetSearch() {
  stopSearchAnimation();
  prepareSearch();
}

// ========================================
// GENERATE NEW ARRAY
// ========================================

function handleSearchGenerate() {
  searchOriginalArray = generateSearchArray();
  prepareSearch();
}

// ========================================
// EVENT LISTENERS
// ========================================

searchUI.algorithm.addEventListener("change", () => {
  updateSearchComplexity();
  handleSearchGenerate();
});

searchUI.target.addEventListener("change", prepareSearch);

searchUI.size.addEventListener("input", () => {
  searchUI.sizeValue.textContent = searchUI.size.value;
});

searchUI.size.addEventListener("change", handleSearchGenerate);

searchUI.generate.addEventListener("click", handleSearchGenerate);

searchUI.start.addEventListener("click", startSearch);

searchUI.pause.addEventListener("click", stopSearchAnimation);

searchUI.next.addEventListener("click", () => {
  if (!searchRunning) {
    processSearchStep();
  }
});

searchUI.reset.addEventListener("click", resetSearch);

// ========================================
// INITIALIZATION
// ========================================

function initializeSearchVisualizer() {
  searchOriginalArray = generateSearchArray();

  updateSearchComplexity();
  prepareSearch();

  console.log("AlgoVista Searching Visualizer initialized.");
}

initializeSearchVisualizer();

// ========================================
// ALGOVISTA - DATA STRUCTURES VISUALIZER
// STACK & QUEUE
// ========================================

// DOM Elements
const structureSelector = document.getElementById("structure-selector");

const structureWorkspaces = {
  stack: document.getElementById("stack-workspace"),
  queue: document.getElementById("queue-workspace"),
  "linked-list": document.getElementById("linked-list-workspace"),
  bst: document.getElementById("bst-workspace"),
  graph: document.getElementById("graph-workspace"),
};

// Structure Selector
structureSelector.addEventListener("change", () => {
  Object.entries(structureWorkspaces).forEach(([key, workspace]) => {
    workspace.hidden = key !== structureSelector.value;
  });
});

// ========================================
// STACK VISUALIZER
// ========================================

const stack = new Stack();

const stackElements = {
  input: document.getElementById("stack-value"),
  visualization: document.getElementById("stack-visualization"),
  size: document.getElementById("stack-size"),
  top: document.getElementById("stack-top"),
  message: document.getElementById("stack-message"),
};

function renderStack() {
  const items = stack.toArray();

  stackElements.size.textContent = stack.size();
  stackElements.top.textContent = stack.isEmpty() ? "-" : stack.peek();

  if (stack.isEmpty()) {
    stackElements.visualization.innerHTML =
      '<p class="empty-state">Stack is empty. Push a value to begin.</p>';
    return;
  }

  stackElements.visualization.innerHTML = `
    <div class="stack-container">
      <span class="stack-top-label">↑ TOP</span>
      ${items
        .map(
          (value, index) => `
            <div class="stack-node ${index === items.length - 1 ? "top-node" : ""}">
              ${value}
              ${index === items.length - 1 ? " (TOP)" : ""}
            </div>
          `,
        )
        .reverse()
        .join("")}
      <span class="stack-top-label">BOTTOM</span>
    </div>
  `;
}

document.getElementById("stack-push").addEventListener("click", () => {
  const value = stackElements.input.value.trim();

  if (value === "") {
    stackElements.message.textContent = "Enter a value first.";
    return;
  }

  stack.push(Number(value));
  stackElements.input.value = "";

  stackElements.message.textContent = `Pushed ${value} onto stack.`;
  renderStack();
});

document.getElementById("stack-pop").addEventListener("click", () => {
  const result = stack.pop();

  if (!result) {
    stackElements.message.textContent = "Stack is empty!";
    return;
  }

  stackElements.message.textContent = `Popped ${result.value}.`;
  renderStack();
});

document.getElementById("stack-peek").addEventListener("click", () => {
  const value = stack.peek();

  stackElements.message.textContent =
    value === null ? "Stack is empty!" : `Top element is ${value}.`;
});

document.getElementById("stack-clear").addEventListener("click", () => {
  stack.clear();
  stackElements.message.textContent = "Stack cleared.";
  renderStack();
});

stackElements.input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    document.getElementById("stack-push").click();
  }
});

renderStack();

console.log("AlgoVista Stack Visualizer initialized.");

// ========================================
// QUEUE VISUALIZER
// ========================================

const queue = new Queue();

const queueElements = {
  input: document.getElementById("queue-value"),
  visualization: document.getElementById("queue-visualization"),
  size: document.getElementById("queue-size"),
  front: document.getElementById("queue-front-value"),
  rear: document.getElementById("queue-rear-value"),
  message: document.getElementById("queue-message"),
};

function renderQueue() {
  const items = queue.toArray();

  queueElements.size.textContent = queue.size();
  queueElements.front.textContent = queue.isEmpty() ? "-" : queue.front();
  queueElements.rear.textContent = queue.isEmpty() ? "-" : queue.rear();

  if (queue.isEmpty()) {
    queueElements.visualization.innerHTML =
      '<p class="empty-state">Queue is empty. Enqueue a value to begin.</p>';
    return;
  }

  queueElements.visualization.innerHTML = `
    <div class="queue-container">
      ${items
        .map(
          (value, index) => `
            <div class="queue-item-wrapper">
              <span class="queue-marker">
                ${index === 0 ? "FRONT" : ""}
              </span>
              <div class="queue-node">${value}</div>
              <span class="queue-marker">
                ${index === items.length - 1 ? "REAR" : ""}
              </span>
            </div>
            ${
              index !== items.length - 1
                ? '<span class="queue-arrow">→</span>'
                : ""
            }
          `,
        )
        .join("")}
    </div>
  `;
}

document.getElementById("queue-enqueue").addEventListener("click", () => {
  const value = queueElements.input.value.trim();

  if (value === "") {
    queueElements.message.textContent = "Enter a value first.";
    return;
  }

  queue.enqueue(Number(value));
  queueElements.input.value = "";

  queueElements.message.textContent = `Enqueued ${value}.`;
  renderQueue();
});

document.getElementById("queue-dequeue").addEventListener("click", () => {
  const result = queue.dequeue();

  if (!result) {
    queueElements.message.textContent = "Queue is empty!";
    return;
  }

  queueElements.message.textContent = `Dequeued ${result.value}.`;
  renderQueue();
});

document.getElementById("queue-front").addEventListener("click", () => {
  const value = queue.front();

  queueElements.message.textContent =
    value === null ? "Queue is empty!" : `Front element is ${value}.`;
});

document.getElementById("queue-rear").addEventListener("click", () => {
  const value = queue.rear();

  queueElements.message.textContent =
    value === null ? "Queue is empty!" : `Rear element is ${value}.`;
});

document.getElementById("queue-clear").addEventListener("click", () => {
  queue.clear();
  queueElements.message.textContent = "Queue cleared.";
  renderQueue();
});

queueElements.input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    document.getElementById("queue-enqueue").click();
  }
});

renderQueue();

console.log("AlgoVista Queue Visualizer initialized.");

// ========================================
// LINKED LIST VISUALIZER
// ========================================

const linkedList = new LinkedList();

const listElements = {
  input: document.getElementById("list-value"),
  index: document.getElementById("list-index"),
  visualization: document.getElementById("list-visualization"),
  size: document.getElementById("list-size"),
  message: document.getElementById("list-message"),
};

function renderLinkedList() {
  const items = linkedList.toArray();

  listElements.size.textContent = linkedList.size();

  if (linkedList.isEmpty()) {
    listElements.visualization.innerHTML =
      '<p class="empty-state">Linked List is empty. Add a node to begin.</p>';
    return;
  }

  listElements.visualization.innerHTML = `
    <div class="linked-list-container">
      <span class="list-null">HEAD →</span>

      ${items
        .map(
          (value, index) => `
            <div class="linked-list-node">
              ${value}
              <span class="linked-list-index">Index ${index}</span>
            </div>

            <span class="linked-list-arrow">
              ${index === items.length - 1 ? "→ NULL" : "→"}
            </span>
          `,
        )
        .join("")}
    </div>
  `;
}

function getListValue() {
  const value = listElements.input.value.trim();

  if (value === "") {
    listElements.message.textContent = "Enter a value first.";
    return null;
  }

  return Number(value);
}

function getListIndex() {
  const value = listElements.index.value.trim();

  if (value === "") {
    listElements.message.textContent = "Enter an index first.";
    return null;
  }

  const index = Number(value);

  if (!Number.isInteger(index)) {
    listElements.message.textContent = "Index must be an integer.";
    return null;
  }

  return index;
}

// Prepend
document.getElementById("list-prepend").addEventListener("click", () => {
  const value = getListValue();
  if (value === null) return;

  linkedList.prepend(value);
  listElements.input.value = "";

  listElements.message.textContent = `Added ${value} at the beginning.`;
  renderLinkedList();
});

// Append
document.getElementById("list-append").addEventListener("click", () => {
  const value = getListValue();
  if (value === null) return;

  linkedList.append(value);
  listElements.input.value = "";

  listElements.message.textContent = `Added ${value} at the end.`;
  renderLinkedList();
});

// Insert At
document.getElementById("list-insert").addEventListener("click", () => {
  const value = getListValue();
  if (value === null) return;

  const index = getListIndex();
  if (index === null) return;

  const result = linkedList.insertAt(index, value);

  if (!result) {
    listElements.message.textContent = "Invalid index!";
    return;
  }

  listElements.input.value = "";
  listElements.index.value = "";

  listElements.message.textContent = `Inserted ${value} at index ${index}.`;
  renderLinkedList();
});

// Remove First
document.getElementById("list-remove-first").addEventListener("click", () => {
  const result = linkedList.removeFirst();

  listElements.message.textContent = result
    ? `Removed first node: ${result.value}.`
    : "Linked List is empty!";

  renderLinkedList();
});

// Remove Last
document.getElementById("list-remove-last").addEventListener("click", () => {
  const result = linkedList.removeLast();

  listElements.message.textContent = result
    ? `Removed last node: ${result.value}.`
    : "Linked List is empty!";

  renderLinkedList();
});

// Remove At
document.getElementById("list-remove-at").addEventListener("click", () => {
  const index = getListIndex();
  if (index === null) return;

  const result = linkedList.removeAt(index);

  if (!result) {
    listElements.message.textContent = "Invalid index or empty list!";
    return;
  }

  listElements.index.value = "";

  listElements.message.textContent = `Removed ${result.value} from index ${index}.`;

  renderLinkedList();
});

// Search
document.getElementById("list-search").addEventListener("click", () => {
  const value = getListValue();
  if (value === null) return;

  const index = linkedList.search(value);

  listElements.message.textContent =
    index !== -1
      ? `Found ${value} at index ${index}.`
      : `${value} was not found.`;
});

// Clear
document.getElementById("list-clear").addEventListener("click", () => {
  linkedList.clear();

  listElements.message.textContent = "Linked List cleared.";
  renderLinkedList();
});

listElements.input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    document.getElementById("list-append").click();
  }
});

renderLinkedList();

console.log("AlgoVista Linked List Visualizer initialized.");

// ========================================
// BINARY SEARCH TREE VISUALIZER
// ========================================

const bst = new BinarySearchTree();

const bstElements = {
  input: document.getElementById("bst-value"),
  visualization: document.getElementById("bst-visualization"),
  size: document.getElementById("bst-size"),
  message: document.getElementById("bst-message"),
  result: document.getElementById("bst-traversal-result"),
};

function renderBST() {
  bstElements.size.textContent = bst.size();

  if (bst.isEmpty()) {
    bstElements.visualization.innerHTML =
      '<p class="empty-state">Tree is empty. Insert a value to begin.</p>';
    return;
  }

  const positions = new Map();
  let nextX = 0;
  const horizontalGap = 55;
  const verticalGap = 75;

  function calculatePositions(node, depth = 0) {
    if (!node) return;

    calculatePositions(node.left, depth + 1);

    positions.set(node, {
      x: 35 + nextX * horizontalGap,
      y: 35 + depth * verticalGap,
    });

    nextX++;

    calculatePositions(node.right, depth + 1);
  }

  calculatePositions(bst.root);

  const nodes = [];
  const edges = [];

  function buildTree(node) {
    if (!node) return;

    const position = positions.get(node);

    nodes.push(`
      <circle
        class="bst-node"
        cx="${position.x}"
        cy="${position.y}"
        r="19"
      />
      <text
        class="bst-node-text"
        x="${position.x}"
        y="${position.y}"
      >${node.value}</text>
    `);

    [node.left, node.right].forEach((child) => {
      if (child) {
        const childPosition = positions.get(child);

        edges.push(`
          <line
            class="bst-edge"
            x1="${position.x}"
            y1="${position.y}"
            x2="${childPosition.x}"
            y2="${childPosition.y}"
          />
        `);

        buildTree(child);
      }
    });
  }

  buildTree(bst.root);

  const allPositions = [...positions.values()];
  const maxX = Math.max(...allPositions.map((p) => p.x));
  const maxY = Math.max(...allPositions.map((p) => p.y));

  bstElements.visualization.innerHTML = `
    <svg
      class="bst-svg"
      viewBox="0 0 ${maxX + 40} ${maxY + 45}"
      role="img"
      aria-label="Binary Search Tree visualization"
    >
      ${edges.join("")}
      ${nodes.join("")}
    </svg>
  `;
}

function getBSTValue() {
  const value = bstElements.input.value.trim();

  if (value === "") {
    bstElements.message.textContent = "Enter a value first.";
    return null;
  }

  const number = Number(value);

  if (!Number.isFinite(number)) {
    bstElements.message.textContent = "Enter a valid number.";
    return null;
  }

  return number;
}

// INSERT
document.getElementById("bst-insert").addEventListener("click", () => {
  const value = getBSTValue();
  if (value === null) return;

  const inserted = bst.insert(value);

  bstElements.message.textContent = inserted
    ? `Inserted ${value} successfully.`
    : `${value} already exists in the tree.`;

  if (inserted) {
    bstElements.input.value = "";
    renderBST();
  }
});

// SEARCH
document.getElementById("bst-search").addEventListener("click", () => {
  const value = getBSTValue();
  if (value === null) return;

  bstElements.message.textContent = bst.search(value)
    ? `${value} found in the tree.`
    : `${value} not found in the tree.`;
});

// DELETE
document.getElementById("bst-delete").addEventListener("click", () => {
  const value = getBSTValue();
  if (value === null) return;

  const deleted = bst.delete(value);

  bstElements.message.textContent = deleted
    ? `Deleted ${value} successfully.`
    : `${value} does not exist in the tree.`;

  if (deleted) {
    bstElements.input.value = "";
    renderBST();
  }
});

// FIND MINIMUM
document.getElementById("bst-min").addEventListener("click", () => {
  const value = bst.findMin();

  bstElements.message.textContent =
    value === null ? "Tree is empty." : `Minimum value: ${value}.`;
});

// FIND MAXIMUM
document.getElementById("bst-max").addEventListener("click", () => {
  const value = bst.findMax();

  bstElements.message.textContent =
    value === null ? "Tree is empty." : `Maximum value: ${value}.`;
});

// TRAVERSALS
function showBSTTraversal(type, values) {
  bstElements.result.innerHTML = `
    <strong>${type} Traversal:</strong>
    ${values.length ? values.join(" → ") : "Tree is empty."}
  `;
}

document.getElementById("bst-inorder").addEventListener("click", () => {
  showBSTTraversal("Inorder", bst.inorder());
});

document.getElementById("bst-preorder").addEventListener("click", () => {
  showBSTTraversal("Preorder", bst.preorder());
});

document.getElementById("bst-postorder").addEventListener("click", () => {
  showBSTTraversal("Postorder", bst.postorder());
});

// CLEAR
document.getElementById("bst-clear").addEventListener("click", () => {
  bst.clear();

  bstElements.message.textContent = "Binary Search Tree cleared.";
  bstElements.result.textContent = "Traversal result will appear here.";

  renderBST();
});

bstElements.input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    document.getElementById("bst-insert").click();
  }
});

renderBST();

console.log("AlgoVista BST Visualizer initialized.");

// ========================================
// GRAPH VISUALIZER
// ========================================

const graph = new Graph();

const graphElements = {
  vertex: document.getElementById("graph-vertex"),
  from: document.getElementById("graph-edge-from"),
  to: document.getElementById("graph-edge-to"),
  start: document.getElementById("graph-start-vertex"),
  visualization: document.getElementById("graph-visualization"),
  size: document.getElementById("graph-size"),
  message: document.getElementById("graph-message"),
  result: document.getElementById("graph-traversal-result"),
};

let graphTraversal = [];

function renderGraph() {
  const vertices = graph.getVertices();

  graphElements.size.textContent = vertices.length;

  if (vertices.length === 0) {
    graphElements.visualization.innerHTML =
      '<p class="empty-state">Graph is empty. Add a vertex to begin.</p>';
    return;
  }

  const centerX = 200;
  const centerY = 180;
  const radius = Math.min(130, 35 + vertices.length * 12);

  const positions = new Map();

  vertices.forEach((vertex, index) => {
    const angle = (2 * Math.PI * index) / vertices.length - Math.PI / 2;

    positions.set(vertex, {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
    });
  });

  const edges = [];
  const nodes = [];

  vertices.forEach((vertex) => {
    const neighbors = graph.getNeighbors(vertex);
    const position = positions.get(vertex);

    neighbors.forEach((neighbor) => {
      if (vertices.indexOf(vertex) < vertices.indexOf(neighbor)) {
        const neighborPosition = positions.get(neighbor);

        edges.push(`
          <line
            class="graph-edge"
            x1="${position.x}"
            y1="${position.y}"
            x2="${neighborPosition.x}"
            y2="${neighborPosition.y}"
          />
        `);
      }
    });

    const visited = graphTraversal.includes(vertex);

    nodes.push(`
      <circle
        class="graph-node ${visited ? "visited" : ""}"
        cx="${position.x}"
        cy="${position.y}"
        r="23"
      />
      <text
        class="graph-node-text"
        x="${position.x}"
        y="${position.y}"
      >${escapeGraphText(vertex)}</text>
    `);
  });

  graphElements.visualization.innerHTML = `
    <svg
      class="graph-svg"
      viewBox="0 0 400 360"
      role="img"
      aria-label="Undirected Graph visualization"
    >
      ${edges.join("")}
      ${nodes.join("")}
    </svg>
  `;
}

function escapeGraphText(value) {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );
}

function getGraphVertex() {
  const value = graphElements.vertex.value.trim();

  if (!value) {
    graphElements.message.textContent = "Enter a vertex name.";
    return null;
  }

  return value;
}

// ADD VERTEX
document.getElementById("graph-add-vertex").addEventListener("click", () => {
  const vertex = getGraphVertex();
  if (vertex === null) return;

  const added = graph.addVertex(vertex);

  graphElements.message.textContent = added
    ? `Vertex ${vertex} added.`
    : `${vertex} already exists.`;

  if (added) {
    graphElements.vertex.value = "";
    graphTraversal = [];
    renderGraph();
  }
});

// ADD EDGE
document.getElementById("graph-add-edge").addEventListener("click", () => {
  const from = graphElements.from.value.trim();
  const to = graphElements.to.value.trim();

  if (!from || !to) {
    graphElements.message.textContent = "Enter both vertices.";
    return;
  }

  const added = graph.addEdge(from, to);

  graphElements.message.textContent = added
    ? `Edge added: ${from} — ${to}.`
    : "Unable to add edge. Check vertices or duplicate edge.";

  if (added) {
    graphElements.from.value = "";
    graphElements.to.value = "";
    graphTraversal = [];
    renderGraph();
  }
});

// REMOVE EDGE
document.getElementById("graph-remove-edge").addEventListener("click", () => {
  const from = graphElements.from.value.trim();
  const to = graphElements.to.value.trim();

  if (!from || !to) {
    graphElements.message.textContent = "Enter both vertices.";
    return;
  }

  const removed = graph.removeEdge(from, to);

  graphElements.message.textContent = removed
    ? `Edge ${from} — ${to} removed.`
    : "Edge not found.";

  if (removed) {
    graphElements.from.value = "";
    graphElements.to.value = "";
    graphTraversal = [];
    renderGraph();
  }
});

// REMOVE VERTEX
document.getElementById("graph-remove-vertex").addEventListener("click", () => {
  const vertex = getGraphVertex();
  if (vertex === null) return;

  const removed = graph.removeVertex(vertex);

  graphElements.message.textContent = removed
    ? `Vertex ${vertex} removed.`
    : `Vertex ${vertex} not found.`;

  if (removed) {
    graphElements.vertex.value = "";
    graphTraversal = [];
    renderGraph();
  }
});

// BFS
document.getElementById("graph-bfs").addEventListener("click", () => {
  const start = graphElements.start.value.trim();

  if (!start) {
    graphElements.message.textContent = "Enter a starting vertex.";
    return;
  }

  const result = graph.bfs(start);

  if (result.length === 0) {
    graphElements.message.textContent = "Starting vertex not found.";
    return;
  }

  graphTraversal = result;
  graphElements.message.textContent = "BFS completed.";

  graphElements.result.innerHTML = `
    <strong>Breadth First Search:</strong>
    ${result.map(escapeGraphText).join(" → ")}
  `;

  renderGraph();
});

// DFS
document.getElementById("graph-dfs").addEventListener("click", () => {
  const start = graphElements.start.value.trim();

  if (!start) {
    graphElements.message.textContent = "Enter a starting vertex.";
    return;
  }

  const result = graph.dfs(start);

  if (result.length === 0) {
    graphElements.message.textContent = "Starting vertex not found.";
    return;
  }

  graphTraversal = result;
  graphElements.message.textContent = "DFS completed.";

  graphElements.result.innerHTML = `
    <strong>Depth First Search:</strong>
    ${result.map(escapeGraphText).join(" → ")}
  `;

  renderGraph();
});

// CLEAR GRAPH
document.getElementById("graph-clear").addEventListener("click", () => {
  graph.clear();
  graphTraversal = [];

  graphElements.message.textContent = "Graph cleared.";
  graphElements.result.textContent = "Traversal result will appear here.";

  renderGraph();
});

renderGraph();

console.log("AlgoVista Graph Visualizer initialized.");
console.log("AlgoVista Data Structures Visualizer initialized.");
