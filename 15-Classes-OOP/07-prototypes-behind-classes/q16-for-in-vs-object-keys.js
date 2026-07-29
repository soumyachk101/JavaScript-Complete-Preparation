/* =============================================================
   15-Classes-OOP / 07-prototypes-behind-classes / Q16
   ============================================================= */

// ---- QUESTION ----
// Why does for...in see inherited keys while Object.keys does not?

// ---- EXPLANATION ----
// `for...in` walks the whole prototype chain and yields every ENUMERABLE string
// key it finds along the way.
// `Object.keys` only lists the object's own enumerable keys and never leaves the
// object.
// So a property added to a prototype with a plain assignment shows up in a
// for...in loop over every child object.
// The trap is looping over data with for...in -> filter with hasOwnProperty, or
// just use Object.keys.

// ---- CODE ----
const defaultProfile = { country: "India" };
const employeeProfile = Object.create(defaultProfile);
employeeProfile.name = "Soumya";
employeeProfile.role = "developer";

const keysFromForIn = [];
for (const keyName in employeeProfile) {
  keysFromForIn.push(keyName);
}

const ownKeysFromForIn = [];
for (const keyName in employeeProfile) {
  if (Object.hasOwn(employeeProfile, keyName)) {
    ownKeysFromForIn.push(keyName);
  }
}

console.log("for...in sees:", keysFromForIn);
console.log("Object.keys sees:", Object.keys(employeeProfile));
console.log("for...in filtered by hasOwn:", ownKeysFromForIn);
console.log("inherited value is still readable:", employeeProfile.country);

// ---- OUTPUT ----

// ---- ANSWER ----
// for...in enumerates inherited enumerable keys too, while Object.keys is limited
// to the object's own keys.
