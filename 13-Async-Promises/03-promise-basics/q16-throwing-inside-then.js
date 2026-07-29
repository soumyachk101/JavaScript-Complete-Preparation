/* =============================================================
   13-Async-Promises / 03-promise-basics / Q16
   ============================================================= */

// ---- QUESTION ----
// What happens if you throw an error inside a .then callback or inside an executor?

// ---- EXPLANATION ----
// A throw inside a .then callback rejects the promise that .then returns, so the
// error flows to the next .catch just like a reject would.
// A throw inside the executor of `new Promise` behaves the same way: the promise is
// rejected with that error.
// The trap is wrapping promise code in try/catch and expecting it to catch these -
// a plain try/catch around the chain will not see an asynchronous rejection.

// ---- CODE ----
const thrownInExecutor = new Promise(function () {
  throw new Error("thrown inside the executor");
});

thrownInExecutor.catch(function (failureReason) {
  console.log("executor throw    :", failureReason.message);
});

Promise.resolve("starting value")
  .then(function (incomingValue) {
    console.log("step 1 received   :", incomingValue);
    throw new Error("thrown inside then");
  })
  .then(function () {
    console.log("this step is skipped entirely");
  })
  .catch(function (failureReason) {
    console.log("catch received    :", failureReason.message);
    return "recovered value";
  })
  .then(function (recoveredValue) {
    console.log("chain continues   :", recoveredValue);
  });

// ---- OUTPUT ----
// executor throw    : thrown inside the executor
// step 1 received   : starting value
// catch received    : thrown inside then
// chain continues   : recovered value

// ---- ANSWER ----
// A throw inside a .then callback or an executor rejects that promise, so the error
// travels down the chain to the next .catch.
