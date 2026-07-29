/* =============================================================
   05-Loops / 08-practice-problems / Q04
   ============================================================= */

// ---- QUESTION ----
// Calculate the factorial of a number using a loop.

// ---- EXPLANATION ----
// Factorial multiplies everything from 1 up to n. For a sum, start the
// accumulator at 0, but for a product, start it at 1 — starting at 0
// would make everything become 0. This is one trap. Also 0! = 1 (by
// definition), and since the loop doesn't run at all, it stays 1. For
// large numbers (above 21), the result becomes imprecise and needs BigInt.

// ---- CODE ----
function calculateFactorial(inputNumber) {
  let productResult = 1;
  for (let multiplier = 2; multiplier <= inputNumber; multiplier++) {
    productResult *= multiplier;
  }
  return productResult;
}

console.log("5! =", calculateFactorial(5));
console.log("0! =", calculateFactorial(0));
console.log("1! =", calculateFactorial(1));
console.log("10! =", calculateFactorial(10));

// ---- OUTPUT ----
// 5! = 120
// 0! = 1
// 1! = 1
// 10! = 3628800

// ---- ANSWER ----
// Start the product accumulator at 1; both 0! and 1! equal 1.
