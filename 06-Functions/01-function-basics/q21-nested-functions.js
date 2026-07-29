/* =============================================================
   06-Functions / 01-function-basics / Q21
   ============================================================= */

// ---- QUESTION ----
// Can an inner function be called from outside the function that contains it?

// ---- EXPLANATION ----
// No. An inner function is bound to the outer function's scope.
// Even after running the outer function, the inner function is not visible outside.
// But the reverse works - an inner function can read the outer function's variables (scope chain).
// This way, helper functions can be kept private.
// Bug: someone might think that calling the outer function also makes the inner one global - it does not.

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
  console.log("calling inner from outside ->", caughtError.message);
}

function outerCounter() {
  const startValue = 10;
  function readOuterVariable() {
    return "inner can read outer's value: " + startValue;
  }
  return readOuterVariable();
}

console.log(outerCounter());

// ---- OUTPUT ----
// Total: Rs 520
// calling inner from outside -> applyServiceCharge is not defined
// inner can read outer's value: 10

// ---- ANSWER ----
// An inner function can't be accessed from outside, but it can read the outer function's variables.
