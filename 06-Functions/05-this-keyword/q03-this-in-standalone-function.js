/* =============================================================
   06-Functions / 05-this-keyword / Q03
   ============================================================= */

// ---- QUESTION ----
// What is `this` inside a plain function called without any object, in a normal Node file?

// ---- EXPLANATION ----
// Calling just functionName() with no object, in non-strict mode, makes `this` become globalThis.
// A CommonJS .js file is non-strict by default, so globalThis is what's found here.
// The danger is accidentally writing a property onto the global object.
// Note: globalThis is a huge object, so it shouldn't be printed in full.

// ---- CODE ----
function checkStandaloneThis() {
  console.log("typeof this ->", typeof this);
  console.log("this === globalThis ->", this === globalThis);
}

checkStandaloneThis();

// ---- OUTPUT ----
// typeof this -> object
// this === globalThis -> true

// ---- ANSWER ----
// In a standalone call, in non-strict mode, `this` becomes globalThis.
