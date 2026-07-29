/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you write a base Shape class that refuses to be used directly?

// ---- EXPLANATION ----
// JavaScript has no abstract keyword, so you fake it: new.target tells the
// constructor which class was actually written after new.
// If new.target is Shape itself, nobody subclassed it, so throw; and area() throws
// too, which forces every subclass to supply a real formula.
// The trap is leaving area() returning 0 -> a subclass that forgets to override it
// then reports a silently wrong area instead of failing loudly.

// ---- CODE ----
class Shape {
  constructor(shapeName) {
    if (new.target === Shape) {
      throw new TypeError("Shape is abstract and cannot be instantiated directly");
    }
    this.shapeName = shapeName;
  }

  area() {
    throw new Error(`${this.constructor.name} must implement area()`);
  }

  describe() {
    return `${this.shapeName} with area ${this.area()}`;
  }
}

class Square extends Shape {
  constructor(sideLength) {
    super("square");
    this.sideLength = sideLength;
  }

  area() {
    return this.sideLength * this.sideLength;
  }
}

class Blob extends Shape {
  constructor() {
    super("blob");
  }
}

const smallSquare = new Square(4);
console.log("subclass works:", smallSquare.describe());

try {
  const looseShape = new Shape("nothing");
  console.log("never reached:", looseShape.shapeName);
} catch (shapeError) {
  console.log("rejected:", shapeError.constructor.name, "-", shapeError.message);
}

try {
  const lazyShape = new Blob();
  console.log("never reached:", lazyShape.area());
} catch (shapeError) {
  console.log("rejected:", shapeError.constructor.name, "-", shapeError.message);
}

console.log("is the square a Shape?", smallSquare instanceof Shape);

// ---- OUTPUT ----

// ---- ANSWER ----
// Throw when new.target is the base class and throw from area(), so Shape can only
// be reached through a subclass that actually implements the formula.
