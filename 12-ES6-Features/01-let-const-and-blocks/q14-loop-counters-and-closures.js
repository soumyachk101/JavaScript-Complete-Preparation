/* =============================================================
   12-ES6-Features / 01-let-const-and-blocks / Q14
   ============================================================= */

// ---- QUESTION ----
// Why do functions created inside a var loop all report the same counter value,
// while a let loop gives each one its own?

// ---- EXPLANATION ----
// A var counter is a single binding for the whole function, so every closure
// created in the loop captures that one binding.
// By the time you call those closures the loop has finished, so they all read
// the final value.
// A let counter is re-created for every iteration and the previous value is
// copied into the new binding, so each closure captures its own snapshot.
// Before ES6 the only cure was an IIFE that copied the counter into a
// parameter, which is exactly what let now does for free.
// The trap looks like a timing bug but it is purely a scoping bug - it happens
// even with plain synchronous calls.

// ---- CODE ----
const varCallbacks = [];
for (var legacyIndex = 0; legacyIndex < 3; legacyIndex++) {
  varCallbacks.push(function () {
    return legacyIndex;
  });
}
console.log("closures over a var counter:", varCallbacks.map(function (fn) { return fn(); }));

const letCallbacks = [];
for (let modernIndex = 0; modernIndex < 3; modernIndex++) {
  letCallbacks.push(function () {
    return modernIndex;
  });
}
console.log("closures over a let counter:", letCallbacks.map(function (fn) { return fn(); }));

const iifeCallbacks = [];
for (var oldIndex = 0; oldIndex < 3; oldIndex++) {
  (function (capturedIndex) {
    iifeCallbacks.push(function () {
      return capturedIndex;
    });
  })(oldIndex);
}
console.log("pre-ES6 IIFE workaround:      ", iifeCallbacks.map(function (fn) { return fn(); }));

// ---- OUTPUT ----
// closures over a var counter: [ 3, 3, 3 ]
// closures over a let counter: [ 0, 1, 2 ]
// pre-ES6 IIFE workaround:       [ 0, 1, 2 ]

// ---- ANSWER ----
// var gives every closure the one shared counter, so they all see the final
// value; let creates a fresh binding per iteration, so each closure keeps its
// own.
