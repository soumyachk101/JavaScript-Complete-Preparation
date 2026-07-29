/* =============================================================
   15-Classes-OOP / 07-prototypes-behind-classes / Q15
   ============================================================= */

// ---- QUESTION ----
// Where does someInstance.constructor come from and can it lie?

// ---- EXPLANATION ----
// Every function's `.prototype` object automatically gets a `constructor` property
// pointing back at the function itself.
// An instance does not own `constructor`; it inherits it from the prototype, which
// is why `instance.constructor.name` usually prints the class name.
// It can absolutely lie: if you REPLACE the whole prototype object with a fresh
// literal, the back-pointer is lost and lookup continues up to Object.
// The trap is trusting `.constructor` for type checks -> it is just an ordinary,
// writable property.

// ---- CODE ----
class Camera {
  constructor(brandName) {
    this.brandName = brandName;
  }
}

const filmCamera = new Camera("Nikon");
console.log("constructor name:", filmCamera.constructor.name);
console.log("instance owns constructor?", filmCamera.hasOwnProperty("constructor"));
console.log("prototype owns it?", Camera.prototype.hasOwnProperty("constructor"));
console.log("it points back at the class:", Camera.prototype.constructor === Camera);

function Drone(modelName) {
  this.modelName = modelName;
}
Drone.prototype = { fly() { return "flying"; } };
const deliveryDrone = new Drone("D1");
console.log("after replacing the prototype:", deliveryDrone.constructor.name);
console.log("still an instance of Drone?", deliveryDrone instanceof Drone);

// ---- OUTPUT ----

// ---- ANSWER ----
// `constructor` is an inherited back-pointer stored on the prototype, and replacing
// the prototype object silently breaks it.
