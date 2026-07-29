/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q02
   ============================================================= */

// ---- QUESTION ----
// Does map() modify the original array, and how can you prove it?

// ---- BEKKHA (Bangla) ----
// map() NON-MUTATING method -> original array-ke sporsho kore na.
// Notun ekta array return kore, tai purono reference alada-i thake.
// Proof: === diye compare korle false ashbe, karon duita alada object.
// Trap: map()-er result variable-e dhora na porle kaj-ta hariye jabe.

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
console.log("result na dhorle kichui bodlay na ->", studentScores);

// ---- OUTPUT ----
// studentScores after map -> [ 40, 55, 90 ]
// bonusScores -> [ 45, 60, 95 ]
// same array reference? -> false
// result na dhorle kichui bodlay na -> [ 40, 55, 90 ]

// ---- UTTOR (short answer) ----
// map() original-ke bodlay na, notun array return kore - result dhorte hobe.
