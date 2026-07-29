/* =============================================================
   13-Async-Promises / 02-callbacks / Q19
   ============================================================= */

// ---- QUESTION ----
// If you are stuck with `var`, how do you make each setTimeout callback capture
// its own loop value?

// ---- EXPLANATION ----
// Create a new scope per iteration so the value is copied instead of shared.
// The classic fix is an IIFE that takes the counter as a parameter; a factory
// function returning the callback does the same thing more readably.
// setTimeout's extra arguments and Function.prototype.bind also freeze the
// value at registration time.
// The trap: all four fixes work by copying the value, not by delaying the read.

// ---- CODE ----
console.log("--- fix 1: IIFE per iteration ---");
for (var iifeCounter = 0; iifeCounter < 3; iifeCounter++) {
  (function captureCounter(capturedCounter) {
    setTimeout(function printCaptured() {
      console.log("iife    | value ->", capturedCounter);
    }, 10 + capturedCounter);
  })(iifeCounter);
}

console.log("--- fix 2: a factory that returns the callback ---");
function makePrinter(capturedCounter) {
  return function printFromFactory() {
    console.log("factory | value ->", capturedCounter);
  };
}
for (var factoryCounter = 0; factoryCounter < 3; factoryCounter++) {
  setTimeout(makePrinter(factoryCounter), 30 + factoryCounter);
}

console.log("--- fix 3: setTimeout extra arguments ---");
for (var argumentCounter = 0; argumentCounter < 3; argumentCounter++) {
  setTimeout(function printFromArgument(passedCounter) {
    console.log("args    | value ->", passedCounter);
  }, 50 + argumentCounter, argumentCounter);
}

console.log("--- fix 4: bind freezes the argument ---");
function printFromBind(boundCounter) {
  console.log("bind    | value ->", boundCounter);
}
for (var bindCounter = 0; bindCounter < 3; bindCounter++) {
  setTimeout(printFromBind.bind(null, bindCounter), 70 + bindCounter);
}

// ---- OUTPUT ----
// --- fix 1: IIFE per iteration ---
// --- fix 2: a factory that returns the callback ---
// --- fix 3: setTimeout extra arguments ---
// --- fix 4: bind freezes the argument ---
// iife    | value -> 0
// iife    | value -> 1
// iife    | value -> 2
// factory | value -> 0
// factory | value -> 1
// factory | value -> 2
// args    | value -> 0
// args    | value -> 1
// args    | value -> 2
// bind    | value -> 0
// bind    | value -> 1
// bind    | value -> 2

// ---- ANSWER ----
// Give each iteration its own scope or copy the value at registration time -
// via an IIFE, a factory function, setTimeout's extra arguments, or bind.
