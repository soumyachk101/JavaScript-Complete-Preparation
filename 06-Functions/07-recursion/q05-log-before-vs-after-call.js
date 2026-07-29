/* =============================================================
   06-Functions / 07-recursion / Q05
   ============================================================= */

// ---- QUESTION ----
// How does logging before the recursive call differ from logging after it?

// ---- EXPLANATION ----
// Logging BEFORE the recursive call happens on the way in -> ascending order.
// Logging AFTER the recursive call happens while the stack unwinds -> descending order.
// This is because the innermost call returns first, then the outer calls follow.
// WHY: understanding this difference clarifies pre-order vs post-order in tree traversal.
// Common bug: wanting reversed output but printing before the recursive call, getting the opposite result.

// ---- CODE ----
function printBeforeCall(currentNumber, limitNumber) {
  if (currentNumber > limitNumber) {
    return;
  }
  console.log("before-call prints: " + currentNumber);
  printBeforeCall(currentNumber + 1, limitNumber);
}

function printAfterCall(currentNumber, limitNumber) {
  if (currentNumber > limitNumber) {
    return;
  }
  printAfterCall(currentNumber + 1, limitNumber);
  console.log("after-call prints: " + currentNumber);
}

console.log("--- log BEFORE the recursive call ---");
printBeforeCall(1, 4);
console.log("--- log AFTER the recursive call ---");
printAfterCall(1, 4);

// ---- OUTPUT ----
// --- log BEFORE the recursive call ---
// before-call prints: 1
// before-call prints: 2
// before-call prints: 3
// before-call prints: 4
// --- log AFTER the recursive call ---
// after-call prints: 4
// after-call prints: 3
// after-call prints: 2
// after-call prints: 1

// ---- ANSWER ----
// Logging before the call = on the way in (1,2,3,4); logging after the call = on the way back (4,3,2,1).
// The exact same recursion, just a different log position.
