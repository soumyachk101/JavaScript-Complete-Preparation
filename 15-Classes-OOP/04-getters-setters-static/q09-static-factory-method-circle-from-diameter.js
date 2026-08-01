/* =============================================================
   15-Classes-OOP / 04-getters-setters-static / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you offer a second, more convenient way to build an instance without
// changing the constructor?

// ---- EXPLANATION ----
// A static factory method is just a static method that does the conversion
// work and then calls `new ClassName(...)` internally, returning a fully
// built instance.
// This keeps the constructor focused on one clear shape of input while still
// letting callers construct the object from a different, more natural shape.
// The trap is duplicating the constructor's logic inside the factory ->
// always have the factory delegate to `new` so there is still one real place
// instances get built.

// ---- CODE ----
class Circle {
  constructor(radius) {
    this.radius = radius;
  }

  static fromDiameter(diameter) {
    return new Circle(diameter / 2);
  }

  get area() {
    return Math.PI * this.radius ** 2;
  }
}

const byRadius = new Circle(5);
const byDiameter = Circle.fromDiameter(10);

console.log("radius built directly:", byRadius.radius);
console.log("radius built via factory:", byDiameter.radius);
console.log("both circles have the same area:", byRadius.area === byDiameter.area);
console.log("factory result is a real Circle:", byDiameter instanceof Circle);

// ---- OUTPUT ----
// radius built directly: 5
// radius built via factory: 5
// both circles have the same area: true
// factory result is a real Circle: true

// ---- ANSWER ----
// A static factory method converts a different kind of input and delegates to
// the real constructor, giving callers an extra way to build an instance.
