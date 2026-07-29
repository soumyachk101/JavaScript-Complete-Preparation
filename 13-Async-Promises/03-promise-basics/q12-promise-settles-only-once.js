/* =============================================================
   13-Async-Promises / 03-promise-basics / Q12
   ============================================================= */

// ---- QUESTION ----
// What happens if you call resolve twice inside the same executor?

// ---- EXPLANATION ----
// The first call wins and locks the promise in place; every later call to resolve
// or reject is silently ignored. A promise settles exactly once.
// Importantly, resolve does NOT stop the executor - the lines after it still run.
// The trap is relying on resolve to act like `return`; if you need to stop, write
// an explicit `return resolve(value);` or a separate return statement.

// ---- CODE ----
const singleSettlePromise = new Promise(function (resolve, reject) {
  resolve("first resolve wins");
  console.log("executor keeps running after resolve");
  resolve("second resolve ignored");
  reject(new Error("this rejection is ignored too"));
  console.log("executor reached its last line");
});

singleSettlePromise
  .then(function (settledValue) {
    console.log("then received       :", settledValue);
  })
  .catch(function (failureReason) {
    console.log("catch never runs    :", failureReason.message);
  });

singleSettlePromise.then(function (secondReadValue) {
  console.log("read a second time  :", secondReadValue);
});

// ---- OUTPUT ----
// executor keeps running after resolve
// executor reached its last line
// then received       : first resolve wins
// read a second time  : first resolve wins

// ---- ANSWER ----
// Only the first resolve or reject takes effect; later calls are ignored, and
// resolve does not stop the rest of the executor from running.
