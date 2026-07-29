/* =============================================================
   15-Classes-OOP / 03-methods-and-this / Q10
   ============================================================= */

// ---- QUESTION ----
// How does bind fix a method that has lost its `this`?

// ---- EXPLANATION ----
// bind returns a NEW function whose `this` is permanently fixed to the object you
// pass, no matter how it is later called.
// It is the standard fix when a method must be handed to something else, such as a
// callback or an event handler.
// The trap is thinking bind changes the original -> it does not, so you must use
// the value that bind returns.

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
const boundMethod = counter.registerClick.bind(counter);

console.log("bound call works:", boundMethod());
console.log("bound call again:", boundMethod());
console.log("state really updated:", counter.clickCount);
console.log("bind returned a new function:", boundMethod === counter.registerClick);

counter.registerClick.bind(counter);
console.log("ignoring the return value changes nothing:", counter.clickCount);

const runThreeTimes = (someFunction) => [someFunction(), someFunction(), someFunction()];
console.log("safe to pass around:", runThreeTimes(boundMethod));

// ---- OUTPUT ----
// bound call works: 1
// bound call again: 2
// state really updated: 2
// bind returned a new function: false
// ignoring the return value changes nothing: 2
// safe to pass around: [ 3, 4, 5 ]

// ---- ANSWER ----
// bind produces a new function with `this` locked to the instance, so the method
// survives being passed around.
