/* =============================================================
   02-DataTypes / 04-objects-and-conversion / Q07
   ============================================================= */

// ---- QUESTION ----
// If an object is declared with const, why can its properties still change?

// ---- EXPLANATION ----
// const protects the BINDING - the variable can never point at a different
// object. It says nothing about the object's contents, which stay fully
// editable.
// So obj.key = value works, obj = {} does not. If you want the contents locked
// too, use Object.freeze.

// ---- CODE ----
const userProfile = { name: "Soumya" };

userProfile.name = "Rahul";           // allowed
userProfile.city = "Kolkata";         // allowed
delete userProfile.name;              // allowed

console.log("mutated const object:", userProfile);

try {
  eval("userProfile = {}");
} catch (error) {
  console.log("reassigning the binding:", error.constructor.name);
}

// ---- OUTPUT ----
// mutated const object: { city: 'Kolkata' }
// reassigning the binding: TypeError

// ---- ANSWER ----
// const locks the variable, not the object - properties stay editable unless
// you freeze it.
