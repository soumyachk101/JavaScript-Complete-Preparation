/* =============================================================
   09-Objects / 02-methods-and-this / Q19
   ============================================================= */

// ---- QUESTION ----
// Can you attach a method to an object after it has been created?

// ---- EXPLANATION ----
// Yes, you can assign a function to an object at any time to make it a method.
// Assigning a normal function makes this work correctly (the call site becomes the object).
// But assigning an arrow function means this won't be the object again — that same old trap.
// This lets you add behavior at runtime, but it spreads the code around — be careful.

// ---- CODE ----
const plainVehicle = { modelName: "Swift", speed: 0 };

plainVehicle.accelerate = function (increment) {
  this.speed += increment;
  return this.modelName + " speed is now " + this.speed;
};

plainVehicle.brokenAccelerate = (increment) => "model from arrow = " + this.modelName;

console.log(plainVehicle.accelerate(30));
console.log(plainVehicle.accelerate(20));
console.log(plainVehicle.brokenAccelerate(10));
console.log("keys =", Object.keys(plainVehicle));

// ---- OUTPUT ----
// Swift speed is now 30
// Swift speed is now 50
// model from arrow = undefined
// keys = [ 'modelName', 'speed', 'accelerate', 'brokenAccelerate' ]

// ---- ANSWER ----
// Assigning a function later makes it a method, but an arrow function won't get the object as this.
