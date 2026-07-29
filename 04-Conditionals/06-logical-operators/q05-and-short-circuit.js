/* =============================================================
   04-Conditionals / 06-logical-operators / Q05
   ============================================================= */

// ---- QUESTION ----
// What does it mean that `&&` short circuits, and how can you prove that the
// right hand side is never evaluated when the left hand side is falsy?

// ---- EXPLANATION ----
// && looks at the left side first. If it's falsy, the right side doesn't even run.
// Because if one side is false, the answer is already false, there's no need to check further.
// Proof: put a function on the right side that does a console.log.
// If that function's line doesn't print, it means it was never called -> short circuit.

// ---- CODE ----
function checkStock(orderLabel) {
  console.log("  checkStock() is running for", orderLabel);
  return true;
}

let isPaymentDone = false;
console.log("isPaymentDone =", isPaymentDone);
console.log("result =", isPaymentDone && checkStock("order-1"));
console.log("checkStock never ran above -> short circuit");

isPaymentDone = true;
console.log("isPaymentDone =", isPaymentDone);
console.log("result =", isPaymentDone && checkStock("order-2"));

// ---- OUTPUT ----
// isPaymentDone = false
// result = false
// checkStock never ran above -> short circuit
// isPaymentDone = true
//   checkStock() is running for order-2
// result = true

// ---- ANSWER ----
// If &&'s left side is falsy, the right side isn't evaluated at all, and the left
// side's value is returned immediately.
