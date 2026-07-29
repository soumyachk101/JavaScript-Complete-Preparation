/* =============================================================
   05-Loops / 01-for-loop / Q13
   ============================================================= */

// ---- QUESTION ----
// Calculate the factorial of a number (5! = 5 x 4 x 3 x 2 x 1) using a for loop.

// ---- EXPLANATION ----
// For a sum, the accumulator starts at 0, but for a PRODUCT it starts at 1.
// Starting at 0 would make every multiplication result in 0 — this is a very common mistake.

// ---- CODE ----
function factorial(inputNumber) {
  let result = 1;                 // not 0!

  for (let multiplier = 2; multiplier <= inputNumber; multiplier++) {
    result = result * multiplier;
  }

  return result;
}

console.log("5! =", factorial(5));
console.log("0! =", factorial(0));   // 1 (by definition)

// ---- OUTPUT ----
// 5! = 120
// 0! = 1

// ---- ANSWER ----
// Start result at 1, then multiply it on each iteration.
