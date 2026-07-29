/* =============================================================
   07-Arrays / 08-practice-problems / Q06
   ============================================================= */

// ---- QUESTION ----
// Predict all four printed lines:
//   const letters = ["a", "b", "c", "d", "e"];
//   console.log(letters.slice(1, 3), letters);
//   console.log(letters.splice(1, 3), letters);
// Which call leaves `letters` alone, and what does each one hand back?

// ---- EXPLANATION ----
// slice(start, end) copies the elements from start up to but not including end,
// and never touches the original array. letters.slice(1, 3) gives ["b", "c"].
// splice(start, deleteCount) cuts elements OUT of the original array and returns
// the removed ones, so letters.splice(1, 3) returns ["b", "c", "d"] and leaves
// letters as ["a", "e"].
// Note the second argument means different things: an END INDEX for slice,
// a COUNT for splice. That mismatch is the real source of the confusion.
// Trap: the names differ by one letter, so a typo silently mutates your data.

// ---- CODE ----
const letters = ["a", "b", "c", "d", "e"];

const sliced = letters.slice(1, 3);
console.log("Step 1 - slice(1, 3) returned ->", sliced);
console.log("Step 2 - letters after slice, unchanged ->", letters);

const spliced = letters.splice(1, 3);
console.log("Step 3 - splice(1, 3) returned the removed items ->", spliced);
console.log("Step 4 - letters after splice, mutated ->", letters);

// splice can insert too: at index 1, delete 0, insert two items.
const colours = ["red", "blue"];
const removedNothing = colours.splice(1, 0, "green", "yellow");
console.log("Step 5 - splice used as an inserter returned ->", removedNothing);
console.log("Step 6 - colours after insert ->", colours);

// Negative indexes count from the end, in both methods:
const scores = [10, 20, 30, 40];
console.log("Step 7 - slice(-2) takes the last two ->", scores.slice(-2));
console.log("Step 8 - slice() with no args is a full shallow copy ->", scores.slice());

// Node 22 gives a non-mutating splice: toSpliced().
const stock = ["pen", "book", "bag"];
const withoutBook = stock.toSpliced(1, 1);
console.log("Step 9 - toSpliced(1, 1) ->", withoutBook);
console.log("Step 10 - stock still intact ->", stock);

// ---- OUTPUT ----
// Step 1 - slice(1, 3) returned -> [ 'b', 'c' ]
// Step 2 - letters after slice, unchanged -> [ 'a', 'b', 'c', 'd', 'e' ]
// Step 3 - splice(1, 3) returned the removed items -> [ 'b', 'c', 'd' ]
// Step 4 - letters after splice, mutated -> [ 'a', 'e' ]
// Step 5 - splice used as an inserter returned -> []
// Step 6 - colours after insert -> [ 'red', 'green', 'yellow', 'blue' ]
// Step 7 - slice(-2) takes the last two -> [ 30, 40 ]
// Step 8 - slice() with no args is a full shallow copy -> [ 10, 20, 30, 40 ]
// Step 9 - toSpliced(1, 1) -> [ 'pen', 'bag' ]
// Step 10 - stock still intact -> [ 'pen', 'book', 'bag' ]

// ---- ANSWER ----
// slice returns a copy of the chosen range and never mutates; splice returns the
// removed elements and does mutate. Second arg is an end index vs a delete count.
