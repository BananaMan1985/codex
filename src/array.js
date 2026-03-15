/**
 * Array utility functions.
 */

function chunk(arr, size) {
  if (!Array.isArray(arr)) {
    throw new TypeError("First argument must be an array");
  }
  if (!Number.isInteger(size) || size <= 0) {
    throw new Error("Size must be a positive integer");
  }
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

function flatten(arr, depth = Infinity) {
  if (!Array.isArray(arr)) {
    throw new TypeError("Input must be an array");
  }
  return arr.flat(depth);
}

function unique(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError("Input must be an array");
  }
  return [...new Set(arr)];
}

function intersection(arr1, arr2) {
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
    throw new TypeError("Both arguments must be arrays");
  }
  const set2 = new Set(arr2);
  return [...new Set(arr1)].filter((item) => set2.has(item));
}

function difference(arr1, arr2) {
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
    throw new TypeError("Both arguments must be arrays");
  }
  const set2 = new Set(arr2);
  return arr1.filter((item) => !set2.has(item));
}

function groupBy(arr, keyFn) {
  if (!Array.isArray(arr)) {
    throw new TypeError("First argument must be an array");
  }
  if (typeof keyFn !== "function") {
    throw new TypeError("Second argument must be a function");
  }
  return arr.reduce((groups, item) => {
    const key = keyFn(item);
    if (!groups[key]) groups[key] = [];
    groups[key].push(item);
    return groups;
  }, {});
}

function zip(...arrays) {
  if (arrays.length === 0) return [];
  const maxLength = Math.max(...arrays.map((a) => a.length));
  return Array.from({ length: maxLength }, (_, i) =>
    arrays.map((a) => a[i])
  );
}

module.exports = { chunk, flatten, unique, intersection, difference, groupBy, zip };
