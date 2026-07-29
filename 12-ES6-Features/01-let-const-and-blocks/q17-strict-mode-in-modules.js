/* =============================================================
   12-ES6-Features / 01-let-const-and-blocks / Q17
   ============================================================= */

// ---- QUESTION ----
// What does it mean that ES modules are always in strict mode, and how does
// that change an undeclared assignment?

// ---- EXPLANATION ----
// In sloppy mode, assigning to a name that was never declared silently creates
// a property on the global object instead of failing.
// One mistyped variable name is then enough to invent a global that no
// declaration in the codebase explains.
// Strict mode turns that same assignment into a ReferenceError, so the mistake
// surfaces immediately.
// Every ES module is strict automatically - there is no opt-out and no need to
// write "use strict" at the top of the file.
// The two functions below share one file, so the difference comes purely from
// the "use strict" directive inside the second one.

// ---- CODE ----
function sloppyWriter() {
  accidentalGlobal = "created without any declaration";
  return accidentalGlobal;
}

console.log("sloppy function returned:", sloppyWriter());
console.log("and it landed on globalThis:", globalThis.accidentalGlobal);
console.log("'accidentalGlobal' in globalThis:", "accidentalGlobal" in globalThis);

function strictWriter() {
  "use strict";
  blockedGlobal = "this line never completes";
  return blockedGlobal;
}

try {
  strictWriter();
} catch (error) {
  console.log("strict function ->", error.constructor.name + ":", error.message);
}
console.log("'blockedGlobal' in globalThis:", "blockedGlobal" in globalThis);

function strictDeleteAttempt() {
  "use strict";
  const settings = Object.freeze({ theme: "dark" });
  delete settings.theme;
}

try {
  strictDeleteAttempt();
} catch (error) {
  console.log("strict delete on a frozen object ->", error.constructor.name + ":", error.message);
}

// ---- OUTPUT ----
// sloppy function returned: created without any declaration
// and it landed on globalThis: created without any declaration
// 'accidentalGlobal' in globalThis: true
// strict function -> ReferenceError: blockedGlobal is not defined
// 'blockedGlobal' in globalThis: false
// strict delete on a frozen object -> TypeError: Cannot delete property 'theme' of #<Object>

// ---- ANSWER ----
// Strict mode turns a silent accidental global into a ReferenceError, and since
// every ES module is strict by default that protection is always on there.
