/* =============================================================
   06-Functions / 05-this-keyword / Q05
   ============================================================= */

// ---- QUESTION ----
// How does strict mode change `this` inside a standalone function call?

// ---- EXPLANATION ----
// In strict mode, a standalone function call's `this` doesn't become
// globalThis, it becomes undefined.
// This is good, because it prevents accidentally writing properties onto the global object.
// All code inside a class is automatically strict, which is why detaching a
// class method gives this as undefined.
// Both versions are shown side by side here.

// ---- CODE ----
function strictStandalone() {
  "use strict";
  console.log("strict mode-e this ->", this);
}

function looseStandalone() {
  console.log("non-strict mode-e this === globalThis ->", this === globalThis);
}

strictStandalone();
looseStandalone();

// ---- OUTPUT ----
// strict mode-e this -> undefined
// non-strict mode-e this === globalThis -> true

// ---- ANSWER ----
// In strict mode, a standalone `this` is undefined; in non-strict mode it's globalThis.
