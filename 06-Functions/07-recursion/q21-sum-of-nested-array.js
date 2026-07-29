/* =============================================================
   06-Functions / 07-recursion / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you add up all the numbers in an array that can contain arrays nested to any depth?

// ---- EXPLANATION ----
// Walk each item: if it is a number, add it; if it is an array, ask the same function to sum it.
// Array.isArray is the correct test here, because typeof an array is "object", not "array".
// The base case is reached automatically when a nested array runs out of items and contributes 0.
// WHY: the depth is unknown, so nested for loops cannot work - recursion adapts to whatever depth arrives.
// Common trap: using flat() with no argument, which only flattens one level and silently misses deeper numbers.

// ---- CODE ----
function sumNestedArray(inputItems) {
  let runningTotal = 0;
  for (const currentItem of inputItems) {
    if (Array.isArray(currentItem)) {
      runningTotal += sumNestedArray(currentItem);
    } else if (typeof currentItem === "number") {
      runningTotal += currentItem;
    }
  }
  return runningTotal;
}

const deeplyNested = [1, [2, 3], [4, [5, [6, [7]]]], 8];
console.log("nested array ->", JSON.stringify(deeplyNested));
console.log("recursive total ->", sumNestedArray(deeplyNested));

console.log("after one flat() some items are still arrays ->", deeplyNested.flat().some(Array.isArray));
console.log("flat(Infinity) then reduce agrees ->", deeplyNested.flat(Infinity).reduce((total, value) => total + value, 0));

const mixedValues = [1, "two", [3, null, [4, undefined]], true];
console.log("non-numbers are skipped ->", sumNestedArray(mixedValues));
console.log("empty array ->", sumNestedArray([]));

// ---- OUTPUT ----
// nested array -> [1,[2,3],[4,[5,[6,[7]]]],8]
// recursive total -> 36
// after one flat() some items are still arrays -> true
// flat(Infinity) then reduce agrees -> 36
// non-numbers are skipped -> 8
// empty array -> 0

// ---- ANSWER ----
// Loop the items and recurse whenever Array.isArray says the item is another array.
// An empty array returns 0, which is what makes the recursion terminate at every depth.
