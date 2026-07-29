/* =============================================================
   13-Async-Promises / 03-promise-basics / Q14
   ============================================================= */

// ---- QUESTION ----
// What happens to a plain value that you return from inside a .then callback?

// ---- EXPLANATION ----
// Every .then returns a brand new promise. Whatever you return from the callback
// becomes the fulfilment value of that new promise, so the next .then receives it.
// This is how data is passed from one step of a chain to the next.
// The trap is forgetting the `return` keyword: without it the callback returns
// undefined and the next step receives undefined instead of your value.

// ---- CODE ----
const priceChain = Promise.resolve(200);

priceChain
  .then(function (basePrice) {
    console.log("step 1 got     :", basePrice);
    return basePrice * 2;
  })
  .then(function (doubledPrice) {
    console.log("step 2 got     :", doubledPrice);
    return "total is " + doubledPrice;
  })
  .then(function (finalText) {
    console.log("step 3 got     :", finalText);
  });

const firstThenResult = priceChain.then(function (value) {
  return value;
});
console.log("then returns a promise :", firstThenResult instanceof Promise);
console.log("same object as source  :", firstThenResult === priceChain);

// ---- OUTPUT ----
// then returns a promise : true
// same object as source  : false
// step 1 got     : 200
// step 2 got     : 400
// step 3 got     : total is 400

// ---- ANSWER ----
// A value returned from a .then callback becomes the fulfilment value of the new
// promise that .then returns, so the next .then in the chain receives it.
