/* =============================================================
   15-Classes-OOP / 03-methods-and-this / Q19
   ============================================================= */

// ---- QUESTION ----
// How can a method build a message that names whichever class actually ran it?

// ---- EXPLANATION ----
// this.constructor.name is the string name of the class that created the
// instance, read at call time rather than hardcoded.
// That makes generic logging/error methods reusable by any class that copies
// this pattern, without editing the string every time.
// The trap is hardcoding the class name as a literal string in the method ->
// it silently goes stale if the class is ever renamed.

// ---- CODE ----
class Vehicle {
  constructor(topSpeed) {
    this.topSpeed = topSpeed;
  }

  describe() {
    return `${this.constructor.name} with top speed ${this.topSpeed}`;
  }
}

class Motorbike extends Vehicle {}

const genericVehicle = new Vehicle(120);
const bike = new Motorbike(180);

console.log(genericVehicle.describe());
console.log(bike.describe());
console.log("class name via constructor.name:", bike.constructor.name);

// ---- OUTPUT ----
// Vehicle with top speed 120
// Motorbike with top speed 180
// class name via constructor.name: Motorbike

// ---- ANSWER ----
// this.constructor.name reads the actual runtime class name, so one shared
// method can describe itself correctly for every subclass that uses it.
