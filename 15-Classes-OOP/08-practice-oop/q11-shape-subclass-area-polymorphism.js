/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q11
   ============================================================= */

// ---- QUESTION ----
// How does one loop compute the area of circles, rectangles and triangles?

// ---- EXPLANATION ----
// Every subclass overrides area() with its own formula, so the method name is the
// same while the body differs.
// The loop calls shape.area() without asking what the shape is; JavaScript looks up
// area() on the actual object's prototype and finds the right one.
// The trap is a chain of if (shape.type === "circle") checks -> adding a new shape
// then means editing every such chain instead of writing one new class.

// ---- CODE ----
class Shape {
  area() {
    throw new Error(`${this.constructor.name} must implement area()`);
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

class Triangle extends Shape {
  constructor(base, height) {
    super();
    this.base = base;
    this.height = height;
  }

  area() {
    return (this.base * this.height) / 2;
  }
}

const drawingBoard = [new Circle(3), new Rectangle(4, 5), new Triangle(6, 8), new Circle(1)];

for (const shape of drawingBoard) {
  console.log(shape.constructor.name, "area:", shape.area().toFixed(2));
}

const totalArea = drawingBoard.reduce((runningTotal, shape) => runningTotal + shape.area(), 0);
console.log("total area of the board:", totalArea.toFixed(2));
console.log("every item is a Shape?", drawingBoard.every((shape) => shape instanceof Shape));

// ---- OUTPUT ----

// ---- ANSWER ----
// Each subclass overrides area(), so one loop calling shape.area() gets the correct
// formula without ever testing the shape's type.
