/* =============================================================
   14-Error-Handling / 02-try-catch-finally / Q03
   ============================================================= */

// ---- QUESTION ----
// Does the catch block run on every call, or only when something throws?

// ---- EXPLANATION ----
// catch is not a callback that runs after try - it runs only when the try
// block throws. On the happy path the engine skips catch completely.
// That is why you can put a return inside try and never touch catch.
// The trap: putting logging or cleanup in catch and expecting it every time.
// Cleanup that must always happen belongs in finally, not in catch.

// ---- CODE ----
let catchBlockRunCount = 0;

function divideSafely(numerator, denominator) {
  try {
    if (denominator === 0) {
      throw new RangeError("cannot divide by zero");
    }
    const quotient = numerator / denominator;
    console.log("try finished, quotient:", quotient);
    return quotient;
  } catch (error) {
    catchBlockRunCount += 1;
    console.log("catch ran because:", error.message);
    return null;
  }
}

console.log("call 1 returned:", divideSafely(10, 2));
console.log("call 2 returned:", divideSafely(10, 5));
console.log("call 3 returned:", divideSafely(10, 0));
console.log("catch block ran this many times:", catchBlockRunCount);

// ---- OUTPUT ----
// try finished, quotient: 5
// call 1 returned: 5
// try finished, quotient: 2
// call 2 returned: 2
// catch ran because: cannot divide by zero
// call 3 returned: null
// catch block ran this many times: 1

// ---- ANSWER ----
// The catch block executes only when the try block throws; successful runs
// skip it entirely.
