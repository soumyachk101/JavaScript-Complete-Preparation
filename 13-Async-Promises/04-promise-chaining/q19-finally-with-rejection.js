/* =============================================================
   13-Async-Promises / 04-promise-chaining / Q19
   ============================================================= */

// ---- QUESTION ----
// How does .finally behave when the chain is rejected, and can it change the
// rejection?

// ---- EXPLANATION ----
// .finally runs on the error track too, then passes the same rejection reason
// on, so a .catch further down still receives the original error.
// It never converts a rejection into a success, which is why cleanup code
// belongs there rather than in a .then.
// The one exception is the trap: if .finally itself throws, that new error
// replaces the original one and the real cause is lost.

// ---- CODE ----
function runRejectionPassThrough() {
  return Promise.reject(new Error("upload failed"))
    .finally(() => {
      console.log("[pass-through] finally ran on the error track");
      return "ignored value";
    })
    .then(() => {
      console.log("[pass-through] this step is skipped");
    })
    .catch((caughtError) => {
      console.log("[pass-through] catch still sees:", caughtError.message);
    });
}

function runThrowingFinally() {
  return Promise.reject(new Error("upload failed"))
    .finally(() => {
      console.log("[throwing] finally throws its own error");
      throw new Error("cleanup itself failed");
    })
    .catch((caughtError) => {
      console.log("[throwing] catch now sees:", caughtError.message);
      console.log("[throwing] original reason was lost:", caughtError.message !== "upload failed");
    });
}

(async function main() {
  await runRejectionPassThrough();
  console.log("----");
  await runThrowingFinally();
})().catch((caughtError) => console.log("unexpected error:", caughtError.message));

// ---- OUTPUT ----
// [pass-through] finally ran on the error track
// [pass-through] catch still sees: upload failed
// ----
// [throwing] finally throws its own error
// [throwing] catch now sees: cleanup itself failed
// [throwing] original reason was lost: true

// ---- ANSWER ----
// .finally runs on rejection and forwards the same reason unchanged, unless
// it throws, in which case its own error replaces the original one.
