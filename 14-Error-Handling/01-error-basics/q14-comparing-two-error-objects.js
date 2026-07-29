/* =============================================================
   14-Error-Handling / 01-error-basics / Q14
   ============================================================= */

// ---- QUESTION ----
// Are two errors with the same message equal to each other?

// ---- EXPLANATION ----
// Errors are objects, so === compares identity, not contents. Two errors built
// from the same message are two different objects and will never be equal.
// If you want to know whether they mean the same thing, compare name and
// message, or better, compare a stable code you set yourself. The trap is
// writing caughtError === expectedError in a test and watching it always fail.

// ---- CODE ----
const firstTimeout = new Error("request timed out");
const secondTimeout = new Error("request timed out");

console.log("identical by reference?", firstTimeout === secondTimeout);
console.log("same name?", firstTimeout.name === secondTimeout.name);
console.log("same message?", firstTimeout.message === secondTimeout.message);

function meansTheSame(leftError, rightError) {
  return leftError.name === rightError.name && leftError.message === rightError.message;
}
console.log("means the same?", meansTheSame(firstTimeout, secondTimeout));

const codedTimeout = new Error("request timed out");
codedTimeout.code = "ETIMEDOUT";
const otherCodedTimeout = new Error("the request took too long");
otherCodedTimeout.code = "ETIMEDOUT";
console.log("same code?", codedTimeout.code === otherCodedTimeout.code);

const sharedReference = firstTimeout;
console.log("shared reference equal?", sharedReference === firstTimeout);

// ---- OUTPUT ----
// identical by reference? false
// same name? true
// same message? true
// means the same? true
// same code? true
// shared reference equal? true

// ---- ANSWER ----
// === on errors compares object identity, so compare name, message or a stable
// code when you want to know whether two errors mean the same thing.
