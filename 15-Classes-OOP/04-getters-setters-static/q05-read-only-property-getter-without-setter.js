/* =============================================================
   15-Classes-OOP / 04-getters-setters-static / Q05
   ============================================================= */

// ---- QUESTION ----
// What happens if you try to assign to a getter that has no matching setter?

// ---- EXPLANATION ----
// A property with only a getter is effectively read-only -> there is no
// setter to run, so JavaScript has nowhere to send an assigned value.
// In non-strict code the assignment is silently ignored and the value stays
// the same, which is easy to miss while debugging.
// In strict mode (which class bodies always are) the same assignment throws
// a TypeError instead of failing silently, which is the safer behaviour.

// ---- CODE ----
class Circle {
  #radius;

  constructor(radius) {
    this.#radius = radius;
  }

  get radius() {
    return this.#radius;
  }
}

const fixedCircle = new Circle(7);
console.log("radius before assignment attempt:", fixedCircle.radius);

// this class body is strict mode, so assigning to a getter-only property throws
try {
  fixedCircle.radius = 100;
} catch (error) {
  console.log("caught:", error.constructor.name, "-", error.message);
}

console.log("radius is unchanged:", fixedCircle.radius);

// outside a class/module, plain script code is non-strict and the same
// assignment would be silently ignored instead of throwing
function nonStrictAssign(target) {
  target.radius = 100;
  return target.radius;
}
console.log("non-strict assignment is silently ignored, value stays:", nonStrictAssign(fixedCircle));

// ---- OUTPUT ----
// radius before assignment attempt: 7
// radius is unchanged: 7
// non-strict assignment is silently ignored, value stays: 7

// ---- ANSWER ----
// A getter with no setter is read-only; strict-mode code throws a TypeError
// on assignment, while non-strict code silently ignores it.
