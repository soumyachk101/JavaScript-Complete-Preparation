/* =============================================================
   07-Arrays / 01-array-basics / Q23
   ============================================================= */

// ---- QUESTION ----
// Use fill() with start and end arguments to overwrite only part of an array, and
// show how negative start/end values are counted from the end.

// ---- EXPLANATION ----
// fill(value, start, end) means it fills starting at the start index up to but not including
// the end index - the end index itself is excluded (half-open range).
// So fill(0, 1, 3) changes index 1 and 2, and doesn't even touch index 3.
// A negative value is counted from the length, e.g. -2 means length - 2.
// Trap: thinking of end as "the last index to fill" will fill one element too few -
// this off-by-one mistake is the most common one.

// ---- CODE ----
const weekSlots = [1, 2, 3, 4, 5, 6];
weekSlots.fill(0, 1, 3);
console.log("fill(0, 1, 3) ->", weekSlots);

const bookingRows = [1, 2, 3, 4, 5, 6];
bookingRows.fill(9, 3);
console.log("fill(9, 3) no end ->", bookingRows);

const negativeRange = [1, 2, 3, 4, 5, 6];
negativeRange.fill(7, -2);
console.log("fill(7, -2) ->", negativeRange);

const bothNegative = [1, 2, 3, 4, 5, 6];
bothNegative.fill(8, -4, -2);
console.log("fill(8, -4, -2) ->", bothNegative);

const outOfRange = [1, 2, 3];
outOfRange.fill(5, 10, 20);
console.log("fill(5, 10, 20) nothing changes ->", outOfRange);

// ---- OUTPUT ----
// fill(0, 1, 3) -> [ 1, 0, 0, 4, 5, 6 ]
// fill(9, 3) no end -> [ 1, 2, 3, 9, 9, 9 ]
// fill(7, -2) -> [ 1, 2, 3, 4, 7, 7 ]
// fill(8, -4, -2) -> [ 1, 2, 8, 8, 5, 6 ]
// fill(5, 10, 20) nothing changes -> [ 1, 2, 3 ]

// ---- ANSWER ----
// fill(value, start, end) fills from start up to but not including end.
// Negative indexes are counted from the length.
