/* =============================================================
   15-Classes-OOP / 05-inheritance-and-super / Q23
   ============================================================= */

// ---- QUESTION ----
// How do you process a mixed array of different subclass instances using
// just their shared base type?

// ---- EXPLANATION ----
// As long as every item in the array is some subclass of the same base, code
// that only calls the base's method names works on all of them uniformly.
// reduce()/map() do not need to know which concrete subclass each item is ->
// every call to area() resolves to whichever override that specific instance
// has.
// This is polymorphism used at scale: one array, one loop, several different
// real behaviours running underneath the same method name.

// ---- CODE ----
class Shape {
  area() {
    return 0;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }
  area() {
    return Number((Math.PI * this.radius ** 2).toFixed(2));
  }
}

class Rectangle extends Shape {
  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;
  }
  area() {
    return this.width * this.height;
  }
}

const shapes = [new Circle(2), new Rectangle(3, 4), new Circle(1)];

const totalArea = shapes.reduce((sum, shape) => sum + shape.area(), 0);
console.log(
  "individual areas:",
  shapes.map((shape) => shape.area())
);
console.log("total area across mixed subclasses:", Number(totalArea.toFixed(2)));

// ---- OUTPUT ----
// individual areas: [ 12.57, 12, 3.14 ]
// total area across mixed subclasses: 27.71

// ---- ANSWER ----
// A loop or reduce() over mixed subclass instances only needs the shared
// method name; each call resolves to that instance's own override.
