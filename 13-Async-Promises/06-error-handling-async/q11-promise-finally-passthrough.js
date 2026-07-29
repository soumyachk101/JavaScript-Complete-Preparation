/* =============================================================
   13-Async-Promises / 06-error-handling-async / Q11
   ============================================================= */

// ---- QUESTION ----
// Does .finally() on a promise chain change the value or the rejection reason?

// ---- EXPLANATION ----
// No. .finally() receives no argument and its return value is ignored, so the
// original fulfillment value or rejection reason passes straight through.
// This makes it safe to insert anywhere in a chain for cleanup without
// disturbing the data flowing along it.
// The trap is expecting .finally() to handle the rejection: it does not, so a
// .catch() is still required somewhere after it.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function loadReport(shouldFail) {
  return delay(10).then(() => {
    if (shouldFail) {
      throw new Error("report generator crashed");
    }
    return "report body";
  });
}

loadReport(false)
  .finally(() => {
    console.log("finally ran on the success path");
    return "this return value is ignored";
  })
  .then((valueAfterFinally) => console.log("value passed through:", valueAfterFinally))
  .then(() => loadReport(true))
  .finally(() => console.log("finally ran on the failure path too"))
  .catch((error) => console.log("catch still needed for:", error.message))
  .finally(() => console.log("finally takes no arguments:", true));

// ---- OUTPUT ----

// ---- ANSWER ----
// .finally() only runs a side effect: the value or rejection continues
// unchanged, so a .catch() is still needed to handle the failure.
