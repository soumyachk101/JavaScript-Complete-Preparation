/* =============================================================
   15-Classes-OOP / 01-class-basics / Q12
   ============================================================= */

// ---- QUESTION ----
// How does the `instanceof` operator decide whether an object came from a given
// class?

// ---- EXPLANATION ----
// `instanceof` walks the prototype chain of the object and asks whether
// ClassName.prototype appears anywhere along the way.
// Because every ordinary object ends at Object.prototype, instances are also
// `instanceof Object`.
// Two unrelated classes never match each other, and a plain literal matches neither.
// The trap is comparing `typeof` instead -> `typeof` says "object" for every
// instance and cannot tell classes apart.

// ---- CODE ----
class BicycleVehicle {
  constructor(gearCount) {
    this.gearCount = gearCount;
  }
}

class ScooterVehicle {
  constructor(engineCc) {
    this.engineCc = engineCc;
  }
}

const cityBicycle = new BicycleVehicle(21);
const plainLiteralVehicle = { gearCount: 21 };

console.log("bicycle instanceof BicycleVehicle:", cityBicycle instanceof BicycleVehicle);
console.log("bicycle instanceof ScooterVehicle:", cityBicycle instanceof ScooterVehicle);
console.log("bicycle instanceof Object:", cityBicycle instanceof Object);
console.log("plain literal instanceof BicycleVehicle:", plainLiteralVehicle instanceof BicycleVehicle);
console.log("typeof cannot tell them apart:", typeof cityBicycle, typeof plainLiteralVehicle);

// ---- OUTPUT ----
// bicycle instanceof BicycleVehicle: true
// bicycle instanceof ScooterVehicle: false
// bicycle instanceof Object: true
// plain literal instanceof BicycleVehicle: false
// typeof cannot tell them apart: object object

// ---- ANSWER ----
// `instanceof` checks whether the class prototype sits on the object's prototype
// chain, which is why `typeof` alone cannot identify a class.
