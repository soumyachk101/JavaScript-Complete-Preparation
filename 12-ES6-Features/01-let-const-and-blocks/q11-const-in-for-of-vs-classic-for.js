/* =============================================================
   12-ES6-Features / 01-let-const-and-blocks / Q11
   ============================================================= */

// ---- QUESTION ----
// Why does const work as the loop variable in for-of but break in a classic
// for(;;) loop?

// ---- EXPLANATION ----
// A for-of loop creates a fresh binding for every iteration and assigns the
// next element into it, so nothing is ever reassigned and const is legal.
// A classic for(;;) loop keeps one counter and updates it with the third clause,
// which is a genuine reassignment, so a const counter throws a TypeError the
// first time the update runs.
// That makes const the right default in for-of and let the right default in
// for(;;).
// The error is a runtime error, so the loop body runs once before it appears.
// The trap is copying a const from a for-of loop into a counting loop and
// wondering why the first increment explodes.

// ---- CODE ----
const colors = ["red", "green", "blue"];

for (const color of colors) {
  console.log("for-of with const:", color);
}

try {
  for (const step = 0; step < 3; step += 1) {
    console.log("classic for body ran once with step:", step);
  }
} catch (error) {
  console.log("classic for with const ->", error.constructor.name + ":", error.message);
}

for (let step = 0; step < 3; step += 1) {
  console.log("classic for with let:", step);
}

// ---- OUTPUT ----
// for-of with const: red
// for-of with const: green
// for-of with const: blue
// classic for body ran once with step: 0
// classic for with const -> TypeError: Assignment to constant variable.
// classic for with let: 0
// classic for with let: 1
// classic for with let: 2

// ---- ANSWER ----
// for-of makes a new binding each iteration so const is fine, while for(;;)
// reassigns one counter, so it needs let.
