/* =============================================================
   15-Classes-OOP / 03-methods-and-this / Q17
   ============================================================= */

// ---- QUESTION ----
// Why does a detached class method throw instead of quietly using the global object?

// ---- EXPLANATION ----
// Everything written inside a class body is automatically strict mode, even
// without a "use strict" line.
// In strict mode, a plain function call never falls back to the global object
// for `this` -> it stays undefined.
// So reading a field on `this` inside a detached class method throws a
// TypeError immediately, which is actually more helpful than the old
// non-strict behaviour of silently reading/writing globals.

// ---- CODE ----
class Counter {
  constructor(startingValue) {
    this.currentValue = startingValue;
  }

  increment() {
    console.log("this is undefined?", this === undefined);
    this.currentValue += 1;
    return this.currentValue;
  }
}

const pageViews = new Counter(0);
const detachedIncrement = pageViews.increment;

try {
  detachedIncrement();
} catch (error) {
  console.log("error type:", error.constructor.name);
  console.log("error message:", error.message);
}

// ---- OUTPUT ----
// this is undefined? true
// error type: TypeError
// error message: Cannot read properties of undefined (reading 'currentValue')

// ---- ANSWER ----
// Class bodies are always strict mode, so a detached method call leaves
// `this` as undefined and throws a TypeError instead of touching globals.
