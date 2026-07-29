/* =============================================================
   13-Async-Promises / 03-promise-basics / Q17
   ============================================================= */

// ---- QUESTION ----
// What does the next .then receive when the previous callback returns nothing?

// ---- EXPLANATION ----
// A callback with no return statement returns undefined, so the promise that .then
// produces fulfils with undefined and the next step receives undefined.
// The same thing happens with an arrow function that uses a block body but forgets
// to return.
// The trap is a silent bug: nothing throws, you just get undefined further down the
// chain and spend an hour looking in the wrong place.

// ---- CODE ----
Promise.resolve("order-99")
  .then(function (orderId) {
    console.log("step 1 received :", orderId);
    orderId.toUpperCase();
  })
  .then(function (receivedValue) {
    console.log("step 2 received :", receivedValue);
  });

Promise.resolve("order-99")
  .then(function (orderId) {
    console.log("step 1 received :", orderId);
    return orderId.toUpperCase();
  })
  .then(function (receivedValue) {
    console.log("step 2 received :", receivedValue);
  });

// ---- OUTPUT ----
// step 1 received : order-99
// step 1 received : order-99
// step 2 received : undefined
// step 2 received : ORDER-99

// ---- ANSWER ----
// A .then callback with no return fulfils with undefined, so the next step silently
// receives undefined - always return the value you want to pass on.
