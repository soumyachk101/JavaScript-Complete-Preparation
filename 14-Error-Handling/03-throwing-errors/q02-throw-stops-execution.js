/* =============================================================
   14-Error-Handling / 03-throwing-errors / Q02
   ============================================================= */

// ---- QUESTION ----
// What happens to the lines that sit after a throw, both inside the function
// and inside the try block that called it?

// ---- EXPLANATION ----
// throw ends the current function immediately, like a return that carries a
// failure instead of a value. Nothing after it in that function runs.
// The jump continues outwards: the rest of the try block is skipped too, and
// execution resumes in the catch block.
// The trap is assuming cleanup lines written after a throw will still run -
// they will not, so cleanup belongs in finally.

// ---- CODE ----
function shipParcel(weightInKilograms) {
  console.log("  step 1: weighing", weightInKilograms, "kg");
  if (weightInKilograms > 30) {
    throw new Error("parcel is too heavy to ship");
  }
  console.log("  step 2: printing the label");
  return "labelled";
}

console.log("light parcel:");
console.log("  result:", shipParcel(12));

console.log("heavy parcel:");
try {
  const shippingResult = shipParcel(45);
  console.log("  this line is never reached, result was", shippingResult);
} catch (error) {
  console.log("  caught:", error.message);
} finally {
  console.log("  finally still runs");
}

console.log("program continues after the try");

// ---- OUTPUT ----
// FILL

// ---- ANSWER ----
// A throw abandons the rest of the function and the rest of the try block at
// once; only catch and finally get to run after it.
