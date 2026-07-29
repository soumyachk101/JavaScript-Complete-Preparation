/* =============================================================
   06-Functions / 01-function-basics / Q21
   ============================================================= */

// ---- QUESTION ----
// Can an inner function be called from outside the function that contains it?

// ---- BEKKHA (Bangla) ----
// Na. Bhitorer function outer function-er scope-e bandha thake.
// Outer function chalale-o bhitorer function baire visible hoy na.
// Kintu ulto-ta hoy - inner function outer-er variable porte pare (scope chain).
// Ei bhabe helper function-take private rakha jay.
// Bug: keu bhabe outer call korle inner-o global hoye gelo - ta hoy na.

// ---- CODE ----
function processOrder(orderAmount) {
  function applyServiceCharge(baseAmount) {
    return baseAmount + 20;
  }

  function formatAmount(finalAmount) {
    return "Total: Rs " + finalAmount;
  }

  const chargedAmount = applyServiceCharge(orderAmount);
  return formatAmount(chargedAmount);
}

console.log(processOrder(500));

try {
  applyServiceCharge(100);
} catch (caughtError) {
  console.log("baire theke inner call ->", caughtError.message);
}

function outerCounter() {
  const startValue = 10;
  function readOuterVariable() {
    return "inner outer-er value porte parche: " + startValue;
  }
  return readOuterVariable();
}

console.log(outerCounter());

// ---- OUTPUT ----
// Total: Rs 520
// baire theke inner call -> applyServiceCharge is not defined
// inner outer-er value porte parche: 10

// ---- UTTOR (short answer) ----
// Inner function baire theke access hoy na, kintu se outer-er variable porte pare.
