/* =============================================================
   13-Async-Promises / 04-promise-chaining / Q15
   ============================================================= */

// ---- QUESTION ----
// If a promise returned from inside a .then rejects, which .catch sees the
// error?

// ---- EXPLANATION ----
// The chain adopts the returned promise, so its rejection becomes the
// chain's rejection and travels down to the chain's own .catch.
// This means an inner helper function does not need its own error handling;
// failures surface where the helper was called from.
// The trap is forgetting the return: an unreturned failing promise rejects on
// its own and never reaches the chain's .catch.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function loadRecord(recordId) {
  return delay(10).then(() => {
    if (recordId < 0) {
      throw new Error("record id " + recordId + " is invalid");
    }
    return { recordId: recordId, name: "record-" + recordId };
  });
}

function runWithId(recordId) {
  return Promise.resolve()
    .then(() => loadRecord(recordId))
    .then((loadedRecord) => {
      console.log("loaded:", JSON.stringify(loadedRecord));
    })
    .catch((caughtError) => {
      console.log("outer catch received:", caughtError.message);
    });
}

(async function main() {
  await runWithId(7);
  console.log("----");
  await runWithId(-1);
})().catch((caughtError) => console.log("unexpected error:", caughtError.message));

// ---- OUTPUT ----
// loaded: {"recordId":7,"name":"record-7"}
// ----
// outer catch received: record id -1 is invalid

// ---- ANSWER ----
// A rejection from a returned inner promise becomes the chain's rejection,
// so the chain's own .catch handles it.
