/* =============================================================
   06-Functions / 08-practice-problems / Q30
   ============================================================= */

// ---- QUESTION ----
// Write a deep flatten that turns an array nested to any depth into a single flat array.

// ---- EXPLANATION ----
// For each item, either push it, or - if it is itself an array - flatten it and push all its items.
// Array.isArray is the right test, because typeof an array is "object" just like a plain object.
// The recursion ends on its own: an array with no nested arrays produces no further calls.
// WHY: API responses and config trees arrive nested to an unknown depth, so a fixed loop cannot handle them.
// Common trap: calling flat() with no argument - it only flattens one level and quietly leaves deeper arrays.

// ---- CODE ----
function deepFlatten(inputItems) {
  const flattenedItems = [];
  for (const currentItem of inputItems) {
    if (Array.isArray(currentItem)) {
      flattenedItems.push(...deepFlatten(currentItem));
    } else {
      flattenedItems.push(currentItem);
    }
  }
  return flattenedItems;
}

const nestedNumbers = [1, [2, [3, [4, [5, [6]]]]], 7];
console.log("input ->", JSON.stringify(nestedNumbers));
console.log("deepFlatten ->", deepFlatten(nestedNumbers));
console.log("one level of flat() ->", JSON.stringify(nestedNumbers.flat()));
console.log("built-in flat(Infinity) agrees ->",
  JSON.stringify(deepFlatten(nestedNumbers)) === JSON.stringify(nestedNumbers.flat(Infinity)));

// only arrays are opened up, objects stay whole
const mixedItems = ["a", ["b", { label: "c" }, ["d", []]], "e"];
console.log("objects are kept as values ->", JSON.stringify(deepFlatten(mixedItems)));
console.log("empty nested arrays vanish ->", deepFlatten([[], [[]], [1, []]]));

// a flatten with a depth limit, for when you want to stop part way
function flattenToDepth(inputItems, remainingDepth) {
  if (remainingDepth === 0) {
    return inputItems.slice();
  }
  const flattenedItems = [];
  for (const currentItem of inputItems) {
    if (Array.isArray(currentItem)) {
      flattenedItems.push(...flattenToDepth(currentItem, remainingDepth - 1));
    } else {
      flattenedItems.push(currentItem);
    }
  }
  return flattenedItems;
}

console.log("depth 1 ->", JSON.stringify(flattenToDepth(nestedNumbers, 1)));
console.log("depth 2 ->", JSON.stringify(flattenToDepth(nestedNumbers, 2)));

// ---- OUTPUT ----
// input -> [1,[2,[3,[4,[5,[6]]]]],7]
// deepFlatten -> [
//   1, 2, 3, 4,
//   5, 6, 7
// ]
// one level of flat() -> [1,2,[3,[4,[5,[6]]]],7]
// built-in flat(Infinity) agrees -> true
// objects are kept as values -> ["a","b",{"label":"c"},"d","e"]
// empty nested arrays vanish -> [ 1 ]
// depth 1 -> [1,2,[3,[4,[5,[6]]]],7]
// depth 2 -> [1,2,3,[4,[5,[6]]],7]

// ---- ANSWER ----
// Push plain items, and spread the recursive result whenever Array.isArray finds a nested array.
// A depth counter turns the same function into flat(n); without one it matches flat(Infinity).
