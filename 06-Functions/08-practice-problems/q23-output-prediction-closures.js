/* =============================================================
   06-Functions / 08-practice-problems / Q23
   ============================================================= */

// ---- QUESTION ----
// Predict the output: what do these closure puzzles print, and why do the counters not share state?

// ---- EXPLANATION ----
// A closure captures the variable itself, not a snapshot of its value at creation time.
// Each call to a factory function creates a brand new scope, so each returned closure gets its own copy.
// With `var` in a loop there is only one function-scoped variable, so every closure sees the final value.
// WHY: this single difference explains almost all "why is it always the last number" loop bugs.
// Common trap: thinking the closure copies the value - it keeps a live link to the variable.

// ---- CODE ----
function makeCounter() {
  let clickCount = 0;
  return function () {
    clickCount++;
    return clickCount;
  };
}

const firstCounter = makeCounter();
const secondCounter = makeCounter();
console.log("firstCounter ->", firstCounter(), firstCounter(), firstCounter());
console.log("secondCounter starts fresh ->", secondCounter());

const varClosures = [];
for (var varIndex = 0; varIndex < 3; varIndex++) {
  varClosures.push(function () {
    return varIndex;
  });
}
console.log("var loop closures ->", varClosures.map((readIndex) => readIndex()));

const letClosures = [];
for (let letIndex = 0; letIndex < 3; letIndex++) {
  letClosures.push(function () {
    return letIndex;
  });
}
console.log("let loop closures ->", letClosures.map((readIndex) => readIndex()));

let sharedValue = 10;
const readSharedValue = () => sharedValue;
sharedValue = 20;
console.log("closure sees the current value, not the old one ->", readSharedValue());

// ---- OUTPUT ----
// firstCounter -> 1 2 3
// secondCounter starts fresh -> 1
// var loop closures -> [ 3, 3, 3 ]
// let loop closures -> [ 0, 1, 2 ]
// closure sees the current value, not the old one -> 20

// ---- ANSWER ----
// A closure holds a live reference to its variable, so `var` in a loop leaks one shared binding.
// `let` creates a fresh binding per iteration, and each factory call creates an independent private scope.
