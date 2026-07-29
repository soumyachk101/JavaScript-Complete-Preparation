/* =============================================================
   07-Arrays / 01-array-basics / Q22
   ============================================================= */

// ---- QUESTION ----
// Use fill() to set every element of an array to the same value, and show that
// fill() changes the original array and also fills holes.

// ---- EXPLANATION ----
// fill(value) sets every index of the array to the same value.
// It's a mutating method - it doesn't return a new array, it changes the original array and
// returns that same array, so it can be chained.
// Big advantage: fill() also fills holes, so new Array(4).fill(0) is a completely valid
// pattern - it can be used to build an array with default values.
// Trap: filling with an object puts the same reference at every index,
// meaning a change in one place shows up everywhere.

// ---- CODE ----
const attendanceFlags = [true, true, true];
const filledResult = attendanceFlags.fill(false);

console.log("attendanceFlags ->", attendanceFlags);
console.log("fill returned same array ->", filledResult === attendanceFlags);

const defaultScores = new Array(4).fill(0);
console.log("new Array(4).fill(0) ->", defaultScores);
console.log("real keys ->", Object.keys(defaultScores));

const sharedRows = new Array(3).fill({ totalPrice: 0 });
sharedRows[0].totalPrice = 500;
console.log("shared object trap ->", sharedRows);

// ---- OUTPUT ----
// attendanceFlags -> [ false, false, false ]
// fill returned same array -> true
// new Array(4).fill(0) -> [ 0, 0, 0, 0 ]
// real keys -> [ '0', '1', '2', '3' ]
// shared object trap -> [ { totalPrice: 500 }, { totalPrice: 500 }, { totalPrice: 500 } ]

// ---- ANSWER ----
// fill() changes the original array and also fills holes.
// Filling with an object makes all indexes share the same reference.
