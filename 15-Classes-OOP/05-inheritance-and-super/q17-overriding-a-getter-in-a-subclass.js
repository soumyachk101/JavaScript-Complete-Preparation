/* =============================================================
   15-Classes-OOP / 05-inheritance-and-super / Q17
   ============================================================= */

// ---- QUESTION ----
// Can a subclass override a getter the same way it overrides a regular
// method?

// ---- EXPLANATION ----
// A getter is just another kind of property on the prototype, so redefining
// `get propertyName()` in the subclass overrides it exactly like a normal
// method override would.
// Reading the property on a subclass instance runs the subclass's version;
// super.propertyName inside it still reaches the parent's getter if needed.
// The trap is redefining it as a plain field instead of another getter ->
// that would shadow the accessor with a static value instead of overriding
// its computed behaviour.

// ---- CODE ----
class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  get area() {
    return this.width * this.height;
  }
}

class Square extends Rectangle {
  constructor(side) {
    super(side, side);
  }

  get area() {
    console.log("Square's overridden getter is running");
    return super.area;
  }
}

const rectangle = new Rectangle(4, 5);
const square = new Square(6);

console.log("rectangle area:", rectangle.area);
console.log("square area:", square.area);

// ---- OUTPUT ----
// rectangle area: 20
// Square's overridden getter is running
// square area: 36

// ---- ANSWER ----
// A subclass can override a getter just like a method, and super.propertyName
// still reaches the parent's version from inside the override.
