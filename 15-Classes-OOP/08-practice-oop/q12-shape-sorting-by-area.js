/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q12
   ============================================================= */

// ---- QUESTION ----
// How do you sort and compare a mixed list of shapes by their area?

// ---- EXPLANATION ----
// Because every shape answers area(), a comparator can subtract two areas and sort
// the whole mixed list in one call.
// A static compareByArea method on the base class puts that rule where it belongs,
// next to the thing it compares, instead of scattering copies through the app.
// The trap is sorting in place -> [...shapes].sort() copies first so the caller's
// original ordering survives.

// ---- CODE ----
class Shape {
  static compareByArea(firstShape, secondShape) {
    return firstShape.area() - secondShape.area();
  }

  area() {
    throw new Error(`${this.constructor.name} must implement area()`);
  }

  isBiggerThan(otherShape) {
    return this.area() > otherShape.area();
  }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  area() {
    return Math.PI * this.radius * this.radius;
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

class Square extends Rectangle {
  constructor(sideLength) {
    super(sideLength, sideLength);
  }
}

const shapeList = [new Rectangle(10, 2), new Circle(2), new Square(6), new Circle(5)];

const sortedShapes = [...shapeList].sort(Shape.compareByArea);
for (const shape of sortedShapes) {
  console.log("sorted ascending:", shape.constructor.name, shape.area().toFixed(2));
}

console.log("original order kept:", shapeList.map((shape) => shape.constructor.name));

const biggestShape = sortedShapes[sortedShapes.length - 1];
const smallestShape = sortedShapes[0];
console.log("biggest:", biggestShape.constructor.name, biggestShape.area().toFixed(2));
console.log("smallest:", smallestShape.constructor.name, smallestShape.area().toFixed(2));
console.log("is the biggest bigger than the smallest?", biggestShape.isBiggerThan(smallestShape));

// ---- OUTPUT ----

// ---- ANSWER ----
// A shared area() contract lets one static comparator sort every shape type, and
// copying before sort() protects the caller's original array.
