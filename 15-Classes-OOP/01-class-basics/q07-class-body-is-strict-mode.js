/* =============================================================
   15-Classes-OOP / 01-class-basics / Q07
   ============================================================= */

// ---- QUESTION ----
// Why does code inside a class body behave more strictly than the same code
// written in a normal function?

// ---- EXPLANATION ----
// Everything inside a class body runs in strict mode automatically, even without
// the "use strict" directive at the top of the file.
// In strict mode, assigning to a variable you never declared throws a
// ReferenceError instead of quietly creating a global.
// A method called on its own also gets `this` as `undefined` rather than the
// global object.
// The trap is copying sloppy-mode habits into a class and being surprised by errors.

// ---- CODE ----
function sloppyCounterUpdate() {
  accidentalGlobalCounter = 10;
}
sloppyCounterUpdate();
console.log("a sloppy function created a global:", globalThis.accidentalGlobalCounter);

class TemperatureLogger {
  recordWithoutDeclaring() {
    undeclaredTemperature = 37;
  }
  reportOwner() {
    return this === undefined ? "this is undefined" : "this is an object";
  }
}

const kitchenLogger = new TemperatureLogger();

try {
  kitchenLogger.recordWithoutDeclaring();
} catch (error) {
  console.log("the same code inside a class throws:", error.constructor.name);
  console.log("the reason given:", error.message);
}

const detachedMethod = kitchenLogger.reportOwner;
console.log("a detached class method sees:", detachedMethod());

// ---- OUTPUT ----
// a sloppy function created a global: 10
// the same code inside a class throws: ReferenceError
// the reason given: undeclaredTemperature is not defined
// a detached class method sees: this is undefined

// ---- ANSWER ----
// Class bodies are always strict mode, so undeclared assignments throw and a
// detached method gets `this` as `undefined`.
