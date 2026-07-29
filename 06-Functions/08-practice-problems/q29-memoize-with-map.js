/* =============================================================
   06-Functions / 08-practice-problems / Q29
   ============================================================= */

// ---- QUESTION ----
// Write a memoize helper backed by a Map, and explain why a Map beats a plain object here.

// ---- EXPLANATION ----
// The cache lives in a closure, so each memoized function gets its own private store.
// A Map keeps keys of any type and has no inherited keys, so "toString" or "constructor" cannot fake a hit.
// The arguments are turned into a single string key with JSON.stringify so multi-argument calls work.
// WHY: it turns an expensive repeated computation into a lookup without changing the original function.
// Common trap: putting the cache outside the helper - then every memoized function shares one wrong cache.

// ---- CODE ----
function memoize(expensiveFunction) {
  const resultCache = new Map();

  return function (...callArguments) {
    const cacheKey = JSON.stringify(callArguments);
    if (resultCache.has(cacheKey)) {
      console.log("cache hit for", cacheKey);
      return resultCache.get(cacheKey);
    }
    const computedResult = expensiveFunction(...callArguments);
    resultCache.set(cacheKey, computedResult);
    return computedResult;
  };
}

let slowCallCount = 0;
function slowMultiply(firstNumber, secondNumber) {
  slowCallCount++;
  let accumulated = 0;
  for (let step = 0; step < 100000; step++) {
    accumulated += 1;
  }
  return firstNumber * secondNumber + (accumulated - accumulated);
}

const fastMultiply = memoize(slowMultiply);
console.log("first call ->", fastMultiply(12, 12));
console.log("same arguments ->", fastMultiply(12, 12));
console.log("different arguments ->", fastMultiply(5, 5));
console.log("real work happened", slowCallCount, "times for 3 calls");

const secondMemoized = memoize(slowMultiply);
console.log("a second memoized copy has its own empty cache ->", secondMemoized(12, 12));
console.log("real work count is now", slowCallCount);

const plainObjectCache = {};
console.log("a plain object inherits keys, so 'toString' looks cached ->", "toString" in plainObjectCache);
console.log("a Map does not ->", new Map().has("toString"));

// ---- OUTPUT ----
// first call -> 144
// cache hit for [12,12]
// same arguments -> 144
// different arguments -> 25
// real work happened 2 times for 3 calls
// a second memoized copy has its own empty cache -> 144
// real work count is now 3
// a plain object inherits keys, so 'toString' looks cached -> true
// a Map does not -> false

// ---- ANSWER ----
// Keep a Map in a closure, key it on a stringified argument list, and return the stored value on a hit.
// A Map has no inherited keys, so accidental prototype names can never be mistaken for cached results.
