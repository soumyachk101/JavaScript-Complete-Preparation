/* =============================================================
   12-ES6-Features / 05-spread-and-rest / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you replace an item at a given index without mutating the original
// array, using [...arr.slice(0, index), newItem, ...arr.slice(index + 1)]?

// ---- EXPLANATION ----
// slice(0, index) copies everything before the target index, and
// slice(index + 1) copies everything after it - neither call touches the
// original array. Spreading both pieces around the replacement value builds
// a brand-new array with the old item swapped out. This "immutable update"
// pattern is common in state-management code (like React) where the original
// array must stay untouched so equality checks can detect real changes.

// ---- CODE ----
const originalList = ["a", "b", "c", "d"];
const indexToReplace = 2;

const updatedList = [
  ...originalList.slice(0, indexToReplace),
  "NEW",
  ...originalList.slice(indexToReplace + 1),
];

console.log("originalList:", originalList);
console.log("updatedList :", updatedList);
console.log("original unchanged?", originalList[indexToReplace] === "c");
console.log("same array reference?", updatedList === originalList);

// ---- OUTPUT ----
// originalList: [ 'a', 'b', 'c', 'd' ]
// updatedList : [ 'a', 'b', 'NEW', 'd' ]
// original unchanged? true
// same array reference? false

// ---- ANSWER ----
// Spreading the slice before and after the target index around a new value
// builds a fresh array with that index replaced, leaving the original intact.
