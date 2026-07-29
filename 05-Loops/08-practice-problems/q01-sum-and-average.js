/* =============================================================
   05-Loops / 08-practice-problems / Q01
   ============================================================= */

// ---- QUESTION ----
// Find the sum and average of an array of numbers.

// ---- BEKKHA (Bangla) ----
// Total rakhar jonno ekta accumulator variable lage, ar seta loop-er
// BAIRE declare korte hobe — bhitore dile protita ghurbar-e reset hoye
// jabe. Average = sum / length. Boro trap: khali array-te length 0, tai
// average NaN hoye jabe (0/0). Tai age length check koro.

// ---- CODE ----
const numberList = [10, 20, 30, 45];

let totalSum = 0;
for (const currentNumber of numberList) {
  totalSum += currentNumber;
}

const averageValue = numberList.length === 0 ? 0 : totalSum / numberList.length;

console.log("Total sum:", totalSum);
console.log("Average:", averageValue);

const emptyList = [];
console.log("Khali array-e 0/0 dile:", 0 / emptyList.length);
console.log("Guard soho average:", emptyList.length === 0 ? 0 : 1);

// ---- OUTPUT ----
// Total sum: 105
// Average: 26.25
// Khali array-e 0/0 dile: NaN
// Guard soho average: 0

// ---- UTTOR (short answer) ----
// Accumulator loop-er baire rakho, ar average ber korar age length 0 check koro.
