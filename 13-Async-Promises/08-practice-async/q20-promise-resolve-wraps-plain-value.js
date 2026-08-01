/* =============================================================
   13-Async-Promises / 08-practice-async / Q20
   ============================================================= */

// ---- QUESTION ----
// What does Promise.resolve do differently when given a plain value versus
// when given a promise that is already pending or already settled?

// ---- EXPLANATION ----
// Promise.resolve(value) hands back a new promise that is already fulfilled
// with that value - useful for treating a possibly-sync value the same way as
// an async one. Given an existing promise, though, it does not wrap it again;
// it returns that exact same promise back, unchanged. This makes it a cheap,
// safe way to normalise "maybe a promise, maybe not" into "definitely a
// promise" at the top of a function.

// ---- CODE ----
async function main() {
  const wrappedNumber = Promise.resolve(42);
  console.log("wrapped plain value is a Promise:", wrappedNumber instanceof Promise);
  console.log("awaited value:", await wrappedNumber);

  const originalPromise = new Promise((resolve) => resolve("already a promise"));
  const rewrapped = Promise.resolve(originalPromise);
  console.log("Promise.resolve on a promise returns the same instance:", rewrapped === originalPromise);

  function normalizeToPromise(maybeValue) {
    return Promise.resolve(maybeValue);
  }

  console.log("normalized plain value :", await normalizeToPromise("plain"));
  console.log("normalized promise     :", await normalizeToPromise(Promise.resolve("already async")));
}

main();

// ---- OUTPUT ----
// wrapped plain value is a Promise: true
// awaited value: 42
// Promise.resolve on a promise returns the same instance: true
// normalized plain value : plain
// normalized promise     : already async

// ---- ANSWER ----
// Promise.resolve wraps a plain value in an already-fulfilled promise, but
// passed an existing promise it returns that same promise, not a new wrapper.
