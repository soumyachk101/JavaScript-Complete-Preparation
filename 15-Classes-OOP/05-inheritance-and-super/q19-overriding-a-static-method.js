/* =============================================================
   15-Classes-OOP / 05-inheritance-and-super / Q19
   ============================================================= */

// ---- QUESTION ----
// How does overriding a static factory method change what a subclass builds?

// ---- EXPLANATION ----
// Redefining a static method with the same name in a subclass overrides it
// for that subclass only, the same override rule as everything else in this
// folder, just at the static level.
// Inside a static method, `this` refers to whichever class the call actually
// went through, so `new this(...)` in a shared static method builds the
// correct subclass rather than always the base class.
// The trap is hardcoding the class name inside a static factory (`new
// Shape(...)`) -> that always builds the base class even when called through
// a subclass.

// ---- CODE ----
class Shape {
  constructor(label) {
    this.label = label;
  }

  static createDefault() {
    return new this(`default ${this.name}`);
  }
}

class Circle extends Shape {}

const defaultShape = Shape.createDefault();
const defaultCircle = Circle.createDefault();

console.log("base factory builds a Shape:", defaultShape.label, defaultShape instanceof Circle);
console.log("subclass factory builds a Circle:", defaultCircle.label, defaultCircle instanceof Circle);

// ---- OUTPUT ----
// base factory builds a Shape: default Shape false
// subclass factory builds a Circle: default Circle true

// ---- ANSWER ----
// Using `new this(...)` inside a shared static factory makes it build
// whichever class the call actually went through, base or subclass.
