/* =============================================================
   06-Functions / 04-scope-and-closure / Q23
   ============================================================= */

// ---- QUESTION ----
// How do you build a once wrapper with a closure so an expensive or dangerous function runs only the first time it is called?

// ---- EXPLANATION ----
// Inside once, the hasAlreadyRun flag and savedResult live in a closure, so subsequent calls remember them.
// On the first call, the actual function runs, then afterward only the saved result is returned - the function doesn't run again.
// Payment charges, init, event setup - running these twice is dangerous, once is perfect here.
// Common bug: keeping the flag outside once (global) -> then all wrapped
// functions share one flag, and after one runs, the rest get blocked.
// Another bug: not saving the result -> returns undefined on the second call.

// ---- CODE ----
function once(targetFunction) {
  let hasAlreadyRun = false;
  let savedResult;

  return function wrappedFunction(inputValue) {
    if (hasAlreadyRun) {
      console.log("skipped, already ran once");
      return savedResult;
    }
    hasAlreadyRun = true;
    savedResult = targetFunction(inputValue);
    return savedResult;
  };
}

function chargeCreditCard(chargeAmount) {
  console.log("REAL CHARGE happening for ->", chargeAmount);
  return "receipt-" + chargeAmount;
}

const chargeOnce = once(chargeCreditCard);

console.log("call 1 ->", chargeOnce(500));
console.log("call 2 ->", chargeOnce(500));
console.log("call 3 ->", chargeOnce(999));

function initializeDatabase(databaseName) {
  console.log("connecting to ->", databaseName);
  return "connection-to-" + databaseName;
}

const initializeOnce = once(initializeDatabase);
console.log("init 1 ->", initializeOnce("orders-db"));
console.log("init 2 ->", initializeOnce("orders-db"));
console.log("charge wrapper is unaffected ->", chargeOnce(1));

// ---- OUTPUT ----
// REAL CHARGE happening for -> 500
// call 1 -> receipt-500
// skipped, already ran once
// call 2 -> receipt-500
// skipped, already ran once
// call 3 -> receipt-500
// connecting to -> orders-db
// init 1 -> connection-to-orders-db
// skipped, already ran once
// init 2 -> connection-to-orders-db
// skipped, already ran once
// charge wrapper is unaffected -> receipt-500

// ---- ANSWER ----
// once keeps a flag and the saved result in a closure, so the real function runs only once, and later calls get the old result.
