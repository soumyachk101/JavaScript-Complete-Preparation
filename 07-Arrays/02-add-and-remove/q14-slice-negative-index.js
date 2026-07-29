/* =============================================================
   07-Arrays / 02-add-and-remove / Q14
   ============================================================= */

// ---- QUESTION ----
// Use negative indexes with slice() to grab the last two scores, the last score,
// and everything except the last score.

// ---- EXPLANATION ----
// With slice(), a negative index is counted from the end: -1 is the last item, -2 the one before it.
// slice(-2) means the last 2 items - you don't need to know the length, it's very simple.
// slice(0, -1) means everything except the last one - the "chop the last one" pattern.
// Trap: slice(-1, -2) gives an empty array, because start ends up after end.
// In every case the original array stays unchanged, slice never mutates.

// ---- CODE ----
const scoreList = [55, 62, 78, 90, 41];
console.log("Original scoreList ->", scoreList);

console.log("Last two scores slice(-2) ->", scoreList.slice(-2));
console.log("Last score slice(-1) ->", scoreList.slice(-1));
console.log("All except last slice(0, -1) ->", scoreList.slice(0, -1));
console.log("Middle chunk slice(-4, -1) ->", scoreList.slice(-4, -1));
console.log("Backwards range slice(-1, -2) ->", scoreList.slice(-1, -2));

console.log("Original still ->", scoreList);

// ---- OUTPUT ----
// Original scoreList -> [ 55, 62, 78, 90, 41 ]
// Last two scores slice(-2) -> [ 90, 41 ]
// Last score slice(-1) -> [ 41 ]
// All except last slice(0, -1) -> [ 55, 62, 78, 90 ]
// Middle chunk slice(-4, -1) -> [ 62, 78, 90 ]
// Backwards range slice(-1, -2) -> []
// Original still -> [ 55, 62, 78, 90, 41 ]

// ---- ANSWER ----
// Negative indexes are counted from the end: slice(-2) gets the last two, slice(0,-1) drops the last one.
// If start falls after end, you get an empty array.
