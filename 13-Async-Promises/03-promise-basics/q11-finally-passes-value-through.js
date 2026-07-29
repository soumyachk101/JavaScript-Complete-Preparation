/* =============================================================
   13-Async-Promises / 03-promise-basics / Q11
   ============================================================= */

// ---- QUESTION ----
// Does a value returned from .finally replace the value flowing down the chain?

// ---- EXPLANATION ----
// No. .finally is transparent: it passes the original fulfilment value or the
// original rejection reason straight through, ignoring whatever it returns.
// The only way .finally can change the outcome is by THROWING - then the chain
// rejects with that new error.
// The trap is writing `return somethingElse` inside .finally and expecting the
// next .then to see it; the next .then still sees the original value.

// ---- CODE ----
Promise.resolve("original value")
  .finally(function () {
    return "value returned from finally";
  })
  .then(function (receivedValue) {
    console.log("value after finally  :", receivedValue);
  });

Promise.reject(new Error("original error"))
  .finally(function () {
    return "ignored return";
  })
  .catch(function (failureReason) {
    console.log("reason after finally :", failureReason.message);
  });

Promise.resolve("value that gets lost")
  .finally(function () {
    throw new Error("thrown inside finally");
  })
  .catch(function (failureReason) {
    console.log("finally can throw    :", failureReason.message);
  });

// ---- OUTPUT ----
// finally can throw    : thrown inside finally
// value after finally  : original value
// reason after finally : original error

// ---- ANSWER ----
// .finally ignores its return value and passes the original value or reason along;
// only throwing inside .finally changes the outcome of the chain.
