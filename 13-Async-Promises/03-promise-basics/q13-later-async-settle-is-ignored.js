/* =============================================================
   13-Async-Promises / 03-promise-basics / Q13
   ============================================================= */

// ---- QUESTION ----
// If an executor calls resolve now and reject a moment later from a timer, which one wins?

// ---- EXPLANATION ----
// The first settle wins, even when the second one comes much later from a timer or
// a callback. The promise is already locked, so the late reject is dropped.
// This is what makes a timeout race safe: whichever side settles first decides the
// result and the loser cannot overwrite it.
// The trap is assuming a later reject will "cancel" a fulfilled promise - promises
// have no cancellation built in.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise(function (resolve) {
    setTimeout(resolve, milliseconds);
  });
}

const raceLikePromise = new Promise(function (resolve, reject) {
  setTimeout(function () {
    resolve("fast path finished first");
  }, 10);
  setTimeout(function () {
    reject(new Error("slow path tried to reject"));
    console.log("late reject was called but ignored");
  }, 30);
});

raceLikePromise
  .then(function (winningValue) {
    console.log("winner            :", winningValue);
  })
  .catch(function (failureReason) {
    console.log("catch never runs  :", failureReason.message);
  });

delay(60).then(function () {
  console.log("still fulfilled after the late reject");
});

// ---- OUTPUT ----
// winner            : fast path finished first
// late reject was called but ignored
// still fulfilled after the late reject

// ---- ANSWER ----
// The first settle wins permanently; a reject that arrives later is ignored and
// the promise stays fulfilled.
