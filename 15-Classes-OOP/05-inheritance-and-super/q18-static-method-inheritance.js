/* =============================================================
   15-Classes-OOP / 05-inheritance-and-super / Q18
   ============================================================= */

// ---- QUESTION ----
// Do static methods get inherited by a subclass too?

// ---- EXPLANATION ----
// extends links the class objects themselves together, not just their
// prototypes, so a subclass can call a static method it never defined by
// name, through its own class name.
// This works because the subclass (as a class/function object) has the
// parent class as its own prototype, separate from the instance prototype
// chain used for regular methods.
// The trap is expecting instances to see static methods -> as covered
// earlier, static members are reached through the class, never directly
// through `this` inside an instance method... unless you go via
// this.constructor.

// ---- CODE ----
class Shape {
  static describe() {
    return "a general shape";
  }
}

class Circle extends Shape {}

console.log("subclass inherits the static method:", Circle.describe());
console.log("still callable on the parent too:", Shape.describe());

class Ellipse extends Shape {
  static describe() {
    return `${super.describe()}, specifically an ellipse`;
  }
}
console.log("overridden static method with super:", Ellipse.describe());

// ---- OUTPUT ----
// subclass inherits the static method: a general shape
// still callable on the parent too: a general shape
// overridden static method with super: a general shape, specifically an ellipse

// ---- ANSWER ----
// Static methods are inherited too, reachable on the subclass name directly,
// and can be overridden with super.method() just like instance methods.
