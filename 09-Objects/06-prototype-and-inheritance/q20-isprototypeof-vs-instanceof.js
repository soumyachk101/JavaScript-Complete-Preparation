/* =============================================================
   09-Objects / 06-prototype-and-inheritance / Q20
   ============================================================= */

// ---- QUESTION ----
// How does isPrototypeOf differ from instanceof?

// ---- EXPLANATION ----
// isPrototypeOf is called on an OBJECT and asks "am I somewhere in the chain of this
// other object?", so it works even when no constructor function exists.
// instanceof is called with a FUNCTION on the right side and internally checks
// whether that function's .prototype is in the chain.
// Common trap: with Object.create there is no constructor to test, so instanceof is
// useless there while isPrototypeOf answers correctly.

// ---- CODE ----
const shapeBase = { kind: "shape" };
const rectangleProto = Object.create(shapeBase);
const squareInstance = Object.create(rectangleProto);

console.log("rectangleProto is prototype of square:", rectangleProto.isPrototypeOf(squareInstance));
console.log("shapeBase is prototype of square:", shapeBase.isPrototypeOf(squareInstance));
console.log("square is prototype of shapeBase:", squareInstance.isPrototypeOf(shapeBase));

function LegacyShape() {}
const legacyInstance = new LegacyShape();
console.log("instanceof on a constructor built object:", legacyInstance instanceof LegacyShape);
console.log("same check with isPrototypeOf:", LegacyShape.prototype.isPrototypeOf(legacyInstance));
console.log("Object.prototype is prototype of almost everything:", Object.prototype.isPrototypeOf(squareInstance));

// ---- OUTPUT ----
// rectangleProto is prototype of square: true
// shapeBase is prototype of square: true
// square is prototype of shapeBase: false
// instanceof on a constructor built object: true
// same check with isPrototypeOf: true
// Object.prototype is prototype of almost everything: true

// ---- ANSWER ----
// isPrototypeOf tests one object against another object's chain; instanceof tests a
// constructor function's .prototype against that chain.
