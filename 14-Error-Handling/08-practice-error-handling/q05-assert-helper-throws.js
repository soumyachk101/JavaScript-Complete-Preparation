/* =============================================================
   14-Error-Handling / 08-practice-error-handling / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you write a small assert helper that throws a descriptive, named
// error when a condition is not met?

// ---- EXPLANATION ----
// An assert helper collapses "if not condition then throw" into one readable
// line. Give the thrown error a distinct name so callers can recognise a
// broken assumption and separate it from ordinary runtime failures.
// Build the message eagerly only when the check fails, and never put side
// effects inside the condition, because assertions are meant to be pure tests.

// ---- CODE ----
function assert(condition, message) {
  if (!condition) {
    const assertionError = new Error(message);
    assertionError.name = "AssertionError";
    throw assertionError;
  }
}

function describeTemperature(celsius) {
  assert(typeof celsius === "number", "celsius must be a number");
  assert(celsius >= -273.15, "celsius must be above absolute zero");
  return celsius > 30 ? "hot" : "comfortable";
}

console.log("normal call:", describeTemperature(35));

try {
  describeTemperature("warm");
} catch (assertionError) {
  console.log("caught name   :", assertionError.name);
  console.log("caught message:", assertionError.message);
}

try {
  describeTemperature(-400);
} catch (assertionError) {
  console.log("second failure:", assertionError.message);
  console.log("still a real Error?", assertionError instanceof Error);
  console.log("stack first line:", assertionError.stack.split("\n")[0]);
}

// ---- OUTPUT ----
// normal call: hot
// caught name   : AssertionError
// caught message: celsius must be a number
// second failure: celsius must be above absolute zero
// still a real Error? true
// stack first line: AssertionError: celsius must be above absolute zero

// ---- ANSWER ----
// assert(condition, message) throws a named AssertionError when an assumption
// breaks, which documents the contract and keeps the guard to a single line.
