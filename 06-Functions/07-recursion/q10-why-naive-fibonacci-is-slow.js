/* =============================================================
   06-Functions / 07-recursion / Q10
   ============================================================= */

// ---- QUESTION ----
// Why is naive recursive Fibonacci so slow? Count how many calls it actually makes.

// ---- EXPLANATION ----
// Naive fib solves the same sub-problem over and over, because there's no memory here.
// Inside fib(5), fib(3) is calculated twice, fib(2) three times - everything gets recomputed.
// Counting shows the number of calls roughly doubles at each step -> O(2^n) growth.
// WHY: recursion itself isn't slow, it becomes slow when OVERLAPPING sub-problems repeat.
// Common bug: thinking a larger n will only take "a bit" longer - actually the time grows exponentially.

// ---- CODE ----
let totalCallCount = 0;

function fibonacciCounted(positionIndex) {
  totalCallCount++;
  if (positionIndex < 2) {
    return positionIndex;
  }
  return fibonacciCounted(positionIndex - 1) + fibonacciCounted(positionIndex - 2);
}

for (const positionIndex of [5, 10, 15, 20, 25]) {
  totalCallCount = 0;
  const resultValue = fibonacciCounted(positionIndex);
  console.log("fib(" + positionIndex + ") = " + resultValue + " needed " + totalCallCount + " calls");
}

// ---- OUTPUT ----
// fib(5) = 5 needed 15 calls
// fib(10) = 55 needed 177 calls
// fib(15) = 610 needed 1973 calls
// fib(20) = 6765 needed 21891 calls
// fib(25) = 75025 needed 242785 calls

// ---- ANSWER ----
// Naive fib solves the same sub-problem over and over, so the call count becomes O(2^n).
// A slightly larger n makes the call count explode.
