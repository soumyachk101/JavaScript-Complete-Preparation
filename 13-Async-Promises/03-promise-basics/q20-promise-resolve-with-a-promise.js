/* =============================================================
   13-Async-Promises / 03-promise-basics / Q20
   ============================================================= */

// ---- QUESTION ----
// What does Promise.resolve return when you hand it a promise or a thenable object?

// ---- EXPLANATION ----
// If you pass a real promise, Promise.resolve gives back that exact same promise -
// it does not wrap it a second time.
// If you pass a "thenable" (any object with a .then method), it adopts that object
// and waits for it to settle.
// The trap is expecting a nested promise: Promise.resolve(Promise.resolve(5)) still
// fulfils with 5, never with a promise object.

// ---- CODE ----
const innerPromise = new Promise(function (resolve) {
  setTimeout(function () {
    resolve("value from the inner promise");
  }, 10);
});

const wrappedPromise = Promise.resolve(innerPromise);
console.log("same object returned :", wrappedPromise === innerPromise);

wrappedPromise.then(function (deliveredValue) {
  console.log("no double wrapping   :", deliveredValue);
});

const customThenable = {
  then: function (resolve) {
    resolve("value from a thenable object");
  },
};

Promise.resolve(customThenable).then(function (adoptedValue) {
  console.log("thenable adopted     :", adoptedValue);
});

Promise.resolve(Promise.resolve(5)).then(function (flattenedValue) {
  console.log("flattened value      :", flattenedValue);
});

// ---- OUTPUT ----
// same object returned : true
// flattened value      : 5
// thenable adopted     : value from a thenable object
// no double wrapping   : value from the inner promise

// ---- ANSWER ----
// Promise.resolve returns the same promise unchanged when given one, and adopts any
// thenable, so the result is never a promise wrapped inside a promise.
