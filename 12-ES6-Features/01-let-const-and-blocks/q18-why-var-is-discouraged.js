/* =============================================================
   12-ES6-Features / 01-let-const-and-blocks / Q18
   ============================================================= */

// ---- QUESTION ----
// Pulling everything together, why is var discouraged in modern JavaScript and
// what is the rule of thumb that replaces it?

// ---- EXPLANATION ----
// var fails in four repeatable ways: it ignores blocks, it allows silent
// redeclaration, it reads as undefined before its own line, and it gives every
// closure in a loop the same shared binding.
// Each of those was a real ES5 bug source, and let and const remove all four
// without any new syntax to learn.
// const additionally documents intent: a reader knows the name will never point
// somewhere else.
// The rule of thumb is const by default, let when the binding genuinely has to
// change, and var essentially never in new code.
// The one thing let and const do not give you is immutable data - that still
// needs Object.freeze or simply not mutating.

// ---- CODE ----
function blockLeak() {
  if (true) {
    var leaked = "escaped the if block";
  }
  return leaked;
}
console.log("1. ignores blocks:      ", blockLeak());

function silentRedeclare() {
  var total = "first";
  var total = "second";
  return total;
}
console.log("2. silent redeclaration:", silentRedeclare());

function readsAsUndefined() {
  const before = typeof pending;
  var pending = "assigned later";
  return before + " -> " + typeof pending;
}
console.log("3. undefined before use:", readsAsUndefined());

const sharedBinding = [];
for (var loopIndex = 0; loopIndex < 3; loopIndex++) {
  sharedBinding.push(function () {
    return loopIndex;
  });
}
console.log("4. one shared binding:  ", sharedBinding.map(function (fn) { return fn(); }));

const perIteration = [];
for (let loopIndex = 0; loopIndex < 3; loopIndex++) {
  perIteration.push(function () {
    return loopIndex;
  });
}
console.log("let fixes all four:     ", perIteration.map(function (fn) { return fn(); }));

// ---- OUTPUT ----
// 1. ignores blocks:       escaped the if block
// 2. silent redeclaration: second
// 3. undefined before use: undefined -> string
// 4. one shared binding:   [ 3, 3, 3 ]
// let fixes all four:      [ 0, 1, 2 ]

// ---- ANSWER ----
// var leaks out of blocks, redeclares silently, reads as undefined early and
// shares one binding across a loop, so use const by default, let when the value
// must change, and var never.
