/* =============================================================
   13-Async-Promises / 03-promise-basics / Q19
   ============================================================= */

// ---- QUESTION ----
// What does Promise.reject(reason) do, and how does it differ from throwing?

// ---- EXPLANATION ----
// Promise.reject(reason) returns a promise that is already rejected with that
// reason - the mirror image of Promise.resolve.
// Inside a .then callback, `throw error` and `return Promise.reject(error)` end up
// with the same result, so most people prefer throw for readability.
// The trap is that Promise.reject does NOT unwrap: passing it a promise gives you a
// rejection whose reason is a promise object, which is almost never what you want.

// ---- CODE ----
function validateAge(ageValue) {
  if (typeof ageValue !== "number") {
    return Promise.reject(new Error("age must be a number"));
  }
  return Promise.resolve(ageValue);
}

validateAge(30).then(function (validAge) {
  console.log("valid age      :", validAge);
});

validateAge("thirty").catch(function (failureReason) {
  console.log("invalid age    :", failureReason.message);
});

Promise.reject(new Error("rejected up front"))
  .catch(function (failureReason) {
    console.log("direct reject  :", failureReason.message);
    return "recovered";
  })
  .then(function (recoveredValue) {
    console.log("after recovery :", recoveredValue);
  });

Promise.reject(Promise.resolve("inner promise")).catch(function (failureReason) {
  console.log("reason is not unwrapped:", failureReason instanceof Promise);
});

// ---- OUTPUT ----
// valid age      : 30
// invalid age    : age must be a number
// direct reject  : rejected up front
// reason is not unwrapped: true
// after recovery : recovered

// ---- ANSWER ----
// Promise.reject(reason) returns an already-rejected promise; unlike resolve it
// never unwraps its argument, and inside .then a plain throw does the same job.
