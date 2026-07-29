/* =============================================================
   13-Async-Promises / 02-callbacks / Q14
   ============================================================= */

// ---- QUESTION ----
// What is inversion of control in callbacks, and what happens when a library
// calls your callback more than once?

// ---- EXPLANATION ----
// When you hand a callback to third-party code you give up control over when,
// how often and with what arguments it is invoked - that is inversion of
// control.
// A buggy or retrying library can call it twice, and side effects such as
// charging a card then happen twice.
// The trap: your callback looks correct in isolation; the defect lives in code
// you do not own, so you must defend inside your own callback.

// ---- CODE ----
function delay(milliseconds, delayCallback) {
  setTimeout(delayCallback, milliseconds);
}

// Pretend third-party payment library with a retry bug.
function buggyPaymentLibrary(amountValue, resultCallback) {
  delay(5, function firstResponse() {
    resultCallback(null, { chargedAmount: amountValue });
  });
  delay(15, function accidentalRetry() {
    resultCallback(null, { chargedAmount: amountValue });
  });
}

let unguardedChargeTotal = 0;

buggyPaymentLibrary(100, function unguardedHandler(paymentError, paymentResult) {
  if (paymentError) return;
  unguardedChargeTotal += paymentResult.chargedAmount;
  console.log("unguarded | charged so far ->", unguardedChargeTotal);
});

delay(40, function reportDamage() {
  console.log("unguarded | final total ->", unguardedChargeTotal);
  console.log("customer double charged? ->", unguardedChargeTotal === 200);
  console.log("who caused this? -> the library, not the callback body");
});

// ---- OUTPUT ----
// unguarded | charged so far -> 100
// unguarded | charged so far -> 200
// unguarded | final total -> 200
// customer double charged? -> true
// who caused this? -> the library, not the callback body

// ---- ANSWER ----
// Passing a callback hands control of its invocation to someone else, so a
// library that calls it twice can double-apply your side effects.
