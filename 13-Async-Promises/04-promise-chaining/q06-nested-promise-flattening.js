/* =============================================================
   13-Async-Promises / 04-promise-chaining / Q06
   ============================================================= */

// ---- QUESTION ----
// If a handler returns a promise that itself resolves to another promise,
// how many .then calls do you need to reach the real value?

// ---- EXPLANATION ----
// Only one. Promises flatten automatically: a chain keeps unwrapping until
// it reaches a value that is not a promise, however deep the nesting is.
// This is why you never see a "promise of a promise" in a .then handler and
// why you do not need helpers to flatten them.
// The trap is writing value.then(...) inside a handler because you expect a
// promise there - the value is already unwrapped.

// ---- CODE ----
const doublyNestedPromise = new Promise((resolve) => {
  resolve(new Promise((innerResolve) => innerResolve("innermost value")));
});

doublyNestedPromise.then((receivedValue) => {
  console.log("single handler received:", receivedValue);
  console.log("is it still a promise?", receivedValue instanceof Promise);
});

Promise.resolve("chain start")
  .then(() => {
    return new Promise((resolve) => {
      resolve(Promise.resolve(Promise.resolve("three levels deep")));
    });
  })
  .then((receivedValue) => {
    console.log("chain handler received:", receivedValue);
    console.log("no extra .then calls were needed");
  })
  .catch((caughtError) => console.log("unexpected error:", caughtError.message));

// ---- OUTPUT ----
// single handler received: innermost value
// is it still a promise? false
// chain handler received: three levels deep
// no extra .then calls were needed

// ---- ANSWER ----
// Nested promises are flattened automatically, so one .then always reaches
// the final non-promise value no matter how deep the nesting.
