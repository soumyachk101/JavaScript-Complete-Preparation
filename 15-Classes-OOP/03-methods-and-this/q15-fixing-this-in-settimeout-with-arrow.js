/* =============================================================
   15-Classes-OOP / 03-methods-and-this / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you keep `this` correct when scheduling a method with setTimeout?

// ---- EXPLANATION ----
// Wrapping the call in an arrow function, `() => kitchenTimer.report()`, keeps
// the object reference alive in the closure instead of handing the bare
// function to setTimeout.
// The arrow itself has no `this` of its own, but it does not need one -> it
// simply calls report() on the real object when it runs.
// This is the same fix idea as .bind(), just written inline at the call site
// instead of stored once as a class field.

// ---- CODE ----
class Countdown {
  constructor(secondsLeft) {
    this.secondsLeft = secondsLeft;
  }

  report() {
    console.log("seconds left:", this.secondsLeft);
  }
}

const kitchenTimer = new Countdown(5);

console.log("scheduling with an arrow wrapper");
setTimeout(() => kitchenTimer.report(), 0);
console.log("main script finished, node stays alive for the pending timer");

// ---- OUTPUT ----
// scheduling with an arrow wrapper
// main script finished, node stays alive for the pending timer
// seconds left: 5

// ---- ANSWER ----
// An arrow-function wrapper around the call keeps `this` bound to the real
// object because the object is referenced by name, not passed as `this`.
