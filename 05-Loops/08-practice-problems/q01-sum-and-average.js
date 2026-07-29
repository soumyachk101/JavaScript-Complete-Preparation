/* =============================================================
   05-Loops / 08-practice-problems / Q01
   ============================================================= */

// ---- QUESTION ----
// Find the sum and average of an array of numbers.

// ---- EXPLANATION ----
// You need an accumulator variable to hold the total, and it must be
// declared OUTSIDE the loop — declaring it inside would reset it on every
// iteration. Average = sum / length. Big trap: an empty array has length
// 0, so the average would become NaN (0/0). So check the length first.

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
console.log("0/0 on an empty array gives:", 0 / emptyList.length);
console.log("average with a guard:", emptyList.length === 0 ? 0 : 1);

// ---- OUTPUT ----
// Total sum: 105
// Average: 26.25
// 0/0 on an empty array gives: NaN
// average with a guard: 0

// ---- ANSWER ----
// Keep the accumulator outside the loop, and check for length 0 before computing the average.
