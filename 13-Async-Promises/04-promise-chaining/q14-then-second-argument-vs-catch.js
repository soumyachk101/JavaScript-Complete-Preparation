/* =============================================================
   13-Async-Promises / 04-promise-chaining / Q14
   ============================================================= */

// ---- QUESTION ----
// How is .then(onFulfilled, onRejected) different from .then(onFulfilled)
// followed by .catch(onRejected)?

// ---- EXPLANATION ----
// The second argument of .then only handles rejections coming from above; it
// cannot see an error thrown by its own success callback.
// A separate .catch sits one link lower, so it catches failures from earlier
// links and from the success callback right above it.
// The trap is using the two-argument form for general error handling and then
// wondering why a throw inside the success callback escapes it.

// ---- CODE ----
function runTwoArgumentForm() {
  return Promise.resolve("good input")
    .then(
      () => {
        console.log("[two-argument] success callback throws");
        throw new Error("thrown inside the success callback");
      },
      (caughtError) => {
        console.log("[two-argument] onRejected ran:", caughtError.message);
      }
    )
    .catch((caughtError) => {
      console.log("[two-argument] a later catch had to handle:", caughtError.message);
    });
}

function runSeparateCatchForm() {
  return Promise.resolve("good input")
    .then(() => {
      console.log("[separate catch] success callback throws");
      throw new Error("thrown inside the success callback");
    })
    .catch((caughtError) => {
      console.log("[separate catch] catch handled:", caughtError.message);
    });
}

function runRejectionFromAbove() {
  return Promise.reject(new Error("failure from above")).then(
    () => {
      console.log("[from above] success callback runs");
    },
    (caughtError) => {
      console.log("[from above] onRejected ran:", caughtError.message);
    }
  );
}

(async function main() {
  await runTwoArgumentForm();
  console.log("----");
  await runSeparateCatchForm();
  console.log("----");
  await runRejectionFromAbove();
})().catch((caughtError) => console.log("unexpected error:", caughtError.message));

// ---- OUTPUT ----
// [two-argument] success callback throws
// [two-argument] a later catch had to handle: thrown inside the success callback
// ----
// [separate catch] success callback throws
// [separate catch] catch handled: thrown inside the success callback
// ----
// [from above] onRejected ran: failure from above

// ---- ANSWER ----
// The onRejected argument of .then only catches earlier rejections, while a
// separate .catch also catches errors thrown by the success callback above.
