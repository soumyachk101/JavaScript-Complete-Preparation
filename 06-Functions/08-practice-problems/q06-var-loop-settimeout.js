/* =============================================================
   06-Functions / 08-practice-problems / Q06
   ============================================================= */

// ---- QUESTION ----
// A loop declared with `var` schedules three setTimeout callbacks, and a second
// loop wraps each callback in an IIFE. What does each loop print, and why?

// ---- EXPLANATION ----
// `var` is function-scoped, so there's only one `loopIndex` variable for the whole loop.
// The setTimeout callbacks run later, after the loop has ended -> all callbacks see the final value 4.
// In the IIFE version, the value is copied as an argument on each iteration, creating a new scope, so 1, 2, 3 come out correctly.
// Common bug: thinking "0 ms means immediately" -- no, sync code finishes first.

// ---- CODE ----
for (var loopIndex = 1; loopIndex <= 3; loopIndex++) {
  setTimeout(function () {
    console.log("var loopIndex ->", loopIndex);
  }, 0);
}

for (var iifeIndex = 1; iifeIndex <= 3; iifeIndex++) {
  (function (capturedIndex) {
    setTimeout(function () {
      console.log("iife capturedIndex ->", capturedIndex);
    }, 0);
  })(iifeIndex);
}

console.log("sync line runs first");

// ---- OUTPUT ----
// sync line runs first
// var loopIndex -> 4
// var loopIndex -> 4
// var loopIndex -> 4
// iife capturedIndex -> 1
// iife capturedIndex -> 2
// iife capturedIndex -> 3

// ---- ANSWER ----
// var has one shared binding, so all callbacks get the final value 4.
// An IIFE copies the value on each iteration, creating a separate scope.
