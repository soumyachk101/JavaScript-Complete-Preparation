/* =============================================================
   06-Functions / 04-scope-and-closure / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you write a memoize helper that uses a closure to cache results so the same input is never computed twice?

// ---- EXPLANATION ----
// Inside memoize, a resultCache object stays alive in the closure, not erased even after each call.
// If the input was seen before, the answer comes directly from the cache, otherwise it's computed and stored.
// The cache is private, so no one from outside can inject wrong data into it.
// Common bug: keeping the cache OUTSIDE memoize - then all memoized functions
// share one cache and give wrong results.
// Another bug: using an object as the key - it converts to a string, becoming
// "[object Object]" and everything gets mixed together.

// ---- CODE ----
let realComputationCount = 0;

function slowSquare(inputNumber) {
  realComputationCount = realComputationCount + 1;
  return inputNumber * inputNumber;
}

function memoize(originalFunction) {
  const resultCache = {};

  return function memoizedFunction(inputNumber) {
    if (inputNumber in resultCache) {
      console.log("cache hit for ->", inputNumber);
      return resultCache[inputNumber];
    }
    console.log("computing for ->", inputNumber);
    const computedResult = originalFunction(inputNumber);
    resultCache[inputNumber] = computedResult;
    return computedResult;
  };
}

const fastSquare = memoize(slowSquare);

console.log("result ->", fastSquare(5));
console.log("result ->", fastSquare(5));
console.log("result ->", fastSquare(9));
console.log("result ->", fastSquare(9));
console.log("real computations done ->", realComputationCount);

const anotherFastSquare = memoize(slowSquare);
console.log("new memoized copy has its own empty cache");
console.log("result ->", anotherFastSquare(5));

try {
  console.log(resultCache);
} catch (error) {
  console.log("cache stays private ->", error.message);
}

// ---- OUTPUT ----
// computing for -> 5
// result -> 25
// cache hit for -> 5
// result -> 25
// computing for -> 9
// result -> 81
// cache hit for -> 9
// result -> 81
// real computations done -> 2
// new memoized copy has its own empty cache
// computing for -> 5
// result -> 25
// cache stays private -> resultCache is not defined

// ---- ANSWER ----
// Keeping the cache inside a closure makes memoize work - each input is computed once, and the cache can't be touched from outside.
