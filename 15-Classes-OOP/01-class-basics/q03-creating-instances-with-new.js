/* =============================================================
   15-Classes-OOP / 01-class-basics / Q03
   ============================================================= */

// ---- QUESTION ----
// How does the `new` keyword create an instance and what happens to the arguments
// you pass with it?

// ---- EXPLANATION ----
// Writing `new ClassName(...)` builds a brand new object and hands your arguments
// to the constructor as ordinary parameters.
// Every call to `new` produces a separate object, even with identical arguments.
// If you forget an argument, the matching parameter is simply `undefined` -> the
// property still gets created, but with the value `undefined`.
// The trap is expecting an error for a missing argument; JavaScript stays silent.

// ---- CODE ----
class CoffeeOrder {
  constructor(drinkName, cupSize) {
    this.drinkName = drinkName;
    this.cupSize = cupSize;
  }
}

const firstOrder = new CoffeeOrder("latte", "medium");
const secondOrder = new CoffeeOrder("latte", "medium");
const incompleteOrder = new CoffeeOrder("espresso");

console.log("first order drink:", firstOrder.drinkName, "size:", firstOrder.cupSize);
console.log("two identical calls give two objects:", firstOrder === secondOrder);
console.log("missing argument becomes:", incompleteOrder.cupSize);
console.log("the property still exists:", "cupSize" in incompleteOrder);

// ---- OUTPUT ----
// first order drink: latte size: medium
// two identical calls give two objects: false
// missing argument becomes: undefined
// the property still exists: true

// ---- ANSWER ----
// `new` builds a fresh object per call and forwards the arguments to the
// constructor; a missing argument quietly becomes `undefined`.
