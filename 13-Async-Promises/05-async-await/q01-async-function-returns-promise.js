/* =============================================================
   13-Async-Promises / 05-async-await / Q01
   ============================================================= */

// ---- QUESTION ----
// What does calling an async function actually give you back?

// ---- EXPLANATION ----
// The `async` keyword changes the return type of a function: whatever you write
// inside, the call always hands you a Promise. Returning 7 gives a promise that
// fulfils with 7, and returning nothing gives a promise that fulfils with
// undefined. The common trap is treating the call like a normal function and
// using the result directly, because the result is the promise, not the value.

// ---- CODE ----
async function loadUserName() {
  return "Ada";
}

const promiseFromAsyncCall = loadUserName();

console.log("typeof loadUserName        :", typeof loadUserName);
console.log("returned value is a Promise:", promiseFromAsyncCall instanceof Promise);
console.log("printing it directly       :", String(promiseFromAsyncCall));

promiseFromAsyncCall.then(function (userName) {
  console.log("value inside the promise   :", userName);
});

// ---- OUTPUT ----
// typeof loadUserName        : function
// returned value is a Promise: true
// printing it directly       : [object Promise]
// value inside the promise   : Ada

// ---- ANSWER ----
// An async function always returns a Promise; the value you `return` becomes the
// value that promise fulfils with.
