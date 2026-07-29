/* =============================================================
   07-Arrays / 02-add-and-remove / Q21
   ============================================================= */

// ---- QUESTION ----
// Change one item by index using with() instead of direct assignment, support a
// negative index, and show what happens when the index is out of range.

// ---- EXPLANATION ----
// with(index, value) gives a new array where only that index's value is changed.
// A direct assignment like list[1] = "x" mutates the original array; with() does not.
// with() also understands negative indexes: -1 means the last item, the same rule as at().
// Trap: passing an out-of-range index throws a RangeError, it doesn't silently ignore it.
// So it's good practice to validate or try/catch an index that comes from user input.

// ---- CODE ----
const gradeList = ["A", "B", "C", "D"];

const updatedGradeList = gradeList.with(1, "B-plus");
console.log("Original gradeList ->", gradeList);
console.log("with(1, 'B-plus') ->", updatedGradeList);
console.log("Original untouched? ->", gradeList[1] === "B");

const lastFixedList = gradeList.with(-1, "D-minus");
console.log("with(-1, 'D-minus') ->", lastFixedList);
console.log("Read last with at(-1) ->", lastFixedList.at(-1));

try {
  const brokenList = gradeList.with(99, "Z");
  console.log("This never prints ->", brokenList);
} catch (err) {
  console.log("Caught error ->", err.message);
}

const mutatedList = ["A", "B"];
mutatedList[0] = "A-plus";
console.log("Direct assignment mutated ->", mutatedList);

// ---- OUTPUT ----
// Original gradeList -> [ 'A', 'B', 'C', 'D' ]
// with(1, 'B-plus') -> [ 'A', 'B-plus', 'C', 'D' ]
// Original untouched? -> true
// with(-1, 'D-minus') -> [ 'A', 'B', 'C', 'D-minus' ]
// Read last with at(-1) -> D-minus
// Caught error -> Invalid index : 99
// Direct assignment mutated -> [ 'A-plus', 'B' ]

// ---- ANSWER ----
// with(index, value) returns a new array with the value at that index changed, without mutating the original.
// A negative index works, but an out-of-range index throws a RangeError.
