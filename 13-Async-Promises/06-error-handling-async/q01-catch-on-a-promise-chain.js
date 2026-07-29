/* =============================================================
   13-Async-Promises / 06-error-handling-async / Q01
   ============================================================= */

// ---- QUESTION ----
// How does .catch() handle a rejection inside a .then() chain?

// ---- EXPLANATION ----
// A rejection skips every .then() handler that follows it and jumps to the
// first .catch() in the chain, which receives the Error object.
// Once .catch() has handled the rejection the chain becomes fulfilled again,
// so .then() handlers placed after the .catch() keep running normally.
// The common trap is attaching .catch() too early: it only protects the steps
// written above it, never the ones added afterwards.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function loadUserRecord(userId) {
  return delay(10).then(() => {
    if (userId !== 1) {
      throw new Error("user " + userId + " not found");
    }
    return { userId: 1, userName: "Ada" };
  });
}

loadUserRecord(1)
  .then((record) => console.log("step 1 loaded:", record.userName))
  .catch((error) => console.log("step 1 caught:", error.message))
  .then(() => loadUserRecord(99))
  .then((record) => console.log("step 2 loaded:", record.userName))
  .catch((error) => console.log("step 2 caught:", error.message))
  .then(() => console.log("chain continued after catch:", true));

// ---- OUTPUT ----

// ---- ANSWER ----
// A rejection jumps to the nearest following .catch(); after that handler runs
// the chain is fulfilled again and later .then() steps still execute.
