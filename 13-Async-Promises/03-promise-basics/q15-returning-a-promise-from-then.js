/* =============================================================
   13-Async-Promises / 03-promise-basics / Q15
   ============================================================= */

// ---- QUESTION ----
// What happens when a .then callback returns another promise instead of a plain value?

// ---- EXPLANATION ----
// The chain waits for that inner promise to settle and then unwraps it, so the next
// .then receives the inner promise's VALUE, not a nested promise.
// This flattening is what lets you run asynchronous steps one after another without
// nesting callbacks.
// The trap is forgetting the `return`: the inner promise then runs detached, the
// chain does not wait for it, and the ordering of your logs breaks.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise(function (resolve) {
    setTimeout(resolve, milliseconds);
  });
}

function fetchUserName(userId) {
  return delay(10).then(function () {
    return "user-" + userId;
  });
}

function fetchUserRole(userName) {
  return delay(10).then(function () {
    return userName + " is an editor";
  });
}

fetchUserName(7)
  .then(function (userName) {
    console.log("got user name  :", userName);
    return fetchUserRole(userName);
  })
  .then(function (roleText) {
    console.log("got role text  :", roleText);
    console.log("value is unwrapped, not a promise:", typeof roleText);
  });

// ---- OUTPUT ----
// got user name  : user-7
// got role text  : user-7 is an editor
// value is unwrapped, not a promise: string

// ---- ANSWER ----
// Returning a promise from .then makes the chain wait for it and pass its unwrapped
// value to the next .then, which is how async steps are sequenced.
