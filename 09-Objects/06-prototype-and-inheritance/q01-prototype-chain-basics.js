/* =============================================================
   09-Objects / 06-prototype-and-inheritance / Q01
   ============================================================= */

// ---- QUESTION ----
// What is the prototype chain and how does a property lookup travel along it?

// ---- EXPLANATION ----
// Every object has a hidden link to another object called its prototype.
// When a property is read, the engine looks at the object's own keys first; if the
// key is missing it follows the link to the prototype, then to that object's
// prototype, and so on until the chain ends at null.
// Common trap: an inherited property is NOT an own property, so it does not show
// up in Object.getOwnPropertyNames or Object.keys even though reading it works.

// ---- CODE ----
const baseVehicle = {
  wheelCount: 4,
  describe() {
    return "vehicle with " + this.wheelCount + " wheels";
  }
};

const sportsCar = Object.create(baseVehicle);
sportsCar.brandName = "Falcon";

console.log("own keys of sportsCar:", Object.getOwnPropertyNames(sportsCar));
console.log("read brandName (own):", sportsCar.brandName);
console.log("read wheelCount (inherited):", sportsCar.wheelCount);
console.log("call describe (inherited):", sportsCar.describe());
console.log("prototype of sportsCar is baseVehicle:", Object.getPrototypeOf(sportsCar) === baseVehicle);

// ---- OUTPUT ----
// own keys of sportsCar: [ 'brandName' ]
// read brandName (own): Falcon
// read wheelCount (inherited): 4
// call describe (inherited): vehicle with 4 wheels
// prototype of sportsCar is baseVehicle: true

// ---- ANSWER ----
// The prototype chain is a linked list of objects; a property lookup checks own
// properties first and then walks up prototype by prototype until it hits null.
