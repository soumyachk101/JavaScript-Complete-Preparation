/* =============================================================
   15-Classes-OOP / 07-prototypes-behind-classes / Q02
   ============================================================= */

// ---- QUESTION ----
// What is the difference between an object's __proto__ and a function's prototype?

// ---- EXPLANATION ----
// `SomeFunction.prototype` is a plain object that lives on the FUNCTION. It is the
// object that future instances will point at.
// `someInstance.__proto__` is the hidden link that an already created OBJECT
// follows during lookup.
// So `new Robot()` sets `instance.__proto__ = Robot.prototype` -> they are two
// names for the two ends of the same link.
// The trap is expecting an instance to have a `.prototype` property. Only
// functions have that.

// ---- CODE ----
function Robot(modelName) {
  this.modelName = modelName;
}

Robot.prototype.speak = function () {
  return "I am " + this.modelName;
};

const cleaningRobot = new Robot("Vacuum-1");

console.log("does the function have .prototype?", typeof Robot.prototype);
console.log("does the instance have .prototype?", typeof cleaningRobot.prototype);
console.log("instance link points at Robot.prototype?", cleaningRobot.__proto__ === Robot.prototype);
console.log("method reached through the link:", cleaningRobot.speak());

// ---- OUTPUT ----

// ---- ANSWER ----
// `prototype` is a property of constructor functions; `__proto__` is the live link
// on an instance, and `new` connects the second to the first.
