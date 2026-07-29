/* =============================================================
   14-Error-Handling / 01-error-basics / Q03
   ============================================================= */

// ---- QUESTION ----
// What happens when an error is thrown and nobody catches it?

// ---- EXPLANATION ----
// An uncaught error unwinds every function on the stack, and if it reaches the
// top Node prints the trace and exits with a non-zero status. Anything queued
// after the failure never runs. Here we install an uncaughtException listener
// so we can observe that moment and still finish cleanly. In real programs you
// should let genuinely unexpected errors crash rather than hide them here.

// ---- CODE ----
process.on("uncaughtException", (escapedError) => {
  console.log("the error escaped every caller");
  console.log("name   :", escapedError.name);
  console.log("message:", escapedError.message);
  console.log("without this listener Node would print a trace and exit non-zero");
});

function loadConfiguration() {
  throw new Error("configuration file is missing");
}

function startApplication() {
  loadConfiguration();
  console.log("this line is never reached");
}

setTimeout(startApplication, 0);
console.log("scheduled a call that will throw with nobody to catch it");

// ---- OUTPUT ----
// scheduled a call that will throw with nobody to catch it
// the error escaped every caller
// name   : Error
// message: configuration file is missing
// without this listener Node would print a trace and exit non-zero

// ---- ANSWER ----
// An uncaught error unwinds the whole stack and normally crashes the process
// with a non-zero exit status, skipping every line after the throw.
