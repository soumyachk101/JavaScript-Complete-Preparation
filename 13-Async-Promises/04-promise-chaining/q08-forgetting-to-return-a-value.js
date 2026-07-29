/* =============================================================
   13-Async-Promises / 04-promise-chaining / Q08
   ============================================================= */

// ---- QUESTION ----
// What does the next link receive when you forget the return statement inside
// a .then callback?

// ---- EXPLANATION ----
// A JavaScript function with no return statement returns undefined, so the
// chain simply passes undefined to the next handler.
// Nothing throws and nothing warns; the chain keeps running happily with a
// missing value, which makes this bug hard to spot.
// The trap is that computing the value is not enough - the value has to be
// returned for the chain to carry it forward.

// ---- CODE ----
Promise.resolve(4)
  .then((currentValue) => {
    const doubledValue = currentValue * 2;
    console.log("broken handler computed:", doubledValue);
    // the return statement is missing on purpose
  })
  .then((currentValue) => {
    console.log("next handler received:", currentValue);
    console.log("value is undefined:", currentValue === undefined);
  })
  .then(() => {
    console.log("----");
    return Promise.resolve(4);
  })
  .then((currentValue) => {
    const doubledValue = currentValue * 2;
    console.log("fixed handler computed:", doubledValue);
    return doubledValue;
  })
  .then((currentValue) => {
    console.log("next handler received:", currentValue);
    console.log("value is undefined:", currentValue === undefined);
  })
  .catch((caughtError) => console.log("unexpected error:", caughtError.message));

// ---- OUTPUT ----
// broken handler computed: 8
// next handler received: undefined
// value is undefined: true
// ----
// fixed handler computed: 8
// next handler received: 8
// value is undefined: false

// ---- ANSWER ----
// A handler without a return statement resolves with undefined, so the next
// link silently receives undefined instead of the computed value.
