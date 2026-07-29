/* =============================================================
   09-Objects / 06-prototype-and-inheritance / Q06
   ============================================================= */

// ---- QUESTION ----
// Why are methods added to the prototype instead of inside the constructor?

// ---- EXPLANATION ----
// A method defined inside the constructor is recreated for every single instance,
// so one thousand instances hold one thousand identical function objects.
// A method placed on Fn.prototype exists once and is shared by every instance
// through the prototype chain, saving memory and keeping instances small.
// Common trap: the shared method still sees the right data because `this` is
// decided by the call site, not by where the function was defined.

// ---- CODE ----
function CircleShape(radiusValue) {
  this.radiusValue = radiusValue;
  this.perInstanceArea = function () {
    return 3.14 * this.radiusValue * this.radiusValue;
  };
}

CircleShape.prototype.sharedArea = function () {
  return 3.14 * this.radiusValue * this.radiusValue;
};

const smallCircle = new CircleShape(2);
const largeCircle = new CircleShape(10);

console.log("small area from prototype method:", smallCircle.sharedArea());
console.log("large area from prototype method:", largeCircle.sharedArea());
console.log("prototype method is shared:", smallCircle.sharedArea === largeCircle.sharedArea);
console.log("constructor method is copied:", smallCircle.perInstanceArea === largeCircle.perInstanceArea);
console.log("own keys of an instance:", Object.getOwnPropertyNames(smallCircle));
console.log("prototype own keys:", Object.getOwnPropertyNames(CircleShape.prototype));

// ---- OUTPUT ----
// small area from prototype method: 12.56
// large area from prototype method: 314
// prototype method is shared: true
// constructor method is copied: false
// own keys of an instance: [ 'radiusValue', 'perInstanceArea' ]
// prototype own keys: [ 'constructor', 'sharedArea' ]

// ---- ANSWER ----
// Prototype methods are created once and shared by all instances, while methods
// defined inside the constructor are duplicated per instance.
