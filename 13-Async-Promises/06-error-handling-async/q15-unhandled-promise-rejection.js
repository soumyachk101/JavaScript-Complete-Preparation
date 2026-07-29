/* =============================================================
   13-Async-Promises / 06-error-handling-async / Q15
   ============================================================= */

// ---- QUESTION ----
// What is an unhandled promise rejection and when does Node report it?

// ---- EXPLANATION ----
// A promise that rejects with no .catch() and no awaiting try/catch is
// unhandled. Node notices this once the current microtask queue has drained.
// Modern Node treats it like an uncaught exception and exits with a non zero
// code, which is why it must never be left in production code.
// Here process.on("unhandledRejection") observes it and keeps the exit code 0;
// the real fix is always to attach a handler to the promise.

// ---- CODE ----
process.on("unhandledRejection", (reason) => {
  console.log("unhandledRejection reported:", reason.message);
});

function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function saveDraft(draftName) {
  return delay(10).then(() => {
    throw new Error("disk full while saving " + draftName);
  });
}

saveDraft("notes.txt");
console.log("rejection created with no handler attached:", true);

setTimeout(() => {
  saveDraft("notes.txt").catch((error) => {
    console.log("handled version caught:", error.message);
    console.log("attaching .catch() is the real fix:", true);
  });
}, 40);

// ---- OUTPUT ----

// ---- ANSWER ----
// A rejected promise with no handler becomes an unhandled rejection that Node
// reports and treats as fatal; always attach .catch() or await inside try.
