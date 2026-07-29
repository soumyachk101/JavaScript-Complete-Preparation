/* =============================================================
   01-Basics-Variables / 03-scope-and-hoisting / Q09
   ============================================================= */

// ---- QUESTION ----
// What is the Temporal Dead Zone (TDZ)?

// ---- EXPLANATION ----
// let and const are hoisted too, but they are not initialised. From the start
// of the block until their declaration line they sit in the Temporal Dead
// Zone, and touching them throws a ReferenceError.
// This is a feature, not a limitation: instead of a silent undefined you get a
// loud error that points at the real mistake.

// ---- CODE ----
try {
  console.log(discountRate);
} catch (error) {
  console.log("inside the TDZ:", error.constructor.name);
  console.log("message:", error.message);
}

let discountRate = 0.1;

console.log("after the declaration line:", discountRate);

// ---- OUTPUT ----
// inside the TDZ: ReferenceError
// message: Cannot access 'discountRate' before initialization
// after the declaration line: 0.1

// ---- ANSWER ----
// The gap between the start of a block and a let/const declaration, where
// touching the variable throws a ReferenceError.
