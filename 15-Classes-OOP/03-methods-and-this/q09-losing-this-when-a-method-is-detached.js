/* =============================================================
   15-Classes-OOP / 03-methods-and-this / Q09
   ============================================================= */

// ---- QUESTION ----
// Why does a method stop working when you store it in a variable?

// ---- EXPLANATION ----
// `this` comes from the call site, so pulling the method out of the object throws
// the receiver away.
// Class bodies are strict mode, so `this` is then undefined instead of the global
// object, and reading a field off it throws a TypeError.
// The trap is that the detaching often happens invisibly, by passing the method to
// another function as a callback.

// ---- CODE ----
class ClickCounter {
  constructor() {
    this.clickCount = 0;
  }

  registerClick() {
    this.clickCount = this.clickCount + 1;
    return this.clickCount;
  }
}

const counter = new ClickCounter();
console.log("called normally:", counter.registerClick());

const detachedMethod = counter.registerClick;
try {
  detachedMethod();
} catch (lostThisError) {
  console.log("detached call gives:", lostThisError.constructor.name);
  console.log("message:", lostThisError.message);
}

console.log("count is unchanged:", counter.clickCount);

// ---- OUTPUT ----
// called normally: 1
// detached call gives: TypeError
// message: Cannot read properties of undefined (reading 'clickCount')
// count is unchanged: 1

// ---- ANSWER ----
// Detaching a method drops the receiver, so `this` becomes undefined and touching
// a field throws a TypeError.
