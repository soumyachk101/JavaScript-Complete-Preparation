/* =============================================================
   14-Error-Handling / 01-error-basics / Q10
   ============================================================= */

// ---- QUESTION ----
// Can you store an error in a variable and use it later without throwing it?

// ---- EXPLANATION ----
// An error is an ordinary value, so it can sit in a variable, in a property or
// in a constant for as long as you like. Nothing happens until you throw it.
// This is why a shared, pre-built error can be reused, and why you can decide
// at the last moment whether to throw or simply report. The trap is that a
// reused error keeps the stack from where it was created, not where it was
// thrown.

// ---- CODE ----
const notFoundError = new Error("record not found");

console.log("stored, nothing thrown yet");
console.log("still just a value:", notFoundError.message);

const errorRegistry = {
  notFound: notFoundError,
  forbidden: new Error("access denied"),
};

console.log("registry keys:", Object.keys(errorRegistry).join(", "));
console.log("forbidden message:", errorRegistry.forbidden.message);

let decisionMade = false;
if (decisionMade) {
  throw errorRegistry.notFound;
}
console.log("chose not to throw, program continues");

try {
  throw errorRegistry.notFound;
} catch (caughtError) {
  console.log("same object came back?", caughtError === notFoundError);
}

// ---- OUTPUT ----
// stored, nothing thrown yet
// still just a value: record not found
// registry keys: notFound, forbidden
// forbidden message: access denied
// chose not to throw, program continues
// same object came back? true

// ---- ANSWER ----
// Errors are plain values you can store, copy and pass around; only throw gives
// them control-flow meaning.
