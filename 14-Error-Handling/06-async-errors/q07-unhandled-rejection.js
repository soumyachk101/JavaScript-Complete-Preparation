/* =============================================================
   14-Error-Handling / 06-async-errors / Q07
   ============================================================= */

// ---- QUESTION ----
// What is an unhandled promise rejection, and how can you observe one safely?

// ---- EXPLANATION ----
// A rejected promise with no rejection handler attached is an unhandled
// rejection. Node notices it once the microtask queue has drained and, by
// default, prints a warning and kills the process.
// Registering process.on("unhandledRejection", ...) takes over that decision:
// the handler logs the reason and the process is allowed to exit normally.
// Note the ordering below: normal .catch handlers run before the report.

// ---- CODE ----
process.on("unhandledRejection", (reason) => {
  console.log("unhandledRejection handler saw:", reason.message);
  console.log("the process is allowed to exit with code 0");
});

function saveDraft(draftName) {
  return Promise.reject(new Error("no disk space for " + draftName));
}

console.log("creating a rejected promise with no handler attached");
saveDraft("notes.txt");

saveDraft("todo.txt").catch((error) =>
  console.log("this one is handled straight away:", error.message)
);

console.log("synchronous code keeps running to the end of the script");

// ---- OUTPUT ----
// @@FILL@@

// ---- ANSWER ----
// A rejection with no handler is reported after the microtask queue drains, and
// an explicit unhandledRejection listener lets you log it instead of crashing.
