/* =============================================================
   06-Functions / 07-recursion / Q11
   ============================================================= */

// ---- QUESTION ----
// How does memoization fix the slow naive Fibonacci, and how many calls does it save?

// ---- EXPLANATION ----
// Memoization means storing already-calculated results in a cache.
// When a new call comes, we check the cache first - if it's there, return
// immediately, if not, calculate it.
// This way, each n is calculated only once, so O(2^n) becomes O(n).
// WHY: the recursion structure stays exactly the same, just one lookup is added.
// Common bug: creating the cache INSIDE the function -> every call gets a fresh empty cache, no benefit at all.

// ---- CODE ----
function fibonacciMemoized(positionIndex, memoCache) {
  if (memoCache[positionIndex] !== undefined) {
    return memoCache[positionIndex];
  }
  if (positionIndex < 2) {
    return positionIndex;
  }
  const computedValue =
    fibonacciMemoized(positionIndex - 1, memoCache) +
    fibonacciMemoized(positionIndex - 2, memoCache);
  memoCache[positionIndex] = computedValue;
  return computedValue;
}

let naiveCallCount = 0;
function fibonacciNaive(positionIndex) {
  naiveCallCount++;
  if (positionIndex < 2) {
    return positionIndex;
  }
  return fibonacciNaive(positionIndex - 1) + fibonacciNaive(positionIndex - 2);
}

const sharedCache = {};
console.log("memoized fib(30) = " + fibonacciMemoized(30, sharedCache));
console.log("cache stores " + Object.keys(sharedCache).length + " solved sub-problems");
console.log("naive fib(30) = " + fibonacciNaive(30));
console.log("naive version needed " + naiveCallCount + " calls for the same answer");

// ---- OUTPUT ----
// memoized fib(30) = 832040
// cache stores 29 solved sub-problems
// naive fib(30) = 832040
// naive version needed 2692537 calls for the same answer

// ---- ANSWER ----
// Storing the result in a cache solves each n once -> O(2^n) becomes O(n).
// The cache must live outside the recursion, otherwise there's no benefit.
