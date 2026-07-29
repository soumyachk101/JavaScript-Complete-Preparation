/* =============================================================
   05-Loops / 01-for-loop / Q12
   ============================================================= */

// ---- QUESTION ----
// Find the sum of all numbers from 1 to 100 using a for loop.

// ---- EXPLANATION ----
// Create an accumulator variable (totalSum) OUTSIDE the loop — creating it
// inside would reset it every iteration. Inside the loop we just keep adding to it.

// ---- CODE ----
let totalSum = 0;

for (let number = 1; number <= 100; number++) {
  totalSum = totalSum + number;   // or: totalSum += number
}

console.log("Sum from 1 to 100:", totalSum);

// Verify with the formula: n * (n + 1) / 2
console.log("Using the formula:", (100 * 101) / 2);

// ---- OUTPUT ----
// Sum from 1 to 100: 5050
// Using the formula: 5050

// ---- ANSWER ----
// Keep the accumulator outside the loop, += inside. The answer is 5050.
