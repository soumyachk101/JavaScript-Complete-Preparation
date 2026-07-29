/* =============================================================
   13-Async-Promises / 02-callbacks / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you defend a callback against being called twice, or never being
// called at all?

// ---- EXPLANATION ----
// Wrap your callback in a guard that remembers whether it already fired and
// ignores every later invocation - the "call only once" pattern.
// For the opposite failure, a library that never calls back, arm a timeout
// that invokes the same guarded callback with an error.
// The trap: remember to clear the timer once the real result arrives, or the
// process keeps a pending handle alive.

// ---- CODE ----
function delay(milliseconds, delayCallback) {
  return setTimeout(delayCallback, milliseconds);
}

function callOnce(originalCallback) {
  let alreadyCalled = false;
  return function guardedCallback(callbackError, callbackResult) {
    if (alreadyCalled) {
      console.log("guard | ignored a duplicate invocation");
      return;
    }
    alreadyCalled = true;
    originalCallback(callbackError, callbackResult);
  };
}

function withTimeout(originalCallback, timeoutMilliseconds) {
  const guardedCallback = callOnce(originalCallback);
  const timeoutHandle = delay(timeoutMilliseconds, function onTimeout() {
    guardedCallback(new Error("operation timed out"), undefined);
  });
  return function settle(callbackError, callbackResult) {
    clearTimeout(timeoutHandle);
    guardedCallback(callbackError, callbackResult);
  };
}

function libraryThatCallsBackTwice(resultCallback) {
  delay(5, function first() { resultCallback(null, "first result"); });
  delay(15, function second() { resultCallback(null, "second result"); });
}

function libraryThatNeverCallsBack(resultCallback) {
  void resultCallback;
}

let deliveredCount = 0;
libraryThatCallsBackTwice(callOnce(function handleResult(resultError, resultValue) {
  deliveredCount++;
  console.log("once      | delivered ->", resultValue, "| times:", deliveredCount);
}));

libraryThatNeverCallsBack(withTimeout(function handleSilence(resultError, resultValue) {
  console.log("timeout   | error ->", resultError.message);
  console.log("timeout   | result is undefined ->", resultValue === undefined);
}, 30));

delay(60, function summarise() {
  console.log("summary   | callback fired exactly once ->", deliveredCount === 1);
});

// ---- OUTPUT ----
// once      | delivered -> first result | times: 1
// guard | ignored a duplicate invocation
// timeout   | error -> operation timed out
// timeout   | result is undefined -> true
// summary   | callback fired exactly once -> true

// ---- ANSWER ----
// Wrap the callback in a once-guard so duplicates are ignored, and pair it with
// a cleared timeout so silence still produces an error exactly once.
