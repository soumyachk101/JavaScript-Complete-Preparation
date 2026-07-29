/* =============================================================
   13-Async-Promises / 02-callbacks / Q11
   ============================================================= */

// ---- QUESTION ----
// Why does a try/catch around setTimeout fail to catch an error thrown inside
// the callback?

// ---- EXPLANATION ----
// try/catch is tied to the call stack, not to time. By the moment the callback
// runs, the try block has already completed and its stack frame is gone, so
// the throw propagates on a fresh stack straight to the process.
// The only place that can catch it is inside the callback itself.
// The trap: this is exactly why error-first callbacks exist - async failures
// have to be reported as data, not thrown.

// ---- CODE ----
let outerCatchDidRun = false;

try {
  setTimeout(function throwingCallback() {
    try {
      throw new Error("failure inside the async callback");
    } catch (innerError) {
      console.log("inner catch caught ->", innerError.message);
    }
    console.log("outer catch ran?   ->", outerCatchDidRun);
    console.log("lesson             -> try/catch cannot cross the event loop");
  }, 10);
  console.log("try block finished before the callback ran");
} catch (outerError) {
  outerCatchDidRun = true;
  console.log("outer catch caught ->", outerError.message);
}

console.log("outer catch ran right after try ->", outerCatchDidRun);

// A synchronous throw, by contrast, is caught normally.
try {
  throw new Error("synchronous failure");
} catch (synchronousError) {
  console.log("synchronous catch  ->", synchronousError.message);
}

// ---- OUTPUT ----
// try block finished before the callback ran
// outer catch ran right after try -> false
// synchronous catch  -> synchronous failure
// inner catch caught -> failure inside the async callback
// outer catch ran?   -> false
// lesson             -> try/catch cannot cross the event loop

// ---- ANSWER ----
// The try block has already exited when the callback runs, so only a try/catch
// inside the callback can handle an async throw.
