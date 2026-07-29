/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q18
   ============================================================= */

// ---- QUESTION ----
// What is the difference between reverse() and toReversed(), and what does each
// one return?

// ---- EXPLANATION ----
// reverse() flips the array in place: the original is rewritten and the return value
// is a reference to that same array, exactly like sort().
// toReversed() (ES2023) builds a new flipped array and leaves the original alone.
// Both walk the array once, so the cost is O(n) - much cheaper than a sort.
// Trap: chaining reverse() looks harmless but is not. list.reverse().map(...) has
// already destroyed the original order before map even runs.
// If you only need a reversed view for printing, reach for toReversed().

// ---- CODE ----
const queue = ["first", "second", "third", "fourth"];

const reversedCopy = queue.toReversed();
console.log("Step 1 - toReversed result ->", reversedCopy);
console.log("Step 2 - original after toReversed ->", queue);
console.log("Step 3 - is it the same array as queue? ->", reversedCopy === queue);

const reversedInPlace = queue.reverse();
console.log("Step 4 - reverse result ->", reversedInPlace);
console.log("Step 5 - original after reverse ->", queue);
console.log("Step 6 - same array? ->", reversedInPlace === queue);

const readings = [10, 20, 30];
const chained = readings.reverse().map(function (reading) {
  return reading * 2;
});
console.log("Step 7 - chained reverse().map() ->", chained);
console.log("Step 8 - readings was silently flipped too ->", readings);

// ---- OUTPUT ----
// Step 1 - toReversed result -> [ 'fourth', 'third', 'second', 'first' ]
// Step 2 - original after toReversed -> [ 'first', 'second', 'third', 'fourth' ]
// Step 3 - is it the same array as queue? -> false
// Step 4 - reverse result -> [ 'fourth', 'third', 'second', 'first' ]
// Step 5 - original after reverse -> [ 'fourth', 'third', 'second', 'first' ]
// Step 6 - same array? -> true
// Step 7 - chained reverse().map() -> [ 60, 40, 20 ]
// Step 8 - readings was silently flipped too -> [ 30, 20, 10 ]

// ---- ANSWER ----
// reverse() flips the array in place and returns that same array; toReversed()
// returns a new flipped array and leaves the original as it was.
