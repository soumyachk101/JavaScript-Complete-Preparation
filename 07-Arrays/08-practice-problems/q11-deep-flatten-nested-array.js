/* =============================================================
   07-Arrays / 08-practice-problems / Q11
   ============================================================= */

// ---- QUESTION ----
// Completely flatten a deeply nested array such as [1, [2, [3, [4, [5]]]]] into
// [1, 2, 3, 4, 5]. Write it once by hand with recursion, and once with the
// built-in flat().

// ---- EXPLANATION ----
// Recursion suits this because the structure is self-similar: each element is
// either a plain value, or another array that needs the exact same treatment.
// So walk the list, and for every element ask Array.isArray - if yes, flatten it
// and spread the result in, if no, push it.
// The built-in flat(depth) does the same, but its default depth is 1, which only
// removes one layer. flat(Infinity) is what "deep flatten" actually means.
// Edge cases: empty nested arrays simply contribute nothing, and holes in sparse
// arrays are dropped by flat() - a difference worth knowing about.

// ---- CODE ----
function deepFlatten(itemList) {
  const flatResult = [];
  for (const currentItem of itemList) {
    if (Array.isArray(currentItem)) {
      flatResult.push(...deepFlatten(currentItem));
    } else {
      flatResult.push(currentItem);
    }
  }
  return flatResult;
}

const deeplyNested = [1, [2, [3, [4, [5]]]]];
console.log("Step 1 - input ->", JSON.stringify(deeplyNested));
console.log("Step 2 - recursive deepFlatten ->", deepFlatten(deeplyNested));
console.log("Step 3 - flat(Infinity) ->", deeplyNested.flat(Infinity));

// Why the default matters:
console.log("Step 4 - flat() with default depth 1 ->", JSON.stringify(deeplyNested.flat()));
console.log("Step 5 - flat(2) ->", JSON.stringify(deeplyNested.flat(2)));

const mixedShapes = [["a"], "b", [["c", "d"], []], ["e"]];
console.log("Step 6 - mixed shapes ->", JSON.stringify(mixedShapes));
console.log("Step 7 - recursive ->", deepFlatten(mixedShapes));
console.log("Step 8 - flat(Infinity) ->", mixedShapes.flat(Infinity));

console.log("Step 9 - empty nesting [[], [[]]] ->", deepFlatten([[], [[]]]));
console.log("Step 10 - already flat stays flat ->", deepFlatten([1, 2, 3]));

// The same recursion written with reduce, if you like that style:
function deepFlattenWithReduce(itemList) {
  return itemList.reduce(function (accumulated, currentItem) {
    return accumulated.concat(Array.isArray(currentItem) ? deepFlattenWithReduce(currentItem) : currentItem);
  }, []);
}
console.log("Step 11 - reduce version ->", deepFlattenWithReduce(deeplyNested));

// ---- OUTPUT ----
// Step 1 - input -> [1,[2,[3,[4,[5]]]]]
// Step 2 - recursive deepFlatten -> [ 1, 2, 3, 4, 5 ]
// Step 3 - flat(Infinity) -> [ 1, 2, 3, 4, 5 ]
// Step 4 - flat() with default depth 1 -> [1,2,[3,[4,[5]]]]
// Step 5 - flat(2) -> [1,2,3,[4,[5]]]
// Step 6 - mixed shapes -> [["a"],"b",[["c","d"],[]],["e"]]
// Step 7 - recursive -> [ 'a', 'b', 'c', 'd', 'e' ]
// Step 8 - flat(Infinity) -> [ 'a', 'b', 'c', 'd', 'e' ]
// Step 9 - empty nesting [[], [[]]] -> []
// Step 10 - already flat stays flat -> [ 1, 2, 3 ]
// Step 11 - reduce version -> [ 1, 2, 3, 4, 5 ]

// ---- ANSWER ----
// Recurse whenever Array.isArray(item) is true and spread the result in, or just
// call flat(Infinity) - flat()'s default depth of 1 only removes one layer.
