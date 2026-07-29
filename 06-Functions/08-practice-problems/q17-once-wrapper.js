/* =============================================================
   06-Functions / 08-practice-problems / Q17
   ============================================================= */

// ---- QUESTION ----
// Write a `once` higher-order function that wraps any function so the wrapped
// version runs only on the first call and returns the cached result afterwards.

// ---- BEKKHA (Bangla) ----
// Closure e duita jinis rakhi: `hasRun` flag ar `savedResult`.
// Prothom call e asol function chole, result save hoy; tarpor sob call e sei
// saved result-i firiye deya hoy -- arguments jai hok na keno.
// `apply(this, callArguments)` use korle object method hisebe use korleo `this` thik thake.
// Common bug: flag ke wrapper er bhitore declare kora -> proti call e reset hoye jay.

// ---- CODE ----
function once(targetFunction) {
  let hasRun = false;
  let savedResult;

  return function (...callArguments) {
    if (!hasRun) {
      hasRun = true;
      savedResult = targetFunction.apply(this, callArguments);
    }
    return savedResult;
  };
}

let realCallCount = 0;
const initializeApp = once(function (appName) {
  realCallCount = realCallCount + 1;
  return "initialized " + appName;
});

console.log(initializeApp("dashboard"));
console.log(initializeApp("something-else"));
console.log(initializeApp("another-try"));
console.log("real calls ->", realCallCount);

// ---- OUTPUT ----
// initialized dashboard
// initialized dashboard
// initialized dashboard
// real calls -> 1

// ---- UTTOR (short answer) ----
// Closure e flag ar result rekhe prothom call er por sudhu cached value return koro.
// Flag ta returned function er BAIRE declare korte hobe.
