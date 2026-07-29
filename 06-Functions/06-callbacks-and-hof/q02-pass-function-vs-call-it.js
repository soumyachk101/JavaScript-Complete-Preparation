/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q02
   ============================================================= */

// ---- QUESTION ----
// What is the difference between passing a function reference and calling the function, and why do the extra parentheses break a callback?

// ---- EXPLANATION ----
// functionName is a reference - it's like handing over a manuscript, it hasn't run yet.
// functionName() is a call - it runs immediately and gives its return value.
// In a callback, we want a reference, because the outer function decides when to run it.
// Common bug: writing setTimeout(sayHello(), 100) runs sayHello immediately and
// setTimeout gets undefined, so nothing happens after 100ms.
// Remember: parentheses () = "run it now", no parentheses = "keep this, run it later".

// ---- CODE ----
function sayHello() {
  return "hello from sayHello";
}

const functionReference = sayHello;
const functionResult = sayHello();

console.log("typeof functionReference:", typeof functionReference);
console.log("typeof functionResult:", typeof functionResult);
console.log("calling the stored reference gives:", functionReference());

function runTwice(taskCallback) {
  if (typeof taskCallback !== "function") {
    return "runTwice needs a function, but got: " + typeof taskCallback;
  }
  return taskCallback() + " | " + taskCallback();
}

console.log("correct - passing reference:", runTwice(sayHello));
console.log("wrong - passing result:", runTwice(sayHello()));

try {
  // the classic missing-parens bug, but in reverse: calling a string
  const brokenCallback = sayHello();
  brokenCallback();
} catch (caughtError) {
  console.log("caught error:", caughtError.message);
}

// ---- OUTPUT ----
// typeof functionReference: function
// typeof functionResult: string
// calling the stored reference gives: hello from sayHello
// correct - passing reference: hello from sayHello | hello from sayHello
// wrong - passing result: runTwice needs a function, but got: string
// caught error: brokenCallback is not a function

// ---- ANSWER ----
// sayHello = a reference (to run later), sayHello() = run it now and get the value.
// In a callback, always pass the reference.
