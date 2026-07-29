/* =============================================================
   13-Async-Promises / 02-callbacks / Q02
   ============================================================= */

// ---- QUESTION ----
// What is the difference between passing `myFunction` and passing
// `myFunction()` as a callback?

// ---- EXPLANATION ----
// `myFunction` is the function value itself - nothing runs yet.
// `myFunction()` runs the function immediately and passes its RETURN VALUE.
// If the function returns undefined, the receiver gets undefined, and calling
// it later throws "callback is not a function".
// The trap: the parentheses are an invocation, not a decoration.

// ---- CODE ----
function reportProgress() {
  console.log("reportProgress body executed");
  return "return value of reportProgress";
}

function runLater(callbackCandidate) {
  console.log("received type ->", typeof callbackCandidate);
  if (typeof callbackCandidate === "function") {
    console.log("calling it ->", callbackCandidate());
  } else {
    console.log("cannot call it, value is ->", String(callbackCandidate));
  }
}

console.log("--- correct: pass the function value ---");
runLater(reportProgress);

console.log("--- wrong: call it and pass the result ---");
runLater(reportProgress());

console.log("--- what an accidental call throws ---");
try {
  const brokenCallback = reportProgress();
  brokenCallback();
} catch (invocationError) {
  console.log("caught ->", invocationError.constructor.name);
}

// ---- OUTPUT ----
// --- correct: pass the function value ---
// received type -> function
// reportProgress body executed
// calling it -> return value of reportProgress
// --- wrong: call it and pass the result ---
// reportProgress body executed
// received type -> string
// cannot call it, value is -> return value of reportProgress
// --- what an accidental call throws ---
// reportProgress body executed
// caught -> TypeError

// ---- ANSWER ----
// Pass `myFunction` to hand over the function; `myFunction()` runs it now and
// hands over whatever it returned.
