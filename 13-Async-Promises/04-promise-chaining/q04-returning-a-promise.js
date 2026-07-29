/* =============================================================
   13-Async-Promises / 04-promise-chaining / Q04
   ============================================================= */

// ---- QUESTION ----
// What happens when a .then callback returns a promise instead of a value?

// ---- EXPLANATION ----
// The chain adopts that promise: the next .then waits until the returned
// promise settles and then receives its resolved value, not the promise.
// This is exactly how you sequence asynchronous steps - each step returns a
// promise and the chain pauses for it before moving on.
// The trap is thinking the next handler will get a promise object; it never
// does, because the chain unwraps it for you.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function loadUserName(userId) {
  return delay(10).then(() => "user-" + userId);
}

Promise.resolve(7)
  .then((userId) => {
    console.log("step 1: asking for the name of user", userId);
    return loadUserName(userId);
  })
  .then((loadedName) => {
    console.log("step 2 received:", loadedName);
    console.log("step 2 received a promise object:", loadedName instanceof Promise);
    return delay(10).then(() => loadedName.toUpperCase());
  })
  .then((upperCasedName) => {
    console.log("step 3 received:", upperCasedName);
    console.log("every step waited for the previous promise");
  })
  .catch((caughtError) => {
    console.log("unexpected error:", caughtError.message);
  });

// ---- OUTPUT ----
// step 1: asking for the name of user 7
// step 2 received: user-7
// step 2 received a promise object: false
// step 3 received: USER-7
// every step waited for the previous promise

// ---- ANSWER ----
// The chain waits for the returned promise and passes its resolved value on,
// which is how asynchronous steps are run one after another.
