/* =============================================================
   06-Functions / 04-scope-and-closure / Q23
   ============================================================= */

// ---- QUESTION ----
// How do you build a once wrapper with a closure so an expensive or dangerous function runs only the first time it is called?

// ---- BEKKHA (Bangla) ----
// once er bhitor hasAlreadyRun flag ar savedResult closure e thake, tai porer call gulo mone rakhe.
// Prothom call e asol function chole, tarpor shudhu saved result return hoy - function ar chole na.
// Payment charge, init, event setup - eksathe duibar hole bipod, ekhane once perfect.
// Common bug: flag ta once er baire (global) rakha -> tokhon shob wrapped function ek flag share kore, ekta cholar por baki gulo block hoye jay.
// Aro ekta bug: result save na kora -> second call e undefined return kore.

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

// ---- UTTOR (short answer) ----
// once closure e ekta flag ar saved result rakhe, tai asol function ekbar i chole ar porer call gulo purano result pay.
