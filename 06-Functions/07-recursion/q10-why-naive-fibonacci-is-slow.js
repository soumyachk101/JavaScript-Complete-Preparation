/* =============================================================
   06-Functions / 07-recursion / Q10
   ============================================================= */

// ---- QUESTION ----
// Why is naive recursive Fibonacci so slow? Count how many calls it actually makes.

// ---- BEKKHA (Bangla) ----
// Naive fib ekei sub-problem barbar solve kore, karon ekhane kono memory nei.
// fib(5) er vitor fib(3) dubar, fib(2) tinbar calculate hoy - purota abar theke.
// Counter diye dekhle call sonkha proti step e prai double hoy -> O(2^n) growth.
// WHY: recursion nijei slow noy, OVERLAPPING sub-problem repeat hole slow hoy.
// Common bug: bhaba je n boro hole shudhu "ektu" der lagbe - asole time exponentially bare.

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

// ---- UTTOR (short answer) ----
// Naive fib same sub-problem barbar solve kore, tai call sonkha O(2^n) hoye jay.
// n ektu barlei call sonkha bishal bere jay.
