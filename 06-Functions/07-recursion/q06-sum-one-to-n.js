/* =============================================================
   06-Functions / 07-recursion / Q06
   ============================================================= */

// ---- QUESTION ----
// Write a recursive function that returns the sum of all numbers from 1 up to n.

// ---- EXPLANATION ----
// Idea: sumUpTo(n) = n + sumUpTo(n - 1), and sumUpTo(0) = 0 (base case).
// Each call keeps its own number and delegates the rest of the sum to a smaller call.
// The return values add up as the stack unwinds, climbing back up.
// WHY: this is the first example where recursion doesn't just print, it RETURNS a value.
// Common bug: forgetting to write `return` before the recursive call -> getting undefined.

// ---- CODE ----
function sumUpTo(lastNumber) {
  if (lastNumber === 0) {
    return 0;
  }
  return lastNumber + sumUpTo(lastNumber - 1);
}

const testNumbers = [1, 3, 5, 10];
for (const testNumber of testNumbers) {
  console.log("sumUpTo(" + testNumber + ") = " + sumUpTo(testNumber));
}

// ---- OUTPUT ----
// sumUpTo(1) = 1
// sumUpTo(3) = 6
// sumUpTo(5) = 15
// sumUpTo(10) = 55

// ---- ANSWER ----
// sumUpTo(n) = n + sumUpTo(n-1), base case sumUpTo(0) = 0.
// Forgetting `return` before the recursive call gives undefined.
