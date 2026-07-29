/* =============================================================
   06-Functions / 07-recursion / Q09
   ============================================================= */

// ---- QUESTION ----
// Write the naive recursive Fibonacci function and print the first ten Fibonacci numbers.

// ---- BEKKHA (Bangla) ----
// Fibonacci: fib(0) = 0, fib(1) = 1, ar fib(n) = fib(n-1) + fib(n-2).
// Ekhane DUI ta base case lage, karon recursion dui step pichone jay.
// Ekta function er vitor dui bar recursive call ke "tree recursion" bole.
// WHY: ekhan theke bojha jay ek call theke onek call er gach toiri hote pare.
// Common bug: shudhu fib(0) base case rakhle fib(1) theke negative index e chole jay.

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

// ---- UTTOR (short answer) ----
// fib(n) = fib(n-1) + fib(n-2) with two base cases 0 and 1.
// Ek call theke dui call hoy, tai eta tree recursion.
