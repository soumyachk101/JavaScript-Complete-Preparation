/* =============================================================
   01-Basics-Variables / 03-scope-and-hoisting / Q03
   ============================================================= */

// ---- QUESTION ----
// Does var respect block scope?

// ---- EXPLANATION ----
// No. var is function scoped, so it leaks straight out of if blocks and loops
// into the surrounding function (or into the global scope).
// That leak is the single biggest reason var causes bugs: a variable you
// thought was temporary is still alive fifty lines later.

// ---- CODE ----
if (true) {
  var leakedValue = "declared inside the if";
  let containedValue = "also declared inside the if";
  console.log("inside if:", leakedValue, "|", containedValue);
}

console.log("outside if, var:", leakedValue);

try {
  console.log(containedValue);
} catch (error) {
  console.log("outside if, let:", error.constructor.name);
}

// ---- OUTPUT ----
// inside if: declared inside the if | also declared inside the if
// outside if, var: declared inside the if
// outside if, let: ReferenceError

// ---- ANSWER ----
// No - var is function scoped and leaks out of blocks, unlike let and const.
