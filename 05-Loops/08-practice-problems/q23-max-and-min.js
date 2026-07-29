/* =============================================================
   05-Loops / 08-practice-problems / Q23
   ============================================================= */

// ---- QUESTION ----
// Find the maximum and minimum of an array with a single loop.

// ---- BEKKHA (Bangla) ----
// Suru-te max = -Infinity ar min = +Infinity dao — tahole prothom element-i
// dutoi replace kore debe. Trap: 0 diye suru korle negative-only array-e
// max bhul ashe. Math.max(...list) sohoj, kintu khub boro array-e (~100k+)
// spread stack overflow ghotay — tokhon loop-i bhorosha.

// ---- CODE ----
const numberList = [-5, -12, -3, -40];

let maximumNumber = -Infinity;
let minimumNumber = Infinity;
for (const currentNumber of numberList) {
  if (currentNumber > maximumNumber) maximumNumber = currentNumber;
  if (currentNumber < minimumNumber) minimumNumber = currentNumber;
}

console.log("Max:", maximumNumber);
console.log("Min:", minimumNumber);
console.log("Math.max diye:", Math.max(...numberList));

// 0 diye suru korle
let wrongMax = 0;
for (const currentNumber of numberList) {
  if (currentNumber > wrongMax) wrongMax = currentNumber;
}
console.log("0 theke suru korle bhul max:", wrongMax);

// ---- OUTPUT ----
// Max: -3
// Min: -40
// Math.max diye: -3
// 0 theke suru korle bhul max: 0

// ---- UTTOR (short answer) ----
// max = -Infinity, min = Infinity theke suru koro; 0 diye suru korle negative-e bhul hobe.
