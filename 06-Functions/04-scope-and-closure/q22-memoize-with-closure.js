/* =============================================================
   06-Functions / 04-scope-and-closure / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you write a memoize helper that uses a closure to cache results so the same input is never computed twice?

// ---- BEKKHA (Bangla) ----
// memoize er bhitor ekta resultCache object closure e bache thake, protita call er por o muche jay na.
// Input age dekha thakle cache theke direct answer, na hole compute kore cache e rekhe dey.
// Cache ta private, tai baire theke keu bhul data dhukiye dite pare na.
// Common bug: cache ta memoize er BAIRE rakha - tokhon shob memoized function ek cache share kore ar wrong result dey.
// Aro ekta bug: key hisebe object use kora - object string e convert hoye "[object Object]" hoye shob mishe jay.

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

// ---- UTTOR (short answer) ----
// Closure er bhitor cache rekhe memoize kaj kore - ek input ekbar i compute hoy, ar cache baire theke touch kora jay na.
