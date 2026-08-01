/* =============================================================
   15-Classes-OOP / 03-methods-and-this / Q13
   ============================================================= */

// ---- QUESTION ----
// Are two instances with identical field values equal to each other?

// ---- EXPLANATION ----
// === on objects compares identity (same memory reference), never field values.
// Two separate `new` calls always produce two separate objects, even if every
// field matches.
// To compare "same data" you write your own equals() method that checks the
// fields you care about.
// The trap is assuming JavaScript gives you value equality for objects for free
// the way it does for numbers and strings.

// ---- CODE ----
class Point2D {
  constructor(xCoordinate, yCoordinate) {
    this.xCoordinate = xCoordinate;
    this.yCoordinate = yCoordinate;
  }

  equals(otherPoint) {
    return this.xCoordinate === otherPoint.xCoordinate && this.yCoordinate === otherPoint.yCoordinate;
  }
}

const firstPoint = new Point2D(3, 4);
const secondPoint = new Point2D(3, 4);
const samePointReference = firstPoint;

console.log("=== on two separate instances with same fields:", firstPoint === secondPoint);
console.log("=== on the same reference:", firstPoint === samePointReference);
console.log("custom equals() on same fields:", firstPoint.equals(secondPoint));

secondPoint.yCoordinate = 99;
console.log("custom equals() after mutating a field:", firstPoint.equals(secondPoint));

// ---- OUTPUT ----
// === on two separate instances with same fields: false
// === on the same reference: true
// custom equals() on same fields: true
// custom equals() after mutating a field: false

// ---- ANSWER ----
// === always checks identity for objects, so equal-looking instances still
// compare false; write an equals() method for value comparison.
