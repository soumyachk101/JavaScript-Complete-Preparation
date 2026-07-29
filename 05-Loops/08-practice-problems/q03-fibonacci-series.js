/* =============================================================
   05-Loops / 08-practice-problems / Q03
   ============================================================= */

// ---- QUESTION ----
// Print the first 10 Fibonacci numbers using a loop.

// ---- EXPLANATION ----
// In Fibonacci, every number = the sum of the previous two. So you need
// two variables: previousNumber and currentNumber. There's a trap when
// swapping — if you update currentNumber first, you lose the old value.
// So keep a temporary variable (or swap in one line with destructuring).

// ---- CODE ----
let previousNumber = 0;
let currentNumber = 1;
const fibonacciList = [];

for (let stepCount = 0; stepCount < 10; stepCount++) {
  fibonacciList.push(previousNumber);
  const nextNumber = previousNumber + currentNumber;
  previousNumber = currentNumber;
  currentNumber = nextNumber;
}

console.log("Fibonacci list:", fibonacciList.join(", "));
console.log("Last number:", fibonacciList[fibonacciList.length - 1]);

// ---- OUTPUT ----
// Fibonacci list: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34
// Last number: 34

// ---- ANSWER ----
// Keep two variables, and save the old value in a temp before swapping.
