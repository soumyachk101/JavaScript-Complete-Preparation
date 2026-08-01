/* =============================================================
   14-Error-Handling / 08-practice-error-handling / Q22
   ============================================================= */

// ---- QUESTION ----
// Beyond validating a single function's arguments, how does the same assert
// helper get reused across several UNRELATED checks inside one bigger
// workflow?

// ---- EXPLANATION ----
// The assert helper itself does not care what it is checking - it just turns
// a condition into a throw - so the same `assert(condition, message)` can
// guard argument validation, a mid-workflow invariant, and a final sanity
// check on the result, all in the same function.
// Reusing one helper for all of these keeps every guard reading the same way,
// which makes a long workflow easier to scan than a mix of custom if/throw
// blocks with different shapes.
// The trap: assert is for programming errors and broken invariants, not for
// expected user-facing validation failures - mixing the two makes it harder
// to tell "this should never happen" apart from "the user made a mistake".

// ---- CODE ----
function assert(condition, message) {
  if (!condition) {
    throw new Error(`assertion failed: ${message}`);
  }
}

function processRefund(order, refundAmount) {
  // check 1: argument shape
  assert(typeof order === "object" && order !== null, "order must be an object");
  assert(typeof refundAmount === "number", "refundAmount must be a number");

  // check 2: mid-workflow invariant
  const newBalance = order.amountPaid - refundAmount;
  assert(newBalance >= 0, "refund cannot exceed the amount paid");

  order.amountPaid = newBalance;

  // check 3: sanity check on the result before returning it
  assert(Number.isFinite(order.amountPaid), "resulting amountPaid must be a finite number");

  return order;
}

console.log(processRefund({ amountPaid: 100 }, 30));

try {
  processRefund({ amountPaid: 100 }, 150);
} catch (error) {
  console.log("caught:", error.message);
}

try {
  processRefund(null, 30);
} catch (error) {
  console.log("caught:", error.message);
}

// ---- OUTPUT ----
// { amountPaid: 70 }
// caught: assertion failed: refund cannot exceed the amount paid
// caught: assertion failed: order must be an object

// ---- ANSWER ----
// The same assert(condition, message) helper guards argument shape, a
// mid-workflow invariant and a final sanity check, keeping every guard the same shape.
