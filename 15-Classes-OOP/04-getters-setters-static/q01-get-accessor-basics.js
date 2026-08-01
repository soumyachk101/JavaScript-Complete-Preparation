/* =============================================================
   15-Classes-OOP / 04-getters-setters-static / Q01
   ============================================================= */

// ---- QUESTION ----
// What does a get accessor do inside a class?

// ---- EXPLANATION ----
// A getter looks like a method definition with `get` in front, but it is read
// like a plain property, with no parentheses at the call site.
// It runs the function body every time the property is read, so it can
// compute or format a value instead of just returning a stored field.
// The trap is naming the getter the same as the backing field -> that causes
// infinite recursion, so the stored field needs a different name.

// ---- CODE ----
class Circle {
  constructor(radius) {
    this.radius = radius;
  }

  get diameter() {
    console.log("diameter getter is running");
    return this.radius * 2;
  }
}

const smallCircle = new Circle(5);
console.log("radius:", smallCircle.radius);
console.log("diameter read like a property:", smallCircle.diameter);

smallCircle.radius = 10;
console.log("diameter recalculates on every read:", smallCircle.diameter);

// ---- OUTPUT ----
// radius: 5
// diameter getter is running
// diameter read like a property: 10
// diameter getter is running
// diameter recalculates on every read: 20

// ---- ANSWER ----
// A getter is defined like a method but accessed like a property, recomputing
// its value from the current fields on every read.
