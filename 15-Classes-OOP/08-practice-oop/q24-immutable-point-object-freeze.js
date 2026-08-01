/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q24
   ============================================================= */

// ---- QUESTION ----
// How do you make instances of a Point class fully immutable?

// ---- EXPLANATION ----
// Object.freeze(this) at the end of the constructor stops any later
// assignment to an existing field and stops any new field from being added.
// Methods that "change" the point instead return a brand new frozen Point,
// leaving the original completely untouched.
// The trap is calling Object.freeze on a nested object -> freeze is shallow,
// so a frozen Point holding a mutable array field would still let that array
// be changed.

// ---- CODE ----
class Point {
  constructor(xCoordinate, yCoordinate) {
    this.xCoordinate = xCoordinate;
    this.yCoordinate = yCoordinate;
    Object.freeze(this);
  }

  translate(deltaX, deltaY) {
    return new Point(this.xCoordinate + deltaX, this.yCoordinate + deltaY);
  }
}

const origin = new Point(0, 0);
console.log("origin is frozen:", Object.isFrozen(origin));

origin.xCoordinate = 999;
console.log("assignment to a frozen field is silently ignored:", origin.xCoordinate);

try {
  "use strict";
  const strictAssign = () => {
    "use strict";
    origin.xCoordinate = 999;
  };
  strictAssign();
} catch (error) {
  console.log("assignment throws in strict mode:", error.constructor.name);
}

const moved = origin.translate(5, 5);
console.log("translate returns a new point:", moved.xCoordinate, moved.yCoordinate);
console.log("original point is unchanged:", origin.xCoordinate, origin.yCoordinate);

// ---- OUTPUT ----
// origin is frozen: true
// assignment to a frozen field is silently ignored: 0
// assignment throws in strict mode: TypeError
// translate returns a new point: 5 5
// original point is unchanged: 0 0

// ---- ANSWER ----
// Object.freeze(this) in the constructor blocks every later change to a
// Point, so "moving" it has to return a new frozen instance instead.
