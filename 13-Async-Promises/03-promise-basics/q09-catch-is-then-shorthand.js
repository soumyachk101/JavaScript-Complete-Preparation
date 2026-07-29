/* =============================================================
   13-Async-Promises / 03-promise-basics / Q09
   ============================================================= */

// ---- QUESTION ----
// Is .catch(handler) really just shorthand for .then(undefined, handler)?

// ---- EXPLANATION ----
// Yes - .catch(handler) is defined as .then(undefined, handler), so the two behave
// identically for a promise that rejects.
// The difference shows up in a chain: .then(success, failure) attaches both to the
// SAME promise, so failure cannot see an error thrown by success.
// A separate .catch placed after .then is attached to the next promise in the
// chain, so it CAN see that error. That is the trap most people hit.

// ---- CODE ----
function makeFailingPromise() {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      reject(new Error("disk offline"));
    }, 10);
  });
}

makeFailingPromise().then(undefined, function (failureReason) {
  console.log("then(undefined, fn) :", failureReason.message);
});

makeFailingPromise().catch(function (failureReason) {
  console.log("catch(fn)           :", failureReason.message);
});

Promise.resolve("ok")
  .then(
    function () {
      throw new Error("thrown inside success handler");
    },
    function () {
      console.log("same-then failure handler never sees it");
    }
  )
  .catch(function (failureReason) {
    console.log("later catch sees it :", failureReason.message);
  });

// ---- OUTPUT ----
// later catch sees it : thrown inside success handler
// then(undefined, fn) : disk offline
// catch(fn)           : disk offline

// ---- ANSWER ----
// .catch(fn) is exactly .then(undefined, fn), but a separate .catch later in the
// chain also catches errors thrown by the preceding success handler.
