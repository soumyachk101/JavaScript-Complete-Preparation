/* =============================================================
   13-Async-Promises / 04-promise-chaining / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you recover from a failure inside a chain and keep the remaining
// steps running?

// ---- EXPLANATION ----
// A .catch handler behaves like a .then: whatever it returns becomes the
// value of the next link, so the chain goes back to the success track.
// It may even return a promise, which lets you retry the work or fall back to
// a different source before continuing.
// The trap is expecting the chain to stop after a .catch - it only stops if
// the catch itself throws or returns a rejected promise.

// ---- CODE ----
function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function fetchFromPrimarySource() {
  return delay(10).then(() => {
    throw new Error("primary source timed out");
  });
}

function fetchFromBackupSource() {
  return delay(10).then(() => "backup payload");
}

fetchFromPrimarySource()
  .catch((caughtError) => {
    console.log("primary failed:", caughtError.message);
    console.log("falling back to the backup source");
    return fetchFromBackupSource();
  })
  .then((receivedPayload) => {
    console.log("payload in hand:", receivedPayload);
    return receivedPayload.toUpperCase();
  })
  .then((upperCasedPayload) => {
    console.log("chain continued normally with:", upperCasedPayload);
  })
  .catch(() => {
    console.log("this final catch never runs");
  });

// ---- OUTPUT ----
// primary failed: primary source timed out
// falling back to the backup source
// payload in hand: backup payload
// chain continued normally with: BACKUP PAYLOAD

// ---- ANSWER ----
// The value returned by .catch becomes the next link's value, so returning a
// fallback (even a promise) puts the chain back on the success track.
