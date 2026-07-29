/* =============================================================
   12-ES6-Features / 01-let-const-and-blocks / Q08
   ============================================================= */

// ---- QUESTION ----
// What happens when you try to reassign a const, and how do you observe it
// without crashing the program?

// ---- EXPLANATION ----
// A const binding is created once and can never be pointed at a different
// value, so any later assignment throws a TypeError at runtime.
// This is a runtime error, not a syntax error, so try/catch can catch it and
// the program can carry on.
// let has no such lock, which is why let is the right choice for anything that
// genuinely changes, such as an accumulator.
// ES6 made const the recommended default so that a rebind is a deliberate,
// visible decision.
// The trap is that the error message says "constant variable" even when the
// value inside is an object you are free to mutate.

// ---- CODE ----
const shippingFee = 40;
console.log("const starts as:", shippingFee);

try {
  shippingFee = 50;
} catch (error) {
  console.log("reassigning const ->", error.constructor.name + ":", error.message);
}
console.log("const is unchanged:", shippingFee);

let runningTotal = 0;
for (const price of [10, 20, 30]) {
  runningTotal = runningTotal + price;
}
console.log("let accumulator after the loop:", runningTotal);

function incrementConst() {
  const attempts = 0;
  attempts += 1;
  return attempts;
}

try {
  incrementConst();
} catch (error) {
  console.log("compound assignment to const ->", error.constructor.name + ":", error.message);
}

// ---- OUTPUT ----
// const starts as: 40
// reassigning const -> TypeError: Assignment to constant variable.
// const is unchanged: 40
// let accumulator after the loop: 60
// compound assignment to const -> TypeError: Assignment to constant variable.

// ---- ANSWER ----
// Reassigning a const throws a TypeError at runtime, so wrap it in try/catch to
// observe it; use let whenever the binding really has to change.
