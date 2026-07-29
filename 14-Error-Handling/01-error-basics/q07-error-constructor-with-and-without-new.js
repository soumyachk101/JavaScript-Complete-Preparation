/* =============================================================
   14-Error-Handling / 01-error-basics / Q07
   ============================================================= */

// ---- QUESTION ----
// Does calling Error("boom") without new behave differently from new Error("boom")?

// ---- EXPLANATION ----
// Error is one of the few constructors that works with or without new: called
// as a plain function it still builds and returns a fresh error object. Both
// forms produce independent instances with the same name, message and stack.
// The trap is assuming this holds for your own classes - a class you write with
// the class keyword throws a TypeError when called without new.

// ---- CODE ----
const withNewKeyword = new Error("created with new");
const withoutNewKeyword = Error("created without new");

console.log("with new    ->", withNewKeyword.name, "|", withNewKeyword.message);
console.log("without new ->", withoutNewKeyword.name, "|", withoutNewKeyword.message);
console.log("both are Error instances?",
  withNewKeyword instanceof Error && withoutNewKeyword instanceof Error);
console.log("same object?", withNewKeyword === withoutNewKeyword);

class ValidationError extends Error {}

try {
  ValidationError("no new keyword here");
} catch (classCallError) {
  console.log("class called without new:", classCallError.name);
}

// ---- OUTPUT ----
// with new    -> Error | created with new
// without new -> Error | created without new
// both are Error instances? true
// same object? false
// class called without new: TypeError

// ---- ANSWER ----
// Error works identically with or without new, but a class declared with the
// class keyword must be called with new or it throws a TypeError.
