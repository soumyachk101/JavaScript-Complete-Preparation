/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q06
   ============================================================= */

// ---- QUESTION ----
// Does sort() create a new array or change the original one, and what does the
// return value of sort() actually point to?

// ---- EXPLANATION ----
// sort() works in-place - the original array itself gets changed.
// The return value isn't a new array, it's the exact same reference as the original array.
// So (sortedList === originalList) is true, they're both the same array.
// Big bug risk here: you wanted "a sorted copy", but the original got destroyed,
// and any other variable holding that same array changed too.
// To protect the original, make a copy first, then sort.

// ---- CODE ----
const stockQuantities = [40, 5, 18, 2];
console.log("Step 1 - before sort ->", stockQuantities);

const sortedQuantities = stockQuantities.sort(function (firstQuantity, secondQuantity) {
  return firstQuantity - secondQuantity;
});

console.log("Step 2 - returned array ->", sortedQuantities);
console.log("Step 3 - original array after sort ->", stockQuantities);
console.log("Step 4 - same reference? ->", sortedQuantities === stockQuantities);

sortedQuantities.push(999);
console.log("Step 5 - push on the copy also changed original ->", stockQuantities);

// ---- OUTPUT ----
// Step 1 - before sort -> [ 40, 5, 18, 2 ]
// Step 2 - returned array -> [ 2, 5, 18, 40 ]
// Step 3 - original array after sort -> [ 2, 5, 18, 40 ]
// Step 4 - same reference? -> true
// Step 5 - push on the copy also changed original -> [ 2, 5, 18, 40, 999 ]

// ---- ANSWER ----
// sort() mutates the original array and returns a reference to that same array.
// Need a copy? Do [...list] first, then sort.
