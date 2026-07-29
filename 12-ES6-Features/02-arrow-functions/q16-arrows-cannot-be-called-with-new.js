/* =============================================================
   12-ES6-Features / 02-arrow-functions / Q16
   ============================================================= */

// ---- QUESTION ----
// What happens when you try to use an arrow function as a constructor with new?

// ---- EXPLANATION ----
// new needs a function with a [[Construct]] internal method: it creates a fresh
// object, binds this to it and returns it.
// An arrow has no this of its own and no [[Construct]], so new throws a
// TypeError saying the function is not a constructor.
// This is deliberate - arrows were designed for callbacks, not for building
// objects.
// The trap: an old constructor function modernised into an arrow by a careless
// refactor keeps working everywhere except at the one place that calls new.

// ---- CODE ----
function PointClassic(x, y) {
  this.x = x;
  this.y = y;
}

const PointArrow = (x, y) => {
  return { x: x, y: y };
};

const classicPoint = new PointClassic(2, 5);
console.log("classic constructor:", JSON.stringify(classicPoint));

try {
  const brokenPoint = new PointArrow(2, 5);
  console.log("this line never runs:", brokenPoint);
} catch (error) {
  console.log("new on an arrow ->", error.constructor.name);
  console.log("message           ->", error.message);
}

console.log("arrow called normally:", JSON.stringify(PointArrow(2, 5)));

// ---- OUTPUT ----
// classic constructor: {"x":2,"y":5}
// new on an arrow -> TypeError
// message           -> PointArrow is not a constructor
// arrow called normally: {"x":2,"y":5}

// ---- ANSWER ----
// Arrows are not constructors, so new throws a TypeError - use a class or a
// normal function when you need new.
