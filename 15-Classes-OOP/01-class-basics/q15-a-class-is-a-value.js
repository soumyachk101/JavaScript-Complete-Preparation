/* =============================================================
   15-Classes-OOP / 01-class-basics / Q15
   ============================================================= */

// ---- QUESTION ----
// Can a class be stored in an array, passed to a function, or held in an object
// like any other value?

// ---- EXPLANATION ----
// A class is a first-class value, so it can live in a variable, an array element,
// an object property, or a function parameter.
// A function that receives a class can call `new` on that parameter directly.
// This is what makes registries and simple plugin lookups possible.
// The trap is passing an instance where a class was expected -> `new instance()`
// throws, because the instance is not a constructor.

// ---- CODE ----
class CircleShape {
  constructor(radiusValue) {
    this.radiusValue = radiusValue;
  }
  describe() {
    return "circle of radius " + this.radiusValue;
  }
}

class SquareShape {
  constructor(sideValue) {
    this.sideValue = sideValue;
  }
  describe() {
    return "square of side " + this.sideValue;
  }
}

function buildShape(ShapeClass, sizeValue) {
  return new ShapeClass(sizeValue);
}

const shapeClassList = [CircleShape, SquareShape];
for (const ShapeClass of shapeClassList) {
  console.log("built from the array:", buildShape(ShapeClass, 5).describe());
}

const shapeRegistry = { circle: CircleShape, square: SquareShape };
console.log("built from the registry:", new shapeRegistry.square(3).describe());

try {
  const alreadyAnInstance = new CircleShape(2);
  const wrongUsage = new alreadyAnInstance(9);
  console.log("this never runs:", wrongUsage);
} catch (error) {
  console.log("calling new on an instance throws:", error.constructor.name);
}

// ---- OUTPUT ----
// built from the array: circle of radius 5
// built from the array: square of side 5
// built from the registry: square of side 3
// calling new on an instance throws: TypeError

// ---- ANSWER ----
// Classes are ordinary values: store them, pass them, look them up, and call `new`
// on whatever variable holds them.
