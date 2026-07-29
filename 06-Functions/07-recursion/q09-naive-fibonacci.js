/* =============================================================
   06-Functions / 07-recursion / Q09
   ============================================================= */

// ---- QUESTION ----
// Write the naive recursive Fibonacci function and print the first ten Fibonacci numbers.

// ---- EXPLANATION ----
// Fibonacci: fib(0) = 0, fib(1) = 1, and fib(n) = fib(n-1) + fib(n-2).
// Two base cases are needed here, because recursion goes back two steps.
// Calling itself twice inside one function is called "tree recursion".
// WHY: this shows how one call can create a whole tree of many calls.
// Common bug: keeping only the fib(0) base case makes fib(1) go into negative indices.

// ---- CODE ----
function fibonacciAt(positionIndex) {
  if (positionIndex === 0) {
    return 0;
  }
  if (positionIndex === 1) {
    return 1;
  }
  return fibonacciAt(positionIndex - 1) + fibonacciAt(positionIndex - 2);
}

const fibonacciList = [];
for (let positionIndex = 0; positionIndex < 10; positionIndex++) {
  fibonacciList.push(fibonacciAt(positionIndex));
}
console.log("first 10 fibonacci numbers: " + fibonacciList.join(", "));
console.log("fibonacciAt(12) = " + fibonacciAt(12));

// ---- OUTPUT ----
// first 10 fibonacci numbers: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34
// fibonacciAt(12) = 144

// ---- ANSWER ----
// fib(n) = fib(n-1) + fib(n-2) with two base cases 0 and 1.
// One call becomes two calls, which is why it's called tree recursion.
