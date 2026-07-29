/* =============================================================
   05-Loops / 01-for-loop / Q25  (PRACTICE)
   ============================================================= */

// ---- QUESTION ----
// Print all multiples of 7 up to 50, then print how many there were
// and their total sum.

// ---- EXPLANATION ----
// There are two approaches:
//   1) loop from 1 to 50 and check % 7 === 0
//   2) start at 7 and use += 7 (fewer iterations, direct)
// Try writing it yourself first, then check against the code below.

// ---- CODE ----
const multiplesOfSeven = [];
let sumOfMultiples = 0;

for (let number = 7; number <= 50; number += 7) {
  multiplesOfSeven.push(number);
  sumOfMultiples += number;
}

console.log("multiples:", multiplesOfSeven);
console.log("count:", multiplesOfSeven.length);
console.log("sum:", sumOfMultiples);

// ---- OUTPUT ----
// multiples: [
//    7, 14, 21, 28,
//   35, 42, 49
// ]
// count: 7
// sum: 196

// ---- ANSWER ----
// for (let n = 7; n <= 50; n += 7) — 7 multiples, sum 196.
