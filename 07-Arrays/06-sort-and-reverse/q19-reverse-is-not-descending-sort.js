/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q19
   ============================================================= */

// ---- QUESTION ----
// Is reverse() the same thing as sorting in descending order? Prove your answer
// with an array that is not already sorted.

// ---- EXPLANATION ----
// reverse() knows nothing about values - it only flips positions, so index 0 and the
// last index trade places, and so on inward.
// It produces descending order in exactly one case: the array was already sorted
// ascending. On unsorted data the result is just the input read backwards.
// Descending order needs a comparator: (secondNumber - firstNumber).
// Trap: sort ascending then reverse does give the right values, but it costs an extra
// O(n) pass and it quietly breaks stability, because tied elements come out flipped.

// ---- CODE ----
const unsortedScores = [30, 5, 90, 20, 60];

console.log("Step 1 - unsorted scores ->", unsortedScores);
console.log("Step 2 - just reversed ->", [...unsortedScores].reverse());

const properDescending = [...unsortedScores].sort(function (firstScore, secondScore) {
  return secondScore - firstScore;
});
console.log("Step 3 - real descending sort ->", properDescending);

const alreadyAscending = [5, 20, 30, 60, 90];
console.log("Step 4 - reversing an already sorted list ->", [...alreadyAscending].reverse());
console.log("Step 5 - that one case matches the real sort ->",
  [...alreadyAscending].reverse().join(",") === properDescending.join(","));

const tiedRecords = [
  { name: "Ira", points: 7 },
  { name: "Jay", points: 7 },
  { name: "Kim", points: 3 },
];
const ascendingThenReversed = [...tiedRecords]
  .sort(function (firstRecord, secondRecord) {
    return firstRecord.points - secondRecord.points;
  })
  .reverse();
console.log("Step 6 - sort ascending then reverse flips the tie ->", ascendingThenReversed.map(function (record) {
  return record.name;
}));

const directDescending = [...tiedRecords].sort(function (firstRecord, secondRecord) {
  return secondRecord.points - firstRecord.points;
});
console.log("Step 7 - direct descending keeps the tie order ->", directDescending.map(function (record) {
  return record.name;
}));

// ---- OUTPUT ----
// Step 1 - unsorted scores -> [ 30, 5, 90, 20, 60 ]
// Step 2 - just reversed -> [ 60, 20, 90, 5, 30 ]
// Step 3 - real descending sort -> [ 90, 60, 30, 20, 5 ]
// Step 4 - reversing an already sorted list -> [ 90, 60, 30, 20, 5 ]
// Step 5 - that one case matches the real sort -> true
// Step 6 - sort ascending then reverse flips the tie -> [ 'Jay', 'Ira', 'Kim' ]
// Step 7 - direct descending keeps the tie order -> [ 'Ira', 'Jay', 'Kim' ]

// ---- ANSWER ----
// reverse() only flips positions, so it equals descending order only on an already
// ascending array. For real descending order use (secondValue - firstValue).
