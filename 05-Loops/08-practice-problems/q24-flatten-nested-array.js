/* =============================================================
   05-Loops / 08-practice-problems / Q24
   ============================================================= */

// ---- QUESTION ----
// Flatten a deeply nested array manually, without using flat().

// ---- EXPLANATION ----
// Since the nesting depth isn't known in advance, a simple loop won't
// work. Check each element with Array.isArray() — if it's an array, call
// the same function again (recursion); otherwise push it. Trap: typeof []
// === "object", so typeof can't tell arrays apart — you need Array.isArray().

// ---- CODE ----
function flattenDeep(inputList) {
  const flatResultList = [];
  for (const currentItem of inputList) {
    if (Array.isArray(currentItem)) {
      flatResultList.push(...flattenDeep(currentItem));
    } else {
      flatResultList.push(currentItem);
    }
  }
  return flatResultList;
}

const nestedList = [1, [2, [3, [4, [5]]]], 6];

console.log("Nested:", nestedList);
console.log("Flattened:", flattenDeep(nestedList));
console.log("typeof [] gives:", typeof []);
console.log("Array.isArray([]) gives:", Array.isArray([]));

// ---- OUTPUT ----
// Nested: [ 1, [ 2, [ 3, [Array] ] ], 6 ]
// Flattened: [ 1, 2, 3, 4, 5, 6 ]
// typeof [] gives: object
// Array.isArray([]) gives: true

// ---- ANSWER ----
// Check with Array.isArray() and recurse into nested arrays; typeof doesn't work for this.
