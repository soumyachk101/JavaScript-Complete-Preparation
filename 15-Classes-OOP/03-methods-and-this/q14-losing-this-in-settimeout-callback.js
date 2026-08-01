/* =============================================================
   15-Classes-OOP / 03-methods-and-this / Q14
   ============================================================= */

// ---- QUESTION ----
// What happens to `this` when a method is passed straight into setTimeout?

// ---- EXPLANATION ----
// setTimeout calls the function it is given as a plain function call, with no
// object before the dot, so `this` inside is not the instance.
// In a class method (always strict mode) that means `this` is undefined, and
// reading a field off it throws.
// The trap is thinking "it's still my method, so `this` should still work" ->
// how a function is called decides `this`, not where it was defined.

// ---- CODE ----
class Countdown {
  constructor(secondsLeft) {
    this.secondsLeft = secondsLeft;
  }

  report() {
    console.log("seconds left:", this.secondsLeft);
  }
}

const kitchenTimer = new Countdown(10);
const detachedReport = kitchenTimer.report;

try {
  detachedReport();
} catch (error) {
  console.log("calling the detached method directly throws:", error.constructor.name);
}

setTimeout(detachedReport, 0);
console.log("scheduled a detached call, it will fail asynchronously and is not awaited here");

// ---- OUTPUT ----
// calling the detached method directly throws: TypeError
// scheduled a detached call, it will fail asynchronously and is not awaited here
// seconds left: undefined

// ---- ANSWER ----
// Passing a method by reference into setTimeout drops its receiver, so `this`
// inside becomes undefined and field access throws.
