/* =============================================================
   14-Error-Handling / 05-custom-errors / Q04
   ============================================================= */

// ---- QUESTION ----
// What does Error.captureStackTrace(target, startFunction) do, and why is it
// worth calling when errors are built by a helper function?

// ---- EXPLANATION ----
// V8 records the stack at the moment an Error is constructed, so the frames of
// your own factory helper end up at the top of the trace - noise that points at
// the error plumbing instead of the real caller.
// Error.captureStackTrace(errorObject, startFunction) rewrites the stack and
// drops startFunction and everything above it, so the first frame is the code
// that actually failed.
// The trap: it is a V8 extension (Node, Chrome), not standard JavaScript, and
// it never changes name or message - only the frames below the first line.

// ---- CODE ----
class NoisyError extends Error {
  constructor(message) {
    super(message);
    this.name = "NoisyError";
  }
}

class TidyError extends Error {
  constructor(message) {
    super(message);
    this.name = "TidyError";
  }
}

function buildNoisyError(message) {
  return new NoisyError(message);
}

function buildTidyError(message) {
  const builtError = new TidyError(message);
  Error.captureStackTrace(builtError, buildTidyError);
  return builtError;
}

const noisyError = buildNoisyError("payment declined");
const tidyError = buildTidyError("payment declined");

console.log("captureStackTrace available?", typeof Error.captureStackTrace === "function");
console.log("noisy first line :", noisyError.stack.split("\n")[0]);
console.log("tidy first line  :", tidyError.stack.split("\n")[0]);
console.log("noisy top frame mentions the factory?", noisyError.stack.split("\n")[1].includes("buildNoisyError"));
console.log("tidy top frame mentions the factory? ", tidyError.stack.split("\n")[1].includes("buildTidyError"));
console.log("message untouched:", tidyError.message);

// ---- OUTPUT ----
// captureStackTrace available? true
// noisy first line : NoisyError: payment declined
// tidy first line  : TidyError: payment declined
// noisy top frame mentions the factory? true
// tidy top frame mentions the factory?  false
// message untouched: payment declined

// ---- ANSWER ----
// Error.captureStackTrace(error, fn) rebuilds the stack starting below fn, so a
// factory helper's own frames disappear and the trace points at the real caller.
