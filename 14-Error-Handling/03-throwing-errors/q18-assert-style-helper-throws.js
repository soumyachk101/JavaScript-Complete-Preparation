/* =============================================================
   14-Error-Handling / 03-throwing-errors / Q18
   ============================================================= */

// ---- QUESTION ----
// Instead of writing `if (!condition) throw new Error(...)` over and over,
// how can a small helper function do the same job in one line per check?

// ---- EXPLANATION ----
// An `assert(condition, message)` helper does exactly what the repeated `if`
// would do: when the condition is falsy, it throws an Error with the given
// message; when the condition is truthy, it does nothing and execution just
// continues.
// This turns a two-line pattern into one line per check and keeps every check
// reading the same way, which makes a long list of validations easier to scan.
// The trap: `assert` must actually throw, not just log - a version that only
// console.logs a warning lets bad data continue through the rest of the
// function as if nothing happened.

// ---- CODE ----
function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function createRectangle(width, height) {
  assert(typeof width === "number", "createRectangle: width must be a number");
  assert(typeof height === "number", "createRectangle: height must be a number");
  assert(width > 0 && height > 0, "createRectangle: width and height must be positive");

  return { width, height, area: width * height };
}

console.log(createRectangle(4, 5));

try {
  createRectangle(4, -1);
} catch (error) {
  console.log("caught:", error.message);
}

try {
  createRectangle("4", 5);
} catch (error) {
  console.log("caught:", error.message);
}

// ---- OUTPUT ----
// { width: 4, height: 5, area: 20 }
// caught: createRectangle: width and height must be positive
// caught: createRectangle: width must be a number

// ---- ANSWER ----
// assert(condition, message) throws its message whenever condition is falsy,
// collapsing repeated "if (!x) throw" checks into one readable line each.
