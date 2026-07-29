/* =============================================================
   12-ES6-Features / 02-arrow-functions / Q11
   ============================================================= */

// ---- QUESTION ----
// Why does an object method written as an arrow function fail to see the object
// through this?

// ---- EXPLANATION ----
// An arrow function has no this of its own. It permanently borrows the this of
// the scope where it was written, and calling it as obj.method() cannot change
// that.
// An arrow written inside an object literal is written in the surrounding scope,
// so its this is whatever that outer scope had - never the object.
// A normal method gets its this from the call, so cart.report() sets this to
// cart.
// The trap is silent: this.something becomes undefined instead of throwing, so
// the bug shows up much later as "undefined" in a message.

// ---- CODE ----
this.scopeMarker = "surrounding module scope";

const cart = {
  itemCount: 3,
  reportArrow: () => "arrow sees itemCount as " + String(this.itemCount),
  reportMethod() {
    return "method sees itemCount as " + String(this.itemCount);
  },
  whatIsThis: () => "arrow this points at: " + String(this.scopeMarker),
  isThisTheCart: () => this === cart,
};

console.log(cart.reportArrow());
console.log(cart.reportMethod());
console.log(cart.whatIsThis());
console.log("arrow this === cart ?", cart.isThisTheCart());

// ---- OUTPUT ----
// arrow sees itemCount as undefined
// method sees itemCount as 3
// arrow this points at: surrounding module scope
// arrow this === cart ? false

// ---- ANSWER ----
// Arrows capture this from where they are defined, so an arrow used as an object
// method sees the outer scope, not the object - use a normal method instead.
