/* =============================================================
   15-Classes-OOP / 05-inheritance-and-super / Q03
   ============================================================= */

// ---- QUESTION ----
// What happens if a subclass constructor uses `this` without ever calling
// super()?

// ---- EXPLANATION ----
// Without super(), `this` was never created, so any reference to it in the
// constructor throws a ReferenceError before the object exists.
// This is a deliberate safety check -> it stops a half-built subclass
// instance (missing whatever the parent constructor sets up) from ever
// escaping into the rest of the program.
// The trap is defining a subclass constructor at all just to add one field ->
// if you do define one, super() is mandatory.

// ---- CODE ----
class Shape {
  constructor(color) {
    this.color = color;
  }
}

class Square extends Shape {
  constructor(color, sideLength) {
    // missing super(color) here on purpose
    this.sideLength = sideLength;
  }
}

try {
  new Square("red", 5);
} catch (error) {
  console.log("caught:", error.constructor.name);
  console.log("message:", error.message);
}

// ---- OUTPUT ----
// caught: ReferenceError
// message: Must call super constructor in derived class before accessing 'this' or returning from derived constructor

// ---- ANSWER ----
// A subclass constructor that touches `this` before calling super() throws a
// ReferenceError, because `this` does not exist yet.
