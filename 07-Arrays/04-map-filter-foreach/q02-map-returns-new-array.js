/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q02
   ============================================================= */

// ---- QUESTION ----
// Does map() modify the original array, and how can you prove it?

// ---- EXPLANATION ----
// map() is a NON-MUTATING method -> it does not touch the original array.
// It returns a brand-new array, so the old reference remains separate.
// Proof: comparing with === gives false, because they're two different objects.
// Trap: if you don't capture map()'s result in a variable, the work is lost.

// ---- CODE ----
const studentScores = [40, 55, 90];
const bonusScores = studentScores.map(function (currentScore) {
  return currentScore + 5;
});

console.log("studentScores after map ->", studentScores);
console.log("bonusScores ->", bonusScores);
console.log("same array reference? ->", studentScores === bonusScores);

studentScores.map(function (currentScore) {
  return currentScore + 1000;
});
console.log("result not captured, nothing changes ->", studentScores);

// ---- OUTPUT ----
// studentScores after map -> [ 40, 55, 90 ]
// bonusScores -> [ 45, 60, 95 ]
// same array reference? -> false
// result not captured, nothing changes -> [ 40, 55, 90 ]

// ---- ANSWER ----
// map() doesn't change the original, it returns a new array - you must capture the result.
