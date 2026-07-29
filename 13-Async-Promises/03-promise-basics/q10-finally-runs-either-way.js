/* =============================================================
   13-Async-Promises / 03-promise-basics / Q10
   ============================================================= */

// ---- QUESTION ----
// What does .finally do, and does it run for both fulfilled and rejected promises?

// ---- EXPLANATION ----
// .finally(handler) runs once the promise settles, no matter whether it fulfilled
// or rejected. It is the place for cleanup such as hiding a spinner or closing a
// file handle.
// Its callback receives NO argument, because it is not supposed to care about the
// outcome.
// The trap is expecting .finally to receive the value or the error - it gets
// undefined, so read the result in .then or .catch instead.

// ---- CODE ----
function loadReport(shouldSucceed) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      if (shouldSucceed) {
        resolve("report ready");
      } else {
        reject(new Error("report failed"));
      }
    }, 10);
  });
}

loadReport(true)
  .then(function (reportText) {
    console.log("success path :", reportText);
  })
  .finally(function () {
    console.log("cleanup after success, argument count:", arguments.length);
  });

loadReport(false)
  .catch(function (failureReason) {
    console.log("failure path :", failureReason.message);
  })
  .finally(function () {
    console.log("cleanup after failure, argument count:", arguments.length);
  });

// ---- OUTPUT ----
// success path : report ready
// cleanup after success, argument count: 0
// failure path : report failed
// cleanup after failure, argument count: 0

// ---- ANSWER ----
// .finally runs after the promise settles either way and receives no argument, so
// it is meant purely for cleanup work.
