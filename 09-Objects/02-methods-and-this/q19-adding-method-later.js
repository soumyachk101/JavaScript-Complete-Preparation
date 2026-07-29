/* =============================================================
   09-Objects / 02-methods-and-this / Q19
   ============================================================= */

// ---- QUESTION ----
// Can you attach a method to an object after it has been created?

// ---- BEKKHA (Bangla) ----
// Ha, object-e jekono somoy function assign kore method banano jay.
// Normal function assign korle this thik kaj korbe (call site obj hobe).
// Kintu arrow function assign korle this abar object hobe na - sei purono trap.
// Ei bhabe runtime-e behaviour add kora jay, kintu code chhoraye jay - saabdhan.

// ---- CODE ----
const plainVehicle = { modelName: "Swift", speed: 0 };

plainVehicle.accelerate = function (increment) {
  this.speed += increment;
  return this.modelName + " speed ekhon " + this.speed;
};

plainVehicle.brokenAccelerate = (increment) => "arrow theke model = " + this.modelName;

console.log(plainVehicle.accelerate(30));
console.log(plainVehicle.accelerate(20));
console.log(plainVehicle.brokenAccelerate(10));
console.log("keys =", Object.keys(plainVehicle));

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Pore function assign korlei method hoy, kintu arrow dile this object pabe na.
