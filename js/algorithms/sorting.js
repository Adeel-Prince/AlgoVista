/**
 * AlgoVista - Sorting Algorithms Engine
 * Supports:
 * 1. Bubble Sort
 * 2. Selection Sort
 * 3. Insertion Sort
 * 4. Merge Sort
 * 5. Quick Sort
 */

const createStep = (array, type, details = {}) => ({
  array: [...array],
  type,
  ...details,
});

// 1. BUBBLE SORT
export function bubbleSort(input) {
  const array = [...input];
  const steps = [];

  for (let i = 0; i < array.length - 1; i++) {
    for (let j = 0; j < array.length - i - 1; j++) {
      steps.push(
        createStep(array, "compare", {
          indices: [j, j + 1],
        }),
      );

      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]];

        steps.push(
          createStep(array, "swap", {
            indices: [j, j + 1],
          }),
        );
      }
    }

    steps.push(
      createStep(array, "sorted", {
        indices: [array.length - i - 1],
      }),
    );
  }

  if (array.length > 0) {
    steps.push(
      createStep(array, "sorted", {
        indices: [0],
      }),
    );
  }

  return steps;
}

// 2. SELECTION SORT
export function selectionSort(input) {
  const array = [...input];
  const steps = [];

  for (let i = 0; i < array.length - 1; i++) {
    let minIndex = i;

    for (let j = i + 1; j < array.length; j++) {
      steps.push(
        createStep(array, "compare", {
          indices: [minIndex, j],
        }),
      );

      if (array[j] < array[minIndex]) {
        minIndex = j;
      }
    }

    if (minIndex !== i) {
      [array[i], array[minIndex]] = [array[minIndex], array[i]];

      steps.push(
        createStep(array, "swap", {
          indices: [i, minIndex],
        }),
      );
    }

    steps.push(
      createStep(array, "sorted", {
        indices: [i],
      }),
    );
  }

  if (array.length > 0) {
    steps.push(
      createStep(array, "sorted", {
        indices: [array.length - 1],
      }),
    );
  }

  return steps;
}

// 3. INSERTION SORT
export function insertionSort(input) {
  const array = [...input];
  const steps = [];

  for (let i = 1; i < array.length; i++) {
    const key = array[i];
    let j = i - 1;

    while (j >= 0) {
      steps.push(
        createStep(array, "compare", {
          indices: [j, j + 1],
        }),
      );

      if (array[j] <= key) break;

      array[j + 1] = array[j];

      steps.push(
        createStep(array, "overwrite", {
          indices: [j + 1],
        }),
      );

      j--;
    }

    array[j + 1] = key;

    steps.push(
      createStep(array, "insert", {
        indices: [j + 1],
      }),
    );
  }

  steps.push(
    createStep(array, "sorted", {
      indices: array.map((_, index) => index),
    }),
  );

  return steps;
}

// 4. MERGE SORT
export function mergeSort(input) {
  const array = [...input];
  const steps = [];

  function merge(start, mid, end) {
    const left = array.slice(start, mid + 1);
    const right = array.slice(mid + 1, end + 1);

    let i = 0;
    let j = 0;
    let k = start;

    while (i < left.length && j < right.length) {
      steps.push(
        createStep(array, "compare", {
          indices: [start + i, mid + 1 + j],
        }),
      );

      if (left[i] <= right[j]) {
        array[k] = left[i++];
      } else {
        array[k] = right[j++];
      }

      steps.push(
        createStep(array, "overwrite", {
          indices: [k],
        }),
      );

      k++;
    }

    while (i < left.length) {
      array[k] = left[i++];

      steps.push(
        createStep(array, "overwrite", {
          indices: [k],
        }),
      );

      k++;
    }

    while (j < right.length) {
      array[k] = right[j++];

      steps.push(
        createStep(array, "overwrite", {
          indices: [k],
        }),
      );

      k++;
    }
  }

  function divide(start, end) {
    if (start >= end) return;

    const mid = Math.floor((start + end) / 2);

    divide(start, mid);
    divide(mid + 1, end);
    merge(start, mid, end);
  }

  divide(0, array.length - 1);

  steps.push(
    createStep(array, "sorted", {
      indices: array.map((_, index) => index),
    }),
  );

  return steps;
}

// 5. QUICK SORT
export function quickSort(input) {
  const array = [...input];
  const steps = [];

  function partition(low, high) {
    const pivot = array[high];

    steps.push(
      createStep(array, "pivot", {
        indices: [high],
      }),
    );

    let i = low - 1;

    for (let j = low; j < high; j++) {
      steps.push(
        createStep(array, "compare", {
          indices: [j, high],
        }),
      );

      if (array[j] < pivot) {
        i++;

        if (i !== j) {
          [array[i], array[j]] = [array[j], array[i]];

          steps.push(
            createStep(array, "swap", {
              indices: [i, j],
            }),
          );
        }
      }
    }

    if (i + 1 !== high) {
      [array[i + 1], array[high]] = [array[high], array[i + 1]];

      steps.push(
        createStep(array, "swap", {
          indices: [i + 1, high],
        }),
      );
    }

    steps.push(
      createStep(array, "sorted", {
        indices: [i + 1],
      }),
    );

    return i + 1;
  }

  function sort(low, high) {
    if (low < high) {
      const pivotIndex = partition(low, high);

      sort(low, pivotIndex - 1);
      sort(pivotIndex + 1, high);
    }
  }

  sort(0, array.length - 1);

  steps.push(
    createStep(array, "sorted", {
      indices: array.map((_, index) => index),
    }),
  );

  return steps;
}

// ALGORITHM REGISTRY
export const sortingAlgorithms = {
  bubble: bubbleSort,
  selection: selectionSort,
  insertion: insertionSort,
  merge: mergeSort,
  quick: quickSort,
};
