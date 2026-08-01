/* =============================================================
   15-Classes-OOP / 05-inheritance-and-super / Q08
   ============================================================= */

// ---- QUESTION ----
// What happens when a subclass does not define its own constructor at all?

// ---- EXPLANATION ----
// JavaScript gives every subclass an implicit constructor that just forwards
// all of its arguments straight to super(...args).
// That means new SubClass(a, b) behaves exactly like calling the parent
// constructor directly with those same arguments.
// The trap is adding a new field to the subclass and expecting it to "just
// work" -> once a subclass needs its own field, it needs its own explicit
// constructor to set it.

// ---- CODE ----
class Shape {
  constructor(color) {
    this.color = color;
  }

  describe() {
    return `a ${this.color} shape`;
  }
}

class Triangle extends Shape {
  // no constructor defined -> implicitly does: constructor(...args) { super(...args); }
}

const redTriangle = new Triangle("red");
console.log("color passed straight through:", redTriangle.color);
console.log(redTriangle.describe());

// ---- OUTPUT ----
// color passed straight through: red
// a red shape

// ---- ANSWER ----
// A subclass with no constructor implicitly passes all its arguments to
// super(), behaving as if it called the parent constructor directly.
