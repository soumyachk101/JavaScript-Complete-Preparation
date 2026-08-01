/* =============================================================
   15-Classes-OOP / 06-encapsulation-and-private / Q06
   ============================================================= */

// ---- QUESTION ----
// Can one private method call another private method on the same instance?

// ---- EXPLANATION ----
// Private methods behave like any other method once you are inside the class
// body -> this.#anotherPrivateMethod() works exactly the way
// this.#privateMethod() does from a public method.
// This lets internal logic be broken into small, focused private steps, with
// one public method as the only entry point that ties them together.
// The trap is expecting a special syntax for private-to-private calls -> it
// is the exact same this.#name(...) call used everywhere else.

// ---- CODE ----
class OrderTotal {
  #items;

  constructor(items) {
    this.#items = items;
  }

  #subtotal() {
    return this.#items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  #tax() {
    return this.#subtotal() * 0.18;
  }

  grandTotal() {
    return Math.round(this.#subtotal() + this.#tax());
  }
}

const order = new OrderTotal([
  { price: 100, quantity: 2 },
  { price: 250, quantity: 1 },
]);

console.log("grand total (private methods chained internally):", order.grandTotal());

// ---- OUTPUT ----
// grand total (private methods chained internally): 531

// ---- ANSWER ----
// Private methods can freely call each other with this.#name(...), letting
// one public method sit on top of several small private steps.
