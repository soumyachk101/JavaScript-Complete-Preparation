/* =============================================================
   01-Basics-Variables / 03-scope-and-hoisting / Q12
   ============================================================= */

// ---- QUESTION ----
// What happens if you assign to a variable you never declared?

// ---- EXPLANATION ----
// In non-strict code JavaScript quietly creates a GLOBAL variable, even if the
// assignment happened deep inside a function. That global then survives after
// the function returns and can be overwritten by any other code.
// In strict mode the same line throws a ReferenceError, which is what you want.

// ---- CODE ----
function createAccidentalGlobal() {
  accidentalCounter = 1;            // no let, no const, no var
}

createAccidentalGlobal();
console.log("visible outside the function:", accidentalCounter);
console.log("attached to globalThis?", "accidentalCounter" in globalThis);

function strictVersion() {
  "use strict";
  try {
    anotherAccidentalGlobal = 2;
  } catch (error) {
    return "blocked: " + error.constructor.name;
  }
}
console.log(strictVersion());

// ---- OUTPUT ----
// visible outside the function: 1
// attached to globalThis? true
// blocked: ReferenceError

// ---- ANSWER ----
// It silently becomes a global in sloppy mode, and throws a ReferenceError in
// strict mode.
