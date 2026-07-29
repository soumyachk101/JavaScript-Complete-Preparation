/* =============================================================
   06-Functions / 07-recursion / Q11
   ============================================================= */

// ---- QUESTION ----
// How does memoization fix the slow naive Fibonacci, and how many calls does it save?

// ---- BEKKHA (Bangla) ----
// Memoization mane already calculate kora result ekta cache e rekhe dewa.
// Notun call ase, prothome cache e dekhi - thakle sathe sathe return, na thakle calculate.
// Ete prottek n ekbar matro calculate hoy, tai O(2^n) theke O(n) hoye jay.
// WHY: recursion er structure ekdom same thake, sudhu ekta lookup add hocche.
// Common bug: cache ta function er BHITORE banano -> proti call e notun khali cache, kono labh nei.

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

// ---- UTTOR (short answer) ----
// Cache e result rakhle prottek n ekbar solve hoy -> O(2^n) theke O(n).
// Cache ta recursion er baire rakhte hobe, noile kono labh hoy na.
