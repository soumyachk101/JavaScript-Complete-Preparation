/* =============================================================
   15-Classes-OOP / 01-class-basics / Q04
   ============================================================= */

// ---- QUESTION ----
// What exactly does `new` do, step by step, while a constructor is running?

// ---- EXPLANATION ----
// Step 1: an empty object is created before the constructor body runs.
// Step 2: that object is linked to ClassName.prototype, so it already counts as an
// instance on the very first line of the constructor.
// Step 3: the constructor body runs with `this` bound to that object.
// Step 4: the object is returned automatically, with no `return` statement needed.
// The trap is thinking the object appears only at the end -> it exists from line one.

// ---- CODE ----
class DeliveryTruck {
  constructor(plateNumber) {
    console.log("step 1 - own properties at the start:", Object.keys(this).length);
    console.log("step 2 - prototype already linked:", Object.getPrototypeOf(this) === DeliveryTruck.prototype);
    console.log("step 2 - already an instance:", this instanceof DeliveryTruck);
    this.plateNumber = plateNumber;
    console.log("step 3 - body assigned the plate:", this.plateNumber);
  }
}

const cargoTruck = new DeliveryTruck("WB-01-4455");
console.log("step 4 - the object came back without a return statement:", cargoTruck.plateNumber);

// ---- OUTPUT ----
// step 1 - own properties at the start: 0
// step 2 - prototype already linked: true
// step 2 - already an instance: true
// step 3 - body assigned the plate: WB-01-4455
// step 4 - the object came back without a return statement: WB-01-4455

// ---- ANSWER ----
// `new` creates the object, links its prototype, runs the constructor with `this`
// bound to it, and returns it automatically.
