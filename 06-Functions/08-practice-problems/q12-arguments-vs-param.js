/* =============================================================
   06-Functions / 08-practice-problems / Q12
   ============================================================= */

// ---- QUESTION ----
// A non-strict function reassigns its parameter and then reads `arguments[0]`.
// What is printed there, and what changes inside a strict-mode function?

// ---- EXPLANATION ----
// In a non-strict function with a simple parameter list, the `arguments`
// object and the parameter stay linked -- changing the parameter also changes arguments[0].
// With "use strict", this link is broken, arguments keeps the original value.
// An arrow function has no `arguments` at all, a rest parameter (...allValues) is needed there.
// Common bug: treating arguments as an array and calling `.map()` on it -- it's only array-like.

// ---- CODE ----
function showArguments(firstValue) {
  console.log("before reassign, arguments[0] ->", arguments[0]);
  firstValue = "changed";
  console.log("after reassign, arguments[0] ->", arguments[0]);
  console.log("arguments.length ->", arguments.length);
  console.log("is real array ->", Array.isArray(arguments));
}
showArguments("original", "extra");

function strictShowArguments(firstValue) {
  "use strict";
  firstValue = "changed";
  console.log("strict arguments[0] ->", arguments[0]);
}
strictShowArguments("original");

const arrowVersion = (...allValues) => {
  console.log("rest values ->", allValues);
  console.log("rest is real array ->", Array.isArray(allValues));
};
arrowVersion("one", "two");

// ---- OUTPUT ----
// before reassign, arguments[0] -> original
// after reassign, arguments[0] -> changed
// arguments.length -> 2
// is real array -> false
// strict arguments[0] -> original
// rest values -> [ 'one', 'two' ]
// rest is real array -> true

// ---- ANSWER ----
// In non-strict mode, arguments and the parameter are linked, in strict mode they aren't.
// Nowadays, forget arguments and use a rest parameter -- that's a real array.
