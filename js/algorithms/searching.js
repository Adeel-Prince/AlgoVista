/**
 * AlgoVista - Searching Algorithms Engine
 *
 * 1. Linear Search
 * 2. Binary Search
 * 3. Search in Rotated Sorted Array
 */

function createSearchStep(array, type, details = {}) {
  return {
    array: [...array],
    type,
    ...details,
  };
}

// ========================================
// 1. LINEAR SEARCH
// ========================================

export function linearSearch(input, target) {
  const array = [...input];
  const steps = [];

  for (let i = 0; i < array.length; i++) {
    steps.push(
      createSearchStep(array, "compare", {
        indices: [i],
        currentIndex: i,
        target,
      }),
    );

    if (array[i] === target) {
      steps.push(
        createSearchStep(array, "found", {
          indices: [i],
          foundIndex: i,
          target,
        }),
      );

      return steps;
    }
  }

  steps.push(
    createSearchStep(array, "not-found", {
      indices: [],
      foundIndex: -1,
      target,
    }),
  );

  return steps;
}

// ========================================
// 2. BINARY SEARCH
// Input must be sorted in ascending order.
// ========================================

export function binarySearch(input, target) {
  const array = [...input];
  const steps = [];

  let low = 0;
  let high = array.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);

    steps.push(
      createSearchStep(array, "compare", {
        indices: [mid],
        low,
        high,
        mid,
        target,
      }),
    );

    if (array[mid] === target) {
      steps.push(
        createSearchStep(array, "found", {
          indices: [mid],
          foundIndex: mid,
          low,
          high,
          mid,
          target,
        }),
      );

      return steps;
    }

    if (array[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  steps.push(
    createSearchStep(array, "not-found", {
      indices: [],
      foundIndex: -1,
      target,
    }),
  );

  return steps;
}

// ========================================
// 3. SEARCH IN ROTATED SORTED ARRAY
// Assumes distinct elements.
// ========================================

export function rotatedBinarySearch(input, target) {
  const array = [...input];
  const steps = [];

  let low = 0;
  let high = array.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);

    steps.push(
      createSearchStep(array, "compare", {
        indices: [mid],
        low,
        high,
        mid,
        target,
      }),
    );

    if (array[mid] === target) {
      steps.push(
        createSearchStep(array, "found", {
          indices: [mid],
          foundIndex: mid,
          low,
          high,
          mid,
          target,
        }),
      );

      return steps;
    }

    // Left half is sorted
    if (array[low] <= array[mid]) {
      if (target >= array[low] && target < array[mid]) {
        high = mid - 1;
      } else {
        low = mid + 1;
      }
    }

    // Right half is sorted
    else {
      if (target > array[mid] && target <= array[high]) {
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }
  }

  steps.push(
    createSearchStep(array, "not-found", {
      indices: [],
      foundIndex: -1,
      target,
    }),
  );

  return steps;
}

// ========================================
// ALGORITHM REGISTRY
// ========================================

export const searchingAlgorithms = {
  linear: linearSearch,
  binary: binarySearch,
  rotated: rotatedBinarySearch,
};
