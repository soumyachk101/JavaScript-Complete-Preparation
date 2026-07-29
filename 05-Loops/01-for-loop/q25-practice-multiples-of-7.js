/* =============================================================
   05-Loops / 01-for-loop / Q25  (PRACTICE)
   ============================================================= */

// ---- QUESTION ----
// Print all multiples of 7 up to 50, then print how many there were
// and their total sum.

// ---- BEKKHA (Bangla) ----
// Duita upay ache:
//   1) 1 theke 50 loop kore % 7 === 0 check kora
//   2) 7 theke shuru kore += 7 kora (kom iteration, direct)
// Age nije likho, tarpor niche milao.

// ---- CODE ----
const multiplesOfSeven = [];
let sumOfMultiples = 0;

for (let number = 7; number <= 50; number += 7) {
  multiplesOfSeven.push(number);
  sumOfMultiples += number;
}

console.log("multiples:", multiplesOfSeven);
console.log("koyta:", multiplesOfSeven.length);
console.log("sum:", sumOfMultiples);

// ---- OUTPUT ----
// multiples: [ 7, 14, 21, 28, 35, 42, 49 ]
// koyta: 7
// sum: 196

// ---- UTTOR (short answer) ----
// for (let n = 7; n <= 50; n += 7) — 7 ta multiple, sum 196.
