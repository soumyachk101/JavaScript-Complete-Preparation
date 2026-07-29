/* =============================================================
   13-Async-Promises / 03-promise-basics / Q07
   ============================================================= */

// ---- QUESTION ----
// What are the two callbacks that .then accepts, and when does each one run?

// ---- EXPLANATION ----
// .then(onFulfilled, onRejected) takes a success handler and an optional failure
// handler. Exactly one of them runs for a given promise, never both.
// If you pass only the first callback, rejections skip past this .then untouched.
// The trap is that the second callback cannot catch an error thrown by the FIRST
// callback in the same .then call - that error goes further down the chain.

// ---- CODE ----
function fetchProfile(shouldSucceed) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      if (shouldSucceed) {
        resolve("profile for user 7");
      } else {
        reject(new Error("profile server is down"));
      }
    }, 10);
  });
}

fetchProfile(true).then(
  function (profileText) {
    console.log("success handler :", profileText);
  },
  function (failureReason) {
    console.log("failure handler :", failureReason.message);
  }
);

fetchProfile(false).then(
  function (profileText) {
    console.log("success handler :", profileText);
  },
  function (failureReason) {
    console.log("failure handler :", failureReason.message);
  }
);

// ---- OUTPUT ----
// success handler : profile for user 7
// failure handler : profile server is down

// ---- ANSWER ----
// .then takes onFulfilled and onRejected; the first runs when the promise
// fulfils, the second when it rejects, and only ever one of the two.
