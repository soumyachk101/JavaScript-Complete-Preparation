/* =============================================================
   13-Async-Promises / 04-promise-chaining / Q07
   ============================================================= */

// ---- QUESTION ----
// What does the resolve function of a new Promise do when you pass it another
// promise instead of a plain value?

// ---- EXPLANATION ----
// It does not store the promise as the value; it adopts its state, so the
// outer promise stays pending until the inner one settles.
// If the inner promise rejects, the outer promise rejects with the same
// reason - adoption covers failure as well as success.
// The trap is expecting the handler to receive the inner promise object; it
// receives the inner promise's resolved value instead.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

const innerPromise = delay(10).then(() => "value from the inner promise");

const outerPromise = new Promise((resolve) => {
  console.log("resolving the outer promise with another promise");
  resolve(innerPromise);
});

console.log("outerPromise is a promise:", outerPromise instanceof Promise);

outerPromise
  .then((settledValue) => {
    console.log("outer promise settled with:", settledValue);
    console.log("settled value is itself a promise:", settledValue instanceof Promise);

    const failingInnerPromise = delay(10).then(() => {
      throw new Error("inner promise failed");
    });
    return new Promise((resolve) => resolve(failingInnerPromise));
  })
  .then(() => {
    console.log("this handler never runs");
  })
  .catch((caughtError) => {
    console.log("adopted rejection reached the catch:", caughtError.message);
  });

// ---- OUTPUT ----
// resolving the outer promise with another promise
// outerPromise is a promise: true
// outer promise settled with: value from the inner promise
// settled value is itself a promise: false
// adopted rejection reached the catch: inner promise failed

// ---- ANSWER ----
// resolve(promise) makes the outer promise adopt the inner one, waiting for
// it and copying its fulfilment value or its rejection reason.
